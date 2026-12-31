/** Cores dos ícones, inspiradas nas Configurações do One UI (glifo branco sobre cor viva). */
const CORES = {
  azul: '#1f7aec',
  verde: '#16914c',
  laranja: '#dd6b0b',
  roxo: '#7b5cf0',
  rosa: '#dd3f76',
  turquesa: '#0b8a8f',
  indigo: '#5562e8',
  cinza: '#6b7280',
};

const TAMANHOS = {
  medio: { caixa: 'h-10 w-10 rounded-[0.9rem]', glifo: 'h-5 w-5' },
  grande: { caixa: 'h-[3.25rem] w-[3.25rem] rounded-[1.15rem]', glifo: 'h-6 w-6' },
};

export function IconeColorido({ Icon, cor = 'azul', tamanho = 'medio' }) {
  const t = TAMANHOS[tamanho];
  return (
    <span
      className={`flex shrink-0 items-center justify-center text-white ${t.caixa}`}
      style={{ backgroundColor: CORES[cor] }}
      aria-hidden
    >
      <Icon className={t.glifo} strokeWidth={2.2} />
    </span>
  );
}
