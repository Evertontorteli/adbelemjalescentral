/**
 * Cron: envia notificações Web Push 1 hora antes de cada evento.
 * Chamado pelo Vercel Cron a cada 15 min (vercel.json). Busca no Google Calendar os eventos
 * que começam entre 55 e 75 min a partir de agora (janela maior que o intervalo do cron,
 * para nenhum evento ficar de fora) e registra cada envio em push_enviados, para o mesmo
 * evento não ser avisado duas vezes.
 *
 * GET ?teste=1 manda uma notificação de teste para todas as inscrições.
 */

const { createClient } = require('@supabase/supabase-js');
const webpush = require('web-push');

const SITE_ORIGIN = process.env.SITE_ORIGIN || process.env.VITE_SITE_ORIGIN || 'https://adbelemjales.com';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const vapidPublicKey = process.env.VAPID_PUBLIC_KEY || process.env.VITE_VAPID_PUBLIC_KEY;
const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
const apiKey = process.env.VITE_GOOGLE_CALENDAR_API_KEY || process.env.GOOGLE_CALENDAR_API_KEY;
const calendarId = process.env.VITE_GOOGLE_CALENDAR_ID || process.env.GOOGLE_CALENDAR_ID;
const cronSecret = process.env.CRON_SECRET;

const ANTECEDENCIA_MIN = 55;
const ANTECEDENCIA_MAX = 75;

function getSupabase() {
  if (!supabaseUrl || !supabaseServiceKey) return null;
  return createClient(supabaseUrl, supabaseServiceKey);
}

function getTimeWindow() {
  const now = Date.now();
  return {
    timeMin: new Date(now + ANTECEDENCIA_MIN * 60 * 1000).toISOString(),
    timeMax: new Date(now + ANTECEDENCIA_MAX * 60 * 1000).toISOString(),
  };
}

function formatEventTime(dateStr) {
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Sao_Paulo' });
  } catch {
    return '';
  }
}

/** Envia o payload para todas as inscrições; devolve quantos foram e quais endpoints expiraram. */
async function enviarParaTodos(subscriptions, payload) {
  let enviados = 0;
  const expirados = [];
  await Promise.all(
    subscriptions.map(async (row) => {
      try {
        await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, payload, { TTL: 3600 });
        enviados++;
      } catch (err) {
        if (err.statusCode === 410 || err.statusCode === 404) expirados.push(row.endpoint);
        else console.error('push falhou:', err.statusCode, err.body);
      }
    })
  );
  return { enviados, expirados };
}

module.exports = async function handler(req, res) {
  // O Vercel Cron envia "Authorization: Bearer <CRON_SECRET>" quando CRON_SECRET está definido
  if (!cronSecret) {
    return res.status(503).json({ error: 'Defina CRON_SECRET na Vercel.' });
  }
  if (req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Não autorizado' });
  }

  if (!vapidPublicKey || !vapidPrivateKey || !apiKey || !calendarId) {
    return res.status(503).json({
      error: 'Configuração incompleta. Defina VITE_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, GOOGLE_CALENDAR_API_KEY e GOOGLE_CALENDAR_ID.',
    });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return res.status(503).json({ error: 'Supabase não configurado.' });
  }

  webpush.setVapidDetails(SITE_ORIGIN, vapidPublicKey, vapidPrivateKey);

  const { data: subscriptions, error: subError } = await supabase
    .from('push_subscriptions')
    .select('endpoint, p256dh, auth');
  if (subError) {
    console.error('Erro ao carregar inscrições:', subError);
    return res.status(500).json({ error: 'Erro ao carregar inscrições' });
  }
  if (!subscriptions || subscriptions.length === 0) {
    return res.status(200).json({ ok: true, sent: 0, message: 'Nenhuma inscrição' });
  }

  const removerExpirados = async (expirados) => {
    for (const endpoint of new Set(expirados)) {
      await supabase.from('push_subscriptions').delete().eq('endpoint', endpoint);
    }
  };

  if (req.query?.teste === '1') {
    const payload = JSON.stringify({
      title: 'AD Belém Jales',
      body: 'Notificações ativadas! Você vai receber um aviso 1 hora antes de cada evento.',
      url: `${SITE_ORIGIN}/eventos`,
    });
    const { enviados, expirados } = await enviarParaTodos(subscriptions, payload);
    await removerExpirados(expirados);
    return res.status(200).json({ ok: true, teste: true, subscriptions: subscriptions.length, sent: enviados, removed: expirados.length });
  }

  const { timeMin, timeMax } = getTimeWindow();
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?` +
    `key=${apiKey}&timeMin=${timeMin}&timeMax=${timeMax}&singleEvents=true&orderBy=startTime&maxResults=20`;

  let events = [];
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.error('Google Calendar error:', response.status, errData);
      return res.status(502).json({ error: 'Erro ao buscar eventos' });
    }
    const data = await response.json();
    // Eventos de dia inteiro ficam de fora: "em 1 hora" não faz sentido para eles
    events = (data.items || []).filter((e) => e.status !== 'cancelled' && e.start?.dateTime);
  } catch (err) {
    console.error('cron-push-reminders fetch events error:', err);
    return res.status(502).json({ error: 'Erro ao buscar eventos' });
  }

  let sentCount = 0;
  let avisados = 0;
  const expirados = [];

  for (const event of events) {
    const inicio = event.start.dateTime;
    // Marca como enviado antes de mandar: se outra execução já marcou, pula
    const { data: marcado, error: marcaError } = await supabase
      .from('push_enviados')
      .upsert({ event_id: event.id, inicio }, { onConflict: 'event_id,inicio', ignoreDuplicates: true })
      .select();
    if (marcaError) {
      console.error('Erro ao registrar envio:', marcaError);
      continue;
    }
    if (!marcado || marcado.length === 0) continue;

    const title = (event.summary || 'Evento').trim();
    const hora = formatEventTime(inicio);
    const payload = JSON.stringify({
      title: `Em 1 hora: ${title}`,
      body: hora ? `Hoje às ${hora}. Toque para ver os detalhes.` : 'Toque para ver os detalhes.',
      url: `${SITE_ORIGIN}/eventos?e=${encodeURIComponent(event.id || '')}`,
    });
    const r = await enviarParaTodos(subscriptions, payload);
    sentCount += r.enviados;
    expirados.push(...r.expirados);
    avisados++;
  }

  await removerExpirados(expirados);

  return res.status(200).json({
    ok: true,
    events: events.length,
    avisados,
    subscriptions: subscriptions.length,
    sent: sentCount,
    removed: new Set(expirados).size,
  });
};
