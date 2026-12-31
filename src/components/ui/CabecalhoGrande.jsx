import { useEffect, useRef, useState } from 'react';

/**
 * Cabeçalho no estilo One UI: título grande no alto da página.
 * Ao rolar, o título grande sai de vista e aparece uma barra fina com desfoque
 * e o título pequeno (só no celular; no computador o menu do topo já fica fixo).
 */
export function CabecalhoGrande({ titulo, subtitulo, icone = null, acao = null, largura = 'max-w-3xl' }) {
  const sentinela = useRef(null);
  const [compacto, setCompacto] = useState(false);

  useEffect(() => {
    const el = sentinela.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(([entry]) => setCompacto(!entry.isIntersecting), {
      rootMargin: '-56px 0px 0px 0px',
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Barra compacta (celular) */}
      <div
        aria-hidden={!compacto}
        className={`oui-vidro fixed inset-x-0 top-0 z-40 transition-opacity duration-200 lg:hidden ${
          compacto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-5">
          <p className="truncate text-[17px] font-semibold text-[var(--oui-texto)]">{titulo}</p>
          {acao}
        </div>
      </div>

      {/* Título grande */}
      <header
        className={`mx-auto ${largura} px-6 pb-6 pt-[calc(3.5rem+env(safe-area-inset-top))] lg:pt-12`}
      >
        {icone && <div className="mb-4">{icone}</div>}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-[var(--oui-texto)] lg:text-[2.5rem]">
              {titulo}
            </h1>
            {subtitulo && <p className="mt-1 text-[15px] text-[var(--oui-texto-2)]">{subtitulo}</p>}
          </div>
          {acao && <div className="shrink-0">{acao}</div>}
        </div>
        <div ref={sentinela} className="h-px" aria-hidden />
      </header>
    </>
  );
}
