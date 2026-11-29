-- Finanzas Casa: tabla de datos por usuario con seguridad a nivel de fila.
-- Pégalo completo en Supabase > SQL Editor > New query > Run.

create table if not exists public.finanzas (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb       not null,
  updated_at timestamptz not null default now()
);

alter table public.finanzas enable row level security;

-- Cada usuario solo puede ver y modificar SU fila. Sin sesión no se puede nada.
drop policy if exists "finanzas_select_own" on public.finanzas;
drop policy if exists "finanzas_insert_own" on public.finanzas;
drop policy if exists "finanzas_update_own" on public.finanzas;
drop policy if exists "finanzas_delete_own" on public.finanzas;

create policy "finanzas_select_own" on public.finanzas
  for select to authenticated using (auth.uid() = user_id);
create policy "finanzas_insert_own" on public.finanzas
  for insert to authenticated with check (auth.uid() = user_id);
create policy "finanzas_update_own" on public.finanzas
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "finanzas_delete_own" on public.finanzas
  for delete to authenticated using (auth.uid() = user_id);

-- Nadie anónimo toca la tabla.
revoke all on public.finanzas from anon;
grant select, insert, update, delete on public.finanzas to authenticated;
