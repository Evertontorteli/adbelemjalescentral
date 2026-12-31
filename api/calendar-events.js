/**
 * Proxy server-side para eventos do Google Calendar.
 * A chave fica só no servidor (variáveis GOOGLE_CALENDAR_* na Vercel).
 */

const apiKey = process.env.VITE_GOOGLE_CALENDAR_API_KEY || process.env.GOOGLE_CALENDAR_API_KEY;
const calendarId = process.env.VITE_GOOGLE_CALENDAR_ID || process.env.GOOGLE_CALENDAR_ID;
const FUSO = '-03:00'; // America/Sao_Paulo

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  if (!apiKey || !calendarId) {
    return res.status(503).json({
      error: 'Calendário ainda não configurado. Em breve você poderá ver os eventos aqui.',
    });
  }

  const month = Number.parseInt(req.query.month, 10);
  const year = Number.parseInt(req.query.year, 10);
  if (Number.isNaN(month) || Number.isNaN(year) || month < 0 || month > 11) {
    return res.status(400).json({ error: 'Parâmetros month e year inválidos.' });
  }

  // Limites do mês no horário de Brasília (o servidor da Vercel roda em UTC).
  // O Brasil não tem horário de verão desde 2019, então o fuso é fixo em -03:00.
  const pad = (n) => String(n).padStart(2, '0');
  const proximo = month === 11 ? { m: 0, y: year + 1 } : { m: month + 1, y: year };
  const timeMin = `${year}-${pad(month + 1)}-01T00:00:00${FUSO}`;
  const timeMax = `${proximo.y}-${pad(proximo.m + 1)}-01T00:00:00${FUSO}`;
  const inicioMesMs = new Date(timeMin).getTime();
  const calIdEnc = encodeURIComponent(calendarId);
  const url = `https://www.googleapis.com/calendar/v3/calendars/${calIdEnc}/events?` +
    `key=${apiKey}&timeMin=${encodeURIComponent(timeMin)}&timeMax=${encodeURIComponent(timeMax)}&singleEvents=true&orderBy=startTime&maxResults=50`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const message = errData.error?.message || `Erro ${response.status}`;
      return res.status(502).json({ error: message });
    }

    const data = await response.json();
    // Meia-noite de hoje no horário de Brasília.
    const hojeBrasilia = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const startOfTodayMs = new Date(`${hojeBrasilia}T00:00:00${FUSO}`).getTime();

    const items = (data.items || []).filter((e) => {
      if (e.status === 'cancelled') return false;
      const eventStartMs = e.start?.date
        ? new Date(`${e.start.date}T00:00:00${FUSO}`).getTime()
        : new Date(e.start?.dateTime).getTime();
      if (Number.isNaN(eventStartMs)) return false;
      // O Google também devolve eventos que começaram no mês anterior e ainda
      // estão acontecendo; eles já aparecem no mês em que começam.
      if (eventStartMs < inicioMesMs) return false;
      return eventStartMs >= startOfTodayMs;
    });

    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ items });
  } catch (err) {
    console.error('calendar-events error:', err);
    return res.status(500).json({ error: 'Falha ao carregar eventos.' });
  }
};
