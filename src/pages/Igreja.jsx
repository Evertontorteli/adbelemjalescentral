import { CabecalhoGrande } from '../components/ui/CabecalhoGrande.jsx';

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
                    <p className="text-sm font-semibold text-[var(--oui-destaque)]">{item.marco}</p>
                  )}
                  <h2 id={`marco-${i}`} className="text-lg font-semibold text-[var(--oui-texto)]">{item.titulo}</h2>
                  <p className="mt-2 text-base leading-relaxed text-[var(--oui-texto)] [text-wrap:pretty] md:text-base">{item.texto}</p>
                </section>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
