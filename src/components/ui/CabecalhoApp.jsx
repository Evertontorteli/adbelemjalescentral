/**
 * Topo de todas as páginas: logo como avatar, nome e lema à esquerda.
 * No celular fica preso ao rolar, com o fundo em degradê (o conteúdo some aos poucos por baixo).
 * No computador não aparece: a barra do menu já mostra a logo, o nome e o lema.
 * Só no Início o nome da igreja é o título (h1), por isso ali ele continua disponível para leitores de tela.
 */
export function CabecalhoApp({ largura = 'max-w-3xl', tituloPrincipal = false }) {
  const Nome = tituloPrincipal ? 'h1' : 'p';
  return (
    <header
      className={`oui-topo-degrade pointer-events-none sticky top-0 z-40 ${tituloPrincipal ? 'lg:sr-only' : 'lg:hidden'}`}
    >
      <div className={`mx-auto flex ${largura} items-center gap-3 px-5 pb-7 pt-[calc(0.75rem+env(safe-area-inset-top))]`}>
        <img src="/static/LogoBleia.svg" alt="" className="size-12 shrink-0 object-contain" />
        <div className="min-w-0">
          <Nome className="text-xl font-semibold leading-tight tracking-tight">AD Belém Jales</Nome>
          <p className="text-sm text-[var(--oui-texto-2)]">Sob o cuidado de Deus</p>
        </div>
      </div>
    </header>
  );
}
