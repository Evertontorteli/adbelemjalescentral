import { useEffect, useState } from 'react';
import { Share2 } from 'lucide-react';
import { getVersiculoDoDia } from '../../config/versiculos.js';

/** Tema do ano da igreja. Para trocar no próximo ano, basta mudar estes textos. */
const TEMA = {
  titulo: 'Sob o cuidado de Deus',
  referencia: 'Mateus 6:25-34',
};
const SITE_URL = 'https://www.adbelemjales.com';

const AVE = 'M0 6C4-1 10-1 13 5c3-6 9-6 13 1-5-3-9-2-13 4C9 4 5 3 0 6Z';

function Lirio({ x, y, escala = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path d="M0 0c1 16-1 30-3 46" fill="none" stroke="#bfe6cf" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-1 30c-9-1-14-7-15-14 9 1 14 6 15 14Z" fill="#bfe6cf" />
      <path d="M0 2c-10-2-15-11-14-21 6 2 10 6 12 11C-3-15-2-21 0-26c2 5 3 11 2 18 2-5 6-9 12-11C15-9 10 0 0 2Z" fill="#fff" />
      <circle cy="-6" r="2.5" fill="#ffd27a" />
    </g>
  );
}

/** Aves do céu e lírios do campo, as imagens de Mateus 6. O canto superior direito fica livre para o botão. */
function Paisagem() {
  return (
    <svg viewBox="0 0 160 130" className="absolute bottom-0 right-0 h-full w-auto" aria-hidden>
      <circle cx="78" cy="38" r="30" fill="#fff" opacity=".1" />
      <circle cx="78" cy="38" r="17" fill="#ffd27a" opacity=".9" />
      <path d={AVE} transform="translate(94 62) rotate(-8) scale(.8)" fill="#fff" />
      <path d={AVE} transform="translate(40 14) scale(.5)" fill="#fff" opacity=".8" />
      <path d={AVE} transform="translate(80 80) scale(.45) rotate(6)" fill="#fff" opacity=".7" />
      <path d="M0 130c40-34 92-46 160-40v40Z" fill="#fff" opacity=".14" />
      <path d="M44 130c34-20 72-26 116-20v20Z" fill="#fff" opacity=".14" />
      <Lirio x={112} y={104} escala={0.8} />
      <Lirio x={138} y={96} escala={0.95} />
    </svg>
  );
}

/** Abre as opções do aparelho (WhatsApp, Instagram, Facebook...); sem esse recurso, abre o WhatsApp. */
async function compartilhar({ texto, referencia, ocasiao }) {
  const text = `*Versículo do dia${ocasiao ? ` · ${ocasiao}` : ''}*\n“${texto}”\n${referencia}\n\nAD Belém Jales · ${TEMA.titulo}\n${SITE_URL}`;
  if (navigator.share) {
    try {
      await navigator.share({ text: text.replaceAll('*', '') });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}

/** Versículo de hoje, atualizado também quando o app volta a ficar visível em outro dia. */
function useVersiculoDoDia() {
  const [versiculo, setVersiculo] = useState(() => getVersiculoDoDia());
  useEffect(() => {
    const atualizar = () => {
      if (document.visibilityState === 'visible') setVersiculo(getVersiculoDoDia());
    };
    document.addEventListener('visibilitychange', atualizar);
    return () => document.removeEventListener('visibilitychange', atualizar);
  }, []);
  return versiculo;
}

/** Cartão com o tema do ano em cima e o versículo do dia embaixo. */
export function TemaDoAno() {
  const versiculo = useVersiculoDoDia();
  return (
    <section aria-labelledby="tema-do-ano" className="oui-bloco relative mx-4 overflow-hidden">
      <div className="relative p-5 text-white" style={{ background: 'linear-gradient(120deg, #0959b8, #4f5bd8)' }}>
        <Paisagem />
        <div className="relative max-w-[60%]">
          <p className="text-xs font-semibold">Tema do ano</p>
          <h2 id="tema-do-ano" className="mt-1 text-2xl font-semibold leading-tight tracking-tight">
            {TEMA.titulo}
          </h2>
          <p className="mt-2 text-xs font-semibold">{TEMA.referencia}</p>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xs font-semibold text-[var(--oui-destaque-escuro)]">
          Versículo do dia{versiculo.ocasiao && ` · ${versiculo.ocasiao}`}
        </h3>
        <blockquote className="mt-1 text-pretty text-sm font-medium leading-relaxed">“{versiculo.texto}”</blockquote>
        <p className="mt-1 text-xs font-semibold text-[var(--oui-texto-2)]">{versiculo.referencia}</p>
      </div>
      <button
        type="button"
        onClick={() => compartilhar(versiculo)}
        aria-label="Compartilhar o versículo do dia"
        title="Compartilhar o versículo do dia"
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 active:bg-white/30"
      >
        <Share2 className="h-5 w-5" aria-hidden />
      </button>
    </section>
  );
}
