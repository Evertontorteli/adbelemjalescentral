import { Link } from 'react-router-dom';
import { HandHeart, Heart, History, Users, MapPin, Instagram, Facebook, ChevronRight } from 'lucide-react';
import { Footer } from '../components/Footer.jsx';
import { CabecalhoApp } from '../components/ui/CabecalhoApp.jsx';
import { IconeColorido } from '../components/ui/IconeColorido.jsx';
import { TemaDoAno } from '../components/inicio/TemaDoAno.jsx';
import { ProximosEventos } from '../components/inicio/ProximosEventos.jsx';
import { Pastor } from '../components/Pastor.jsx';
import { ENDERECO, MAPS_URL, ORACAO_URL, INSTAGRAM_URL, FACEBOOK_URL } from '../config/contato.js';

const ATALHOS = [
  { label: 'Pedido de oração', href: ORACAO_URL, Icon: HandHeart, cor: 'roxo', externo: true },
  { label: 'Fazer uma doação', to: '/doacao', Icon: Heart, cor: 'rosa' },
  { label: 'Nossa história', to: '/igreja', Icon: History, cor: 'laranja' },
  { label: 'Departa\u00admentos', to: '/departamentos', Icon: Users, cor: 'azul' },
];

const ATALHO_CLASS =
  'flex min-w-0 flex-col items-center gap-2 rounded-2xl px-0 py-2 text-center text-[var(--oui-texto)] transition-colors active:bg-[#f1f1f4]';

/** Atalhos em um bloco só, quatro lado a lado (cabem em qualquer celular, sem deslizar). */
function Atalhos() {
  return (
    <nav aria-label="Atalhos" className="oui-bloco mx-4 grid grid-cols-4 p-2">
      {ATALHOS.map(({ label, to, href, Icon, cor, externo }) => {
        const conteudo = (
          <>
            <IconeColorido Icon={Icon} cor={cor} tamanho="grande" />
            <span className="w-full text-xs font-medium leading-tight [hyphens:manual]">{label}</span>
          </>
        );
        return externo ? (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={ATALHO_CLASS} aria-label={label.replace('\u00ad', '')}>
            {conteudo}
          </a>
        ) : (
          <Link key={label} to={to} className={ATALHO_CLASS} aria-label={label.replace('\u00ad', '')}>
            {conteudo}
          </Link>
        );
      })}
    </nav>
  );
}

function OndeEstamos() {
  return (
    <section aria-labelledby="onde-estamos">
      <h2 id="onde-estamos" className="oui-subtitulo px-9">Onde estamos</h2>
      <div className="oui-bloco mx-4 p-5">
        <div className="flex items-center gap-3">
          <IconeColorido Icon={MapPin} cor="verde" tamanho="grande" />
          <div className="min-w-0">
            <p className="text-base font-semibold leading-snug">Templo Central</p>
            <address className="mt-0.5 not-italic text-sm leading-normal text-[var(--oui-texto-2)]">
              <span className="block">{ENDERECO.rua.replace(/^Avenida /, 'Av. ')}</span>
              <span className="block">{ENDERECO.bairro} · {ENDERECO.cidade}</span>
              <span className="block">{ENDERECO.referencia}</span>
            </address>
          </div>
        </div>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="oui-botao oui-botao-principal mt-4 w-full">
          Como chegar
        </a>
      </div>
    </section>
  );
}

function RedesSociais() {
  return (
    <section aria-labelledby="redes-sociais">
      <h2 id="redes-sociais" className="oui-subtitulo px-9">Siga a igreja</h2>
      <div className="oui-bloco mx-4 overflow-hidden">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="oui-linha">
          <IconeColorido Icon={Instagram} cor="rosa" />
          <span className="flex-1 text-base font-medium">Instagram</span>
          <ChevronRight className="h-5 w-5 text-[#aeaeb2]" aria-hidden />
        </a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="oui-linha">
          <IconeColorido Icon={Facebook} cor="azul" />
          <span className="flex-1 text-base font-medium">Facebook</span>
          <ChevronRight className="h-5 w-5 text-[#aeaeb2]" aria-hidden />
        </a>
      </div>
    </section>
  );
}

export function Inicio() {
  return (
    <div className="oui-pagina">
      <CabecalhoApp tituloPrincipal />
      <div className="mx-auto flex max-w-3xl flex-col gap-7 pb-8 lg:pt-10">
        <TemaDoAno />
        <Atalhos />
        <ProximosEventos />
        <Pastor />
        <OndeEstamos />
        <RedesSociais />
      </div>
      <Footer />
    </div>
  );
}
