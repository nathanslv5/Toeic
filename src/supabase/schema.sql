-- =====================================================================
-- TOEIC 785+ : comptes et progression (Supabase)
-- À coller UNE fois dans Supabase > SQL Editor > New query > Run.
-- Ne contient aucun secret.
-- =====================================================================

-- Profils (nom, prénom, e-mail), créés automatiquement à l'inscription
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name  text not null default '',
  email      text,
  created_at timestamptz not null default now()
);

-- Progression complète de chaque utilisateur + résumé pour le suivi
create table if not exists public.progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null,
  summary    jsonb,
  updated_at timestamptz not null default now()
);

-- Comptes administrateurs (rempli à la main, voir la fin du fichier)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.admins   enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Profils : chacun lit et modifie le sien ; l'admin lit tout
drop policy if exists "profil lu"    on public.profiles;
drop policy if exists "profil modif" on public.profiles;
create policy "profil lu"    on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profil modif" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- Progression : chacun écrit la sienne ; l'admin lit tout
drop policy if exists "progression lue"   on public.progress;
drop policy if exists "progression ajout" on public.progress;
drop policy if exists "progression modif" on public.progress;
create policy "progression lue"   on public.progress for select using (user_id = auth.uid() or public.is_admin());
create policy "progression ajout" on public.progress for insert with check (user_id = auth.uid());
create policy "progression modif" on public.progress for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Admins : personne ne peut s'ajouter depuis l'app (aucune règle d'écriture)
drop policy if exists "admin lu" on public.admins;
create policy "admin lu" on public.admins for select using (user_id = auth.uid());

-- Droits d'accès de l'app (les règles ci-dessus filtrent ensuite ligne par ligne)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select on public.admins to authenticated;

-- Création automatique du profil à l'inscription
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, first_name, last_name, email)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'first_name', ''),
          coalesce(new.raw_user_meta_data->>'last_name', ''),
          new.email)
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Suppression de son propre compte (bouton dans les Réglages de l'app)
create or replace function public.delete_me() returns void
language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;
grant execute on function public.is_admin() to authenticated;

-- =====================================================================
-- À FAIRE APRÈS avoir créé TON compte dans l'app (remplace l'adresse) :
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'ton.adresse@exemple.fr';
-- =====================================================================
