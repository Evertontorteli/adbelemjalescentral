import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Heart, Church, Users, LayoutGrid, ChevronRight } from 'lucide-react';
import { IconeColorido } from './ui/IconeColorido.jsx';

const menuItemsDesktop = [
  { label: 'Início', to: '/' },
  { label: 'Eventos', to: '/eventos' },
  { label: 'Igreja', to: '/igreja' },
  { label: 'Doação', to: '/doacao' },
  { label: 'Departamentos', to: '/departamentos' },
];

const menuItemsMobileMain = [
  { label: 'Início', to: '/', Icon: Home },
  { label: 'Eventos', to: '/eventos', Icon: Calendar },
  { label: 'Doação', to: '/doacao', Icon: Heart },
];

const menuItemsMobileMais = [
  { label: 'Igreja', descricao: 'Nossa história', to: '/igreja', Icon: Church, cor: 'laranja' },
  { label: 'Departamentos', descricao: 'Ministérios e como participar', to: '/departamentos', Icon: Users, cor: 'roxo' },
];

const DESKTOP_BREAKPOINT_PX = 1024;

function isActive(pathname, to) {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(to + '/');
}

/** Item da barra inferior: o ativo ganha uma pílula atrás do ícone e do texto, como no One UI. */
function ItemBarra({ Icon, label, active, ...props }) {
  const Comp = props.to ? Link : 'button';
  return (
    <Comp
      {...props}
      aria-current={active && props.to ? 'page' : undefined}
      className={`flex min-h-14 flex-1 touch-manipulation flex-col items-center justify-center gap-1 rounded-full transition-colors duration-200 ${
        active ? 'bg-[var(--oui-destaque-claro)] text-[var(--oui-destaque-escuro)]' : 'text-[#3c3c43] active:bg-black/5'
      }`}
    >
      <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.3 : 1.9} aria-hidden />
      <span className={`text-xs leading-tight ${active ? 'font-semibold' : 'font-medium text-[#5f6368]'}`}>
        {label}
      </span>
    </Comp>
  );
}

export function Navigation() {
  const { pathname } = useLocation();
  const [isMaisOpen, setIsMaisOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= DESKTOP_BREAKPOINT_PX
  );

  const isMaisActive = menuItemsMobileMais.some((i) => isActive(pathname, i.to));

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT_PX}px)`);
    const handleChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // Fecha a folha com Esc e ao trocar de página
  useEffect(() => setIsMaisOpen(false), [pathname]);
  useEffect(() => {
    if (!isMaisOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsMaisOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.classList.add('oui-folha-aberta');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('oui-folha-aberta');
    };
  }, [isMaisOpen]);

  return (
    <>
      {isDesktop && (
        <header aria-label="Navegação principal" className="oui-vidro fixed inset-x-0 top-0 z-50 border-b border-black/5">
          <nav className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6">
            <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
              <img src="/static/LogoBleia.svg" alt="" className="size-10 object-contain" />
              <span className="flex flex-col">
                <span className="text-base font-semibold leading-tight text-[var(--oui-texto)]">AD Belém Jales</span>
                <span className="mt-0.5 text-xs leading-tight text-[var(--oui-texto-2)]">Sob o cuidado de Deus</span>
              </span>
            </Link>
            <div className="flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              {menuItemsDesktop.map((item) => {
                const active = isActive(pathname, item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 text-base transition-colors ${
                      active ? 'bg-[var(--oui-destaque)] font-semibold text-white' : 'font-medium text-[#3c3c43] hover:bg-black/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </header>
      )}

      {!isDesktop && (
        <nav
          aria-label="Navegação principal"
          className="oui-vidro-claro fixed left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 rounded-full border border-white/60 px-2 py-1.5 shadow-[0_8px_28px_rgba(17,24,39,0.16)]"
          style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-stretch">
            {menuItemsMobileMain.map((item) => (
              <ItemBarra key={item.to} to={item.to} Icon={item.Icon} label={item.label} active={isActive(pathname, item.to)} />
            ))}
            <ItemBarra
              type="button"
              Icon={LayoutGrid}
              label="Mais"
              active={isMaisActive || isMaisOpen}
              aria-haspopup="dialog"
              aria-expanded={isMaisOpen}
              onClick={() => setIsMaisOpen(true)}
            />
          </div>
        </nav>
      )}

      {isMaisOpen && (
        <div className="fixed inset-0 z-[99999]" role="dialog" aria-modal="true" aria-label="Mais opções">
          <button
            type="button"
            className="oui-escurece absolute inset-0 bg-black/40"
            aria-label="Fechar"
            onClick={() => setIsMaisOpen(false)}
          />
          <div
            className="oui-folha absolute inset-x-0 bottom-0 rounded-t-[1.75rem] bg-[var(--oui-fundo)] px-3 pt-2"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#c7c7cc]" aria-hidden />
            <h2 className="px-3 pb-3 text-lg font-semibold text-[var(--oui-texto)]">Mais</h2>
            <div className="oui-bloco overflow-hidden">
              {menuItemsMobileMais.map(({ to, label, descricao, Icon, cor }) => (
                <Link key={to} to={to} className="oui-linha">
                  <IconeColorido Icon={Icon} cor={cor} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium">{label}</span>
                    <span className="block text-sm text-[var(--oui-texto-2)]">{descricao}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 text-[#aeaeb2]" aria-hidden />
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsMaisOpen(false)}
              className="oui-botao oui-botao-secundario mt-3 w-full"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
