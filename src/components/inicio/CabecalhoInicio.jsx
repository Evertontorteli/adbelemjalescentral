/**
 * Topo do Início: logo como avatar, nome e lema à esquerda.
 * No celular fica preso ao rolar, com o fundo em degradê (o conteúdo some aos poucos por baixo).
 * No computador rola junto com a página, porque o menu do topo já é fixo e mostra a logo.
 */
export function CabecalhoInicio() {
  return (
    <header className="oui-topo-degrade pointer-events-none sticky top-0 z-40 lg:static">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 pb-7 pt-[calc(0.75rem+env(safe-area-inset-top))] lg:pt-10">
        <img src="/static/LogoBleia.svg" alt="" className="size-12 shrink-0 object-contain" />
        <div className="min-w-0">
          <h1 className="text-xl font-semibold leading-tight tracking-tight">AD Belém Jales</h1>
          <p className="text-sm text-[var(--oui-texto-2)]">Sob o cuidado de Deus</p>
        </div>
      </div>
    </header>
  );
}
