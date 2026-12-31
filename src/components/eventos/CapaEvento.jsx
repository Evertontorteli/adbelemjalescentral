import {
  Baby, BookOpen, Church, Droplets, Flame, Flower2, Globe, Grape, HandHeart, HeartHandshake, Music, PartyPopper, Users,
} from 'lucide-react';

/**
 * Temas das capas genéricas, usadas quando o evento não tem imagem no Google Agenda.
 * Vale o primeiro tema cuja palavra aparece no nome do evento (a ordem importa: "Batismo e
 * Aniversário" é batismo, "Festividade Jovens" é jovens).
 */
const TEMAS = [
  { palavras: /batismo/, Icon: Droplets, cores: ['#0ea5b7', '#1f6fe0'] },
  { palavras: /santa ceia|\bceia\b/, Icon: Grape, cores: ['#8b3fd1', '#c2357a'] },
  { palavras: /jove(m|ns)|umadej|adolescente/, Icon: Flame, cores: ['#f59324', '#e0405e'] },
  { palavras: /crianca|infantil|\bebf\b/, Icon: Baby, cores: ['#f2a51f', '#2fa36b'] },
  { palavras: /mulher|ufadja|pastoras|irmas|\bcha\b/, Icon: Flower2, cores: ['#e65a96', '#8d5cf0'] },
  { palavras: /casais|casamento|familia|unidos/, Icon: HeartHandshake, cores: ['#e2476a', '#f0803c'] },
  { palavras: /missoes|missao|missionari/, Icon: Globe, cores: ['#159a63', '#1a7fc4'] },
  { palavras: /escola|biblic|teolog|\bebd\b|\bebo\b|curso|estudo|seminario|conferencia/, Icon: BookOpen, cores: ['#5562e8', '#1f8fe0'] },
  { palavras: /louvor|coral|orquestra|musica|adoracao|cantata/, Icon: Music, cores: ['#7b5cf0', '#3f7cf0'] },
  { palavras: /oracao|vigilia|consagracao|jejum|campanha/, Icon: HandHeart, cores: ['#39439f', '#7b5cf0'] },
  { palavras: /reuniao|obreiros|ministerio|lideranca/, Icon: Users, cores: ['#4b6584', '#2f7bd6'] },
  { palavras: /festividade|festa|aniversario|congresso|confraternizacao/, Icon: PartyPopper, cores: ['#7b5cf0', '#e0457b'] },
];
const TEMA_PADRAO = { Icon: Church, cores: ['#1f7aec', '#5562e8'] };

function escolherTema(nome) {
  const texto = (nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return TEMAS.find((t) => t.palavras.test(texto)) || TEMA_PADRAO;
}

/**
 * Capa desenhada em código (não baixa nada). A semente muda a composição entre eventos do mesmo tema.
 * `compacta`: miniatura para listas, só com o desenho no centro.
 */
export function CapaEvento({ nome, semente = '', compacta = false, className = '' }) {
  const { Icon, cores } = escolherTema(nome);
  const n = [...semente].reduce((soma, c) => (soma * 31 + c.charCodeAt(0)) >>> 0, 7);
  const lado = n % 2 ? 'left' : 'right';
  const oposto = lado === 'left' ? 'right' : 'left';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden text-white ${className}`}
      style={{ background: `linear-gradient(${115 + (n % 5) * 15}deg, ${cores[0]}, ${cores[1]})` }}
      aria-hidden
    >
      {compacta ? (
        <Icon className="h-7 w-7" strokeWidth={2} />
      ) : (
        <>
          <span className="absolute h-[130%] aspect-square rounded-full bg-white/10" style={{ [lado]: '-18%', top: '-45%' }} />
          <span className="absolute h-[80%] aspect-square rounded-full bg-white/10" style={{ [oposto]: '-8%', bottom: '-35%' }} />
          <Icon className="absolute h-[95%] w-auto opacity-15" style={{ [oposto]: '4%', top: '-12%' }} strokeWidth={1.2} />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white/25">
            <Icon className="h-10 w-10" strokeWidth={2} />
          </span>
        </>
      )}
    </div>
  );
}
