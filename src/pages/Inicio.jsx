import { Link } from 'react-router-dom';
import { HandHeart, Heart, History, Users, MapPin, Instagram, Facebook, ChevronRight } from 'lucide-react';
import { Footer } from '../components/Footer.jsx';
import { CabecalhoGrande } from '../components/ui/CabecalhoGrande.jsx';
import { IconeColorido } from '../components/ui/IconeColorido.jsx';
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
            <span className="w-full text-[12px] font-medium leading-tight [hyphens:manual]">{label}</span>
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
        <div className="flex items-start gap-4">
          <IconeColorido Icon={MapPin} cor="verde" />
          <div className="min-w-0">
            <p className="text-[16px] font-semibold">Templo Central</p>
            <address className="mt-0.5 not-italic text-[14px] leading-relaxed text-[var(--oui-texto-2)]">
              {ENDERECO.rua} – {ENDERECO.bairro}
              <br />
              {ENDERECO.cidade} · {ENDERECO.referencia}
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
          <span className="flex-1 text-[16px] font-medium">Instagram</span>
          <ChevronRight className="h-5 w-5 text-[#aeaeb2]" aria-hidden />
        </a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="oui-linha">
          <IconeColorido Icon={Facebook} cor="azul" />
          <span className="flex-1 text-[16px] font-medium">Facebook</span>
          <ChevronRight className="h-5 w-5 text-[#aeaeb2]" aria-hidden />
        </a>
      </div>
    </section>
  );
}

export function Inicio() {
  return (
    <div className="oui-pagina">
      <CabecalhoGrande
        titulo="AD Belém Jales"
        subtitulo="Lugar de cura e recomeços"
        icone={<img src="/static/LogoBleia.svg" alt="" className="size-14 object-contain" />}
      />
      <div className="mx-auto flex max-w-3xl flex-col gap-7 pb-8">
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
