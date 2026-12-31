import { CabecalhoApp } from './CabecalhoApp.jsx';

/** Topo das páginas internas: cabeçalho da igreja (preso ao rolar) e, abaixo, o título da página. */
export function CabecalhoGrande({ titulo, subtitulo, largura = 'max-w-3xl' }) {
  return (
    <>
      <CabecalhoApp largura={largura} />
      <div className={`mx-auto ${largura} px-5 pb-6 lg:pt-10`}>
        <h1 className="text-[2rem] font-semibold leading-tight tracking-tight lg:text-[2.5rem]">{titulo}</h1>
        {subtitulo && <p className="mt-1 text-base text-[var(--oui-texto-2)]">{subtitulo}</p>}
      </div>
    </>
  );
}
