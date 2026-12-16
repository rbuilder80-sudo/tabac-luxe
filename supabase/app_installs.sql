-- Private PWA install count (free, existing Supabase project).
-- Already applied to project ujmblinyxfjvpntfkohz on 2026-12-16.
-- pwa-install.js inserts one row per device on 'appinstalled'.
-- Visitors can insert only: RLS on, no select policy, no public read.
-- Nothing is shown to customers. Read the count privately with:
--   select count(*) as install_count from public.app_installs;
-- in the Supabase dashboard SQL editor / Table Editor (app_installs).

create table if not exists public.app_installs (
  id bigint generated always as identity primary key,
  installed_at timestamptz not null default now(),
  platform text,
  user_agent text,
  language text,
  page_path text
);
alter table public.app_installs enable row level security;
drop policy if exists "anon can record install" on public.app_installs;
create policy "anon can record install"
  on public.app_installs for insert to anon with check (true);
revoke all on public.app_installs from anon, authenticated;
grant insert on public.app_installs to anon;
