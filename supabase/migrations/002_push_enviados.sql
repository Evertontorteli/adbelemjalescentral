-- Registro dos lembretes já enviados, para o cron não mandar o mesmo aviso duas vezes
-- (o Vercel Cron pode atrasar ou rodar de novo; a chave única impede duplicados).

create table if not exists public.push_enviados (
  event_id text not null,
  inicio text not null,
  enviado_em timestamptz default now(),
  primary key (event_id, inicio)
);

alter table public.push_enviados enable row level security;

create policy "Apenas service role"
  on public.push_enviados
  for all
  using (false)
  with check (false);
