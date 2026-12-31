import { useEffect, useState } from 'react';
import { Bell, Share, X } from 'lucide-react';
import { IconeColorido } from '../ui/IconeColorido.jsx';

const CHAVE_DISPENSADO = 'convite-notificacoes-dispensado-em';
const VOLTA_A_PERGUNTAR_DIAS = 7;
const ATRASO_MS = 1500;

function dispensadoRecentemente() {
  try {
    const em = Number(localStorage.getItem(CHAVE_DISPENSADO));
    return em > 0 && Date.now() - em < VOLTA_A_PERGUNTAR_DIAS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function marcarDispensado() {
  try {
    localStorage.setItem(CHAVE_DISPENSADO, String(Date.now()));
  } catch {
    // sem localStorage: o convite volta na próxima visita, sem problema
  }
}

/**
 * Cartão que aparece sozinho na página de Eventos convidando a ativar os lembretes.
 * O pedido de permissão do celular só abre no toque em "Ativar" (o iPhone exige isso, e
 * uma recusa direta bloquearia o site para sempre). "Agora não" esconde por 7 dias.
 */
export function ConviteNotificacoes({ estado, ocupado, ativar }) {
  const [visivel, setVisivel] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const deveConvidar = estado === 'inativo' || estado === 'instalar-ios';

  useEffect(() => {
    if (!deveConvidar || dispensadoRecentemente()) return undefined;
    const timer = setTimeout(() => setVisivel(true), ATRASO_MS);
    return () => clearTimeout(timer);
  }, [deveConvidar]);

  useEffect(() => {
    if (!sucesso) return undefined;
    const timer = setTimeout(() => setVisivel(false), 3000);
    return () => clearTimeout(timer);
  }, [sucesso]);

  if (!visivel) return null;

  const fechar = () => {
    marcarDispensado();
    setVisivel(false);
  };

  const aoAtivar = async () => {
    const ok = await ativar();
    if (ok) setSucesso(true);
    else fechar();
  };

  return (
    <div
      role="dialog"
      aria-labelledby="convite-notificacoes-titulo"
      className="fixed inset-x-4 z-40 mx-auto max-w-md rounded-[1.625rem] bg-white p-5 shadow-[0_12px_32px_rgba(17,24,39,0.18)] bottom-[calc(10.5rem+env(safe-area-inset-bottom))] lg:bottom-6"
    >
      {sucesso ? (
        <p className="flex items-center gap-3 text-sm font-semibold text-[var(--oui-texto)]" role="status">
          <Bell className="h-5 w-5 shrink-0" aria-hidden />
          Pronto! Você vai receber um aviso 1 hora antes de cada evento.
        </p>
      ) : (
        <>
          <div className="flex items-start gap-3">
            <IconeColorido Icon={Bell} cor="azul" />
            <div className="min-w-0 flex-1">
              <p id="convite-notificacoes-titulo" className="text-base font-semibold text-[var(--oui-texto)]">
                Receber aviso dos eventos?
              </p>
              {estado === 'instalar-ios' ? (
                <p className="mt-1 text-sm leading-relaxed text-[var(--oui-texto-2)]">
                  No iPhone, os avisos funcionam com o app instalado: toque em{' '}
                  <Share className="inline h-4 w-4 align-text-bottom" aria-label="Compartilhar" /> e depois em{' '}
                  <strong>Adicionar à Tela de Início</strong>. Abra o app e ative por lá.
                </p>
              ) : (
                <p className="mt-1 text-sm leading-relaxed text-[var(--oui-texto-2)]">
                  A gente avisa no seu celular 1 hora antes de cada culto e evento.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={fechar}
              className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--oui-texto-2)] hover:bg-gray-100"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {estado === 'instalar-ios' ? (
            <button
              type="button"
              onClick={fechar}
              className="mt-3 flex min-h-11 w-full items-center justify-center rounded-full bg-[#e9e9ee] text-sm font-medium text-[var(--oui-texto)] hover:bg-[#e1e1e7]"
            >
              Entendi
            </button>
          ) : (
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={fechar}
                className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#e9e9ee] text-sm font-medium text-[var(--oui-texto)] hover:bg-[#e1e1e7]"
              >
                Agora não
              </button>
              <button
                type="button"
                onClick={aoAtivar}
                disabled={ocupado}
                className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-[var(--oui-destaque)] text-sm font-semibold text-white hover:bg-[var(--oui-destaque-escuro)] disabled:opacity-70"
              >
                {ocupado ? 'Ativando…' : 'Ativar'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
