import { Link } from 'react-router-dom';
import { MapPin, Users } from 'lucide-react';
import { CabecalhoGrande } from '../components/ui/CabecalhoGrande.jsx';
import { ENDERECO, MAPS_URL } from '../config/contato.js';

const B = ({ children }) => <strong className="font-semibold text-[var(--oui-texto)]">{children}</strong>;

const LINHA_DO_TEMPO = [
  {
    marco: '1948',
    titulo: 'Origem',
    texto: (
      <>
        A Assembleia de Deus – Ministério do Belém em Jales/SP nasceu no final de 1948, quando o <B>Pr. Florentino Zacarias</B> chegou à região com sua família. Após dois anos de trabalho missionário, iniciou os cultos em Jales — primeiro debaixo de uma mangueira, depois nas casas dos irmãos.
      </>
    ),
  },
  {
    marco: '1970',
    titulo: 'Crescimento',
    texto: (
      <>
        Com o crescimento da igreja, foi necessário alugar um salão na Rua Oito. Em <B>30 de agosto de 1970</B>, foi inaugurado o templo próprio no Jardim América.
      </>
    ),
  },
  {
    marco: 'Décadas seguintes',
    titulo: 'Expansão',
    texto: (
      <>
        Durante <B>34 anos</B> de liderança, o Pr. Florentino expandiu a obra por toda a região, alcançando inclusive o Mato Grosso do Sul e o Triângulo Mineiro. Em seguida, o <B>Pr. Sebastião Umbelino de Oliveira</B> assumiu a presidência, conduzindo um período de grande crescimento e construindo o Centro de Eventos na Avenida Francisco Jales — hoje conhecido como o <B>Templo Central</B> das Assembleias de Deus Ministério Belém de Jales e região.
      </>
    ),
  },
  {
    marco: '2007',
    titulo: 'Continuidade',
    texto: (
      <>
        Em dezembro de 2007, a presidência foi transferida ao <B>Pr. Claudio de Oliveira</B>, que segue dando continuidade ao legado com dedicação e visão.
      </>
    ),
  },
  {
    marco: 'Hoje',
    titulo: 'Hoje',
    destaque: true,
    texto: (
      <>
        Atualmente, a igreja conta com milhares de membros, diversas congregações na cidade e região, além de missionários, atuando no Brasil e no exterior.
      </>
    ),
  },
];

const CARD_CLASS = 'oui-bloco';

export default function Igreja() {
  return (
    <div className="oui-pagina">
      <CabecalhoGrande titulo="Nossa História" subtitulo="AD Belém – Ministério do Belém em Jales/SP" />
      <div className="mx-auto max-w-3xl px-4">
        <ol className="oui-bloco p-5">
          {LINHA_DO_TEMPO.map((item, i) => {
            const ultimo = i === LINHA_DO_TEMPO.length - 1;
            return (
              <li key={item.titulo} className="relative flex gap-4 pb-8 last:pb-0">
                {/* Linha vertical ligando os marcos */}
                {!ultimo && <span className="absolute left-[11px] top-7 bottom-0 w-0.5 bg-[var(--oui-destaque-claro)]" aria-hidden />}
                <span
                  className={`relative z-10 mt-1 h-6 w-6 shrink-0 rounded-full border-4 ${
                    item.destaque ? 'border-[var(--oui-destaque)] bg-[var(--oui-destaque)]' : 'border-[var(--oui-destaque-claro)] bg-[var(--oui-destaque)]'
                  }`}
                  aria-hidden
                />
                <section className="min-w-0 flex-1" aria-labelledby={`marco-${i}`}>
                  {item.marco !== item.titulo && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--oui-destaque)]">{item.marco}</p>
                  )}
                  <h2 id={`marco-${i}`} className="text-[19px] font-semibold text-[var(--oui-texto)]">{item.titulo}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--oui-texto)] [text-wrap:pretty] md:text-base">{item.texto}</p>
                </section>
              </li>
            );
          })}
        </ol>

        <section aria-labelledby="venha-visitar" className={`mt-7 p-5 text-center ${CARD_CLASS}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--oui-texto-2)]">Lugar de cura e recomeços</p>
          <h2 id="venha-visitar" className="mt-1 text-[19px] font-semibold text-[var(--oui-texto)]">Venha nos visitar</h2>
          <address className="mt-2 not-italic text-sm leading-relaxed text-[var(--oui-texto-2)]">
            Templo Central · {ENDERECO.rua} – {ENDERECO.bairro}
            <br />
            {ENDERECO.cidade} · {ENDERECO.referencia}
          </address>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--oui-destaque)] px-5 text-base font-semibold text-white transition-colors hover:bg-[var(--oui-destaque-escuro)]"
            >
              <MapPin className="h-5 w-5" aria-hidden />
              Como chegar
            </a>
            <Link
              to="/departamentos"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#e9e9ee] px-5 text-base font-medium text-[var(--oui-texto)] transition-colors hover:bg-[#e1e1e7]"
            >
              <Users className="h-5 w-5" aria-hidden />
              Departamentos
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
