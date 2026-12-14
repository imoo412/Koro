-- Kōro : table de progression (une ligne par compte)
-- À coller dans Supabase → SQL Editor → New query → Run

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Chacun ne voit et ne modifie que sa propre progression
alter table public.progress enable row level security;

drop policy if exists "progress: lire la sienne" on public.progress;
create policy "progress: lire la sienne" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "progress: créer la sienne" on public.progress;
create policy "progress: créer la sienne" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "progress: modifier la sienne" on public.progress;
create policy "progress: modifier la sienne" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "progress: supprimer la sienne" on public.progress;
create policy "progress: supprimer la sienne" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- ============ v4 : abonnement Pro et compteur IA ============
-- L'élève peut LIRE son profil, mais ne peut pas le modifier :
-- seules les fonctions serveur (clé service_role) changent le plan et le compteur.
create table if not exists public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  plan            text not null default 'free' check (plan in ('free','pro')),
  plan_until      timestamptz,
  stripe_customer text,
  ai_used         int  not null default 0,   -- créations gratuites utilisées (à vie)
  ai_month        text,                      -- mois en cours, ex. 2026-12
  ai_month_used   int  not null default 0,   -- créations ce mois-ci (Pro)
  updated_at      timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profiles: lire le sien" on public.profiles;
create policy "profiles: lire le sien" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create index if not exists profiles_stripe_customer on public.profiles (stripe_customer);

-- ============ v5 : trois offres (Gratuit, Plus, Max) ============
-- À relancer sans risque : on remplace la règle « free/pro » par « free/plus/max ».
alter table public.profiles drop constraint if exists profiles_plan_check;
update public.profiles set plan = 'plus' where plan = 'pro';
alter table public.profiles add constraint profiles_plan_check check (plan in ('free','plus','max'));

-- Accès explicites (Supabase ne les donne plus toujours automatiquement aux nouvelles tables).
-- La sécurité ligne par ligne (RLS) ci-dessus limite chaque élève à ses propres données.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.progress to authenticated;
grant select on public.profiles to authenticated;
grant all on public.progress, public.profiles to service_role;

-- ============ v6 : onglet Facturation ============
-- À relancer sans risque. Le webhook Stripe remplit ces colonnes ; l'élève ne peut que les lire.
alter table public.profiles add column if not exists stripe_sub    text;     -- abonnement Stripe en cours
alter table public.profiles add column if not exists plan_cancel   boolean not null default false; -- résilié, actif jusqu'à plan_until
alter table public.profiles add column if not exists plan_interval text;     -- month ou year
alter table public.profiles add column if not exists plan_amount   int;      -- prix en centimes
alter table public.profiles add column if not exists plan_currency text;     -- eur

-- ============ v6 : liens d'abonnement agenda (Google Agenda, Apple Calendrier) ============
-- Un jeton secret par élève, créé et changé uniquement par la fonction « calendar ».
alter table public.profiles add column if not exists ics_token text;
alter table public.profiles add column if not exists ics_tz    text;   -- fuseau horaire, ex. Europe/Paris
create unique index if not exists profiles_ics_token on public.profiles (ics_token);
