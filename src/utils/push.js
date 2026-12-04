import { useCallback, useEffect, useState } from 'react';
import { isPushConfigured, VAPID_PUBLIC_KEY } from '../config/push.js';

/**
 * Notificações Web Push (lembrete 1 hora antes de cada evento).
 *
 * Estados possíveis de useNotificacoes():
 * - 'carregando'   ainda verificando
 * - 'indisponivel' navegador sem suporte ou push não configurado
 * - 'instalar-ios' iPhone/iPad fora do app instalado (lá o iOS não permite notificações)
 * - 'bloqueado'    a pessoa recusou; só dá para liberar nas configurações do navegador
 * - 'inativo'      pode ativar
 * - 'ativo'        já recebe lembretes
 */

export function isIOS() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return false;
  // iPad recente se identifica como Mac: o que denuncia é a tela de toque
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

export function isAppInstalado() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function suportaPush() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

let registroPromise = null;
function getRegistro() {
  if (!registroPromise) {
    registroPromise = navigator.serviceWorker.register(new URL('../sw.js', import.meta.url));
  }
  return registroPromise;
}

function chaveParaBytes(base64url) {
  const base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

async function calcularEstado() {
  if (!isPushConfigured) return 'indisponivel';
  if (isIOS() && !isAppInstalado()) return 'instalar-ios';
  if (!suportaPush()) return 'indisponivel';
  if (Notification.permission === 'denied') return 'bloqueado';
  try {
    const reg = await getRegistro();
    const sub = await reg.pushManager.getSubscription();
    return sub && Notification.permission === 'granted' ? 'ativo' : 'inativo';
  } catch {
    return 'indisponivel';
  }
}

export function useNotificacoes() {
  const [estado, setEstado] = useState('carregando');
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;
    calcularEstado().then((e) => ativo && setEstado(e));
    return () => {
      ativo = false;
    };
  }, []);

  /** Precisa ser chamado direto no toque da pessoa (exigência do iPhone e dos navegadores). */
  const ativar = useCallback(async () => {
    setErro(null);
    setOcupado(true);
    try {
      const permissao = await Notification.requestPermission();
      if (permissao !== 'granted') {
        setEstado(permissao === 'denied' ? 'bloqueado' : 'inativo');
        return false;
      }
      const reg = await getRegistro();
      const sub =
        (await reg.pushManager.getSubscription()) ||
        (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chaveParaBytes(VAPID_PUBLIC_KEY) }));
      const res = await fetch('/api/push-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: sub.toJSON() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Não foi possível ativar os lembretes.');
      }
      setEstado('ativo');
      return true;
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível ativar os lembretes.');
      return false;
    } finally {
      setOcupado(false);
    }
  }, []);

  const desativar = useCallback(async () => {
    setErro(null);
    setOcupado(true);
    try {
      const reg = await getRegistro();
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await fetch('/api/push-unsubscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subscription: sub.toJSON() }),
        });
        await sub.unsubscribe();
      }
      setEstado('inativo');
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível desativar.');
    } finally {
      setOcupado(false);
    }
  }, []);

  return { estado, ocupado, erro, ativar, desativar };
}
