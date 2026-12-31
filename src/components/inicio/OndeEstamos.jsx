import { ENDERECO, MAPS_URL } from '../../config/contato.js';

/** Mapa ilustrativo (desenhado em código, não é o mapa real da região). O pino fica no centro. */
function MapaIlustrado() {
  return (
    <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 top-0 h-60 w-full" aria-hidden>
      <rect width="800" height="300" fill="#e9e9ec" />
      <g fill="#86dcb0">
        <path d="M60 175c40-34 84-50 128-54 12 10 4 24-14 32-42 16-74 40-104 74-20-8-24-34-10-52Z" />
        <path d="M262 28l62 62-46 18Z" />
        <path d="M470 18c60 4 118 16 160 34 8 14-6 20-24 18-52-6-98-16-138-32-10-8-10-18 2-20Z" />
        <path d="M486 176c24-10 48-8 58 8 8 26-4 60-26 76-26-10-42-56-32-84Z" />
        <path d="M690 170c30-14 62-8 80 14 8 34-8 66-42 72-32-6-52-48-38-86Z" />
      </g>
      <g fill="#93d6fb">
        <path d="M640 0h110c-14 24-84 30-110 0Z" />
        <rect x="694" y="92" width="66" height="26" rx="11" />
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="5">
          <path d="M30 0l70 92 26 120M176 0l-76 92M100 92l150-34M222 108l24 192M330 0l-12 74 60 34M318 74l-90 30M440 40l-16 70M424 110l132 20M520 40l-36 160M600 60l-14 108M586 168l110-6M660 70l-20 230M560 200l-30 100M150 204l70 96M300 150l30 150M330 226l-90 34M470 206l-116 40M700 190l100 24M740 60l-30 130M0 236l126-24" />
        </g>
        <g strokeWidth="12">
          <path d="M0 130c60-46 140-62 230-100L300 0M0 262c110-70 230-116 400-112 90 2 130 50 220 52 70 0 110 10 180 34M220 0l64 158M400 150c30-40 40-90 36-150M400 150l110 80-40 70M436 34c110 14 220 40 364 58M640 0l-90 200-40 100M800 20L680 300" />
        </g>
      </g>
    </svg>
  );
}

/** Cartão de localização: mapa ao fundo que some em degradê até o endereço. */
export function OndeEstamos() {
  return (
    <section aria-labelledby="onde-estamos">
      <h2 id="onde-estamos" className="oui-subtitulo px-9">Onde estamos</h2>
      <div className="oui-bloco relative mx-4 overflow-hidden">
        <MapaIlustrado />
        <div className="absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-white/0 from-30% to-white to-85%" aria-hidden />
        <div className="relative flex h-36 items-center justify-center" aria-hidden>
          <span className="absolute h-20 w-20 rounded-full bg-[var(--oui-destaque)]/15" />
          <svg viewBox="0 0 40 50" className="relative h-14 w-auto -translate-y-3 drop-shadow-md">
            <path d="M20 1C9.500 1 1 9.500 1 20c0 12 13 21 17 28a2.300 2.300 0 0 0 4 0c4-7 17-16 17-28C39 9.500 30.500 1 20 1Z" fill="var(--oui-destaque)" />
            <circle cx="20" cy="20" r="11" fill="#fff" />
            <circle cx="20" cy="20" r="5.500" fill="var(--oui-destaque)" />
          </svg>
        </div>
        <div className="relative flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-lg font-semibold leading-snug">Templo Central</p>
            <address className="mt-0.5 not-italic text-sm leading-normal text-[var(--oui-texto-2)]">
              <span className="block">{ENDERECO.rua.replace(/^Avenida /, 'Av. ')}</span>
              <span className="block">{ENDERECO.bairro} · {ENDERECO.cidade}</span>
              <span className="block">{ENDERECO.referencia}</span>
            </address>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="oui-botao oui-botao-principal w-full sm:w-auto sm:px-8">
            Como chegar
          </a>
        </div>
      </div>
    </section>
  );
}
