/** Tema do ano da igreja. Para trocar no próximo ano, basta mudar estes textos. */
const TEMA = {
  titulo: 'Sob o cuidado de Deus',
  versiculo: 'Olhai para as aves do céu',
  referencia: 'Mateus 6:25-34',
};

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

/** Aves do céu e lírios do campo, as imagens de Mateus 6. */
function Paisagem() {
  return (
    <svg viewBox="0 0 160 150" className="absolute bottom-0 right-0 h-full w-auto" aria-hidden>
      <circle cx="118" cy="40" r="46" fill="#fff" opacity=".1" />
      <circle cx="118" cy="40" r="26" fill="#ffd27a" opacity=".9" />
      <path d={AVE} transform="translate(62 26) rotate(-8)" fill="#fff" />
      <path d={AVE} transform="translate(78 74) scale(.65)" fill="#fff" opacity=".85" />
      <path d={AVE} transform="translate(70 50) scale(.5) rotate(6)" fill="#fff" opacity=".7" />
      <path d="M0 150c40-34 92-46 160-40v40Z" fill="#fff" opacity=".14" />
      <path d="M44 150c34-20 72-26 116-20v20Z" fill="#fff" opacity=".14" />
      <Lirio x={112} y={112} escala={0.9} />
      <Lirio x={138} y={102} escala={1.1} />
    </svg>
  );
}

export function TemaDoAno() {
  return (
    <section
      aria-labelledby="tema-do-ano"
      className="oui-bloco relative mx-4 overflow-hidden p-5 text-white"
      style={{ background: 'linear-gradient(120deg, #0959b8, #4f5bd8)' }}
    >
      <Paisagem />
      <div className="relative max-w-[62%]">
        <p className="text-xs font-semibold">Tema do ano</p>
        <h2 id="tema-do-ano" className="mt-1 text-2xl font-semibold leading-tight tracking-tight">
          {TEMA.titulo}
        </h2>
        <p className="mt-3 text-balance text-sm leading-snug">“{TEMA.versiculo}”</p>
        <p className="mt-0.5 text-sm font-semibold">{TEMA.referencia}</p>
      </div>
    </section>
  );
}
