import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CapaEvento } from '../eventos/CapaEvento.jsx';
import { EventImage } from '../eventos/EventImage.jsx';
import { fetchMonthEvents, formatTimeRange, getEventImageUrl, isSameDay } from '../../utils/eventos.js';

const QUANTIDADE = 3;

function getStart(event) {
  return event.start?.dateTime || event.start?.date;
}

/** Ainda não terminou (eventos de hoje que já acabaram ficam de fora). */
function isUpcoming(event, now) {
  const end = event.end?.dateTime || event.end?.date || getStart(event);
  return new Date(end).getTime() > now.getTime();
}

/** Próximos eventos do Google Calendar (mês atual e, se precisar, o seguinte). */
export function ProximosEventos() {
  const [events, setEvents] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const now = new Date();
    (async () => {
      try {
        let items = (await fetchMonthEvents(now.getMonth(), now.getFullYear(), controller.signal))
          .filter((e) => isUpcoming(e, now));
        if (items.length < QUANTIDADE) {
          const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
          const more = await fetchMonthEvents(next.getMonth(), next.getFullYear(), controller.signal);
          items = items.concat(more);
        }
        // Um evento que atravessa a virada do mês pode vir nas duas buscas.
        const vistos = new Set();
        items = items.filter((e) => !vistos.has(e.id) && vistos.add(e.id));
        setEvents(items.slice(0, QUANTIDADE));
      } catch (err) {
        if (err?.name !== 'AbortError') setError(true);
      }
    })();
    return () => controller.abort();
  }, []);

  const today = new Date();

  return (
    <section aria-labelledby="proximos-eventos">
      <div className="flex items-center justify-between gap-3 pl-9 pr-5">
        <h2 id="proximos-eventos" className="oui-subtitulo px-0">
          Próximos eventos
        </h2>
        <Link to="/eventos" className="-mt-2 inline-flex min-h-11 items-center px-2 text-sm font-semibold text-[var(--oui-destaque)]">
          Ver todos
        </Link>
      </div>

      <div className="oui-bloco mx-4 overflow-hidden">
        {events === null && !error && (
          <ul aria-label="Carregando eventos">
            {Array.from({ length: QUANTIDADE }, (_, i) => (
              <li key={i} className="oui-linha">
                <div className="h-14 w-14 shrink-0 animate-pulse rounded-[1.1rem] bg-[#f3f4f6]" />
                <div className="h-14 w-12 shrink-0 animate-pulse rounded-[1.1rem] bg-[#f3f4f6]" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[#f3f4f6]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-[#f3f4f6]" />
                </div>
              </li>
            ))}
          </ul>
        )}

        {(error || (events && events.length === 0)) && (
          <Link to="/eventos" className="oui-linha justify-between text-base">
            {error ? 'Não foi possível carregar agora. Ver programação' : 'Nenhum evento nos próximos dias. Ver programação'}
            <ChevronRight className="h-5 w-5 shrink-0 text-[#aeaeb2]" aria-hidden />
          </Link>
        )}

        {events && events.length > 0 && (
          <ul>
            {events.map((event) => {
              const start = getStart(event);
              const d = new Date(start);
              const isToday = isSameDay(start, today);
              const timeLabel = formatTimeRange(start, event.end?.dateTime || event.end?.date, !!event.start?.date);
              return (
                <li key={event.id} className="oui-linha p-0">
                  <Link
                    to={`/eventos?e=${encodeURIComponent(event.id)}&m=${d.getMonth()}&y=${d.getFullYear()}`}
                    className="flex w-full items-center gap-3 px-5 py-3"
                  >
                    <EventImage
                      imageUrl={getEventImageUrl(event)}
                      className="h-14 w-14 shrink-0 rounded-[1.1rem]"
                      fallback={
                        <CapaEvento nome={event.summary} semente={event.id} compacta className="h-14 w-14 shrink-0 rounded-[1.1rem]" />
                      }
                    />
                    <div
                      className={`flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-[1.1rem] ${
                        isToday ? 'bg-[var(--oui-destaque)] text-white' : 'bg-[#f1f1f4] text-[var(--oui-texto)]'
                      }`}
                      aria-hidden
                    >
                      <span className="text-xs font-semibold uppercase leading-none">
                        {isToday ? 'Hoje' : d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}
                      </span>
                      <span className="mt-1 text-2xl font-bold leading-none">{d.getDate()}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-base font-semibold leading-snug">{event.summary?.trim() || 'Evento'}</p>
                      <p className="text-sm text-[var(--oui-texto-2)]">
                        <span className="sr-only">{d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}, </span>
                        {timeLabel || 'Dia todo'}
                      </p>
                    </div>
                    <ChevronRight className="hidden h-5 w-5 shrink-0 sm:block text-[#aeaeb2]" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
