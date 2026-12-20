-- Portfolio database schema (PostgreSQL / Supabase)
-- Run this file once in each Supabase project (portfolio-dev AND portfolio-prod):
--   Dashboard > SQL Editor > New query > paste > Run
-- It is safe to run again: every statement is idempotent.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.experiences (
  id            integer primary key,
  type          text not null check (type in ('work', 'education')),
  role          text not null,
  organization  text not null,
  location      text,
  period        text not null,
  missions      text[] not null default '{}',
  technologies  text[] not null default '{}',
  position      integer not null default 0
);

create table if not exists public.projects (
  id            integer primary key,
  emoji         text not null,
  title         text not null,
  year          integer not null,
  team          text,
  description   text not null,
  challenge     text not null,
  solution      text not null,
  technologies  text[] not null default '{}',
  skills        text[] not null default '{}',
  position      integer not null default 0
);

create table if not exists public.skill_groups (
  id        integer primary key,
  emoji     text not null,
  title     text not null,
  skills    text[] not null default '{}',
  position  integer not null default 0
);

create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 100),
  email       text not null check (char_length(email) <= 254 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  message     text not null check (char_length(message) between 1 and 2000),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security (RLS)
-- The publishable key is public by design. RLS is what limits what it can do:
--   * portfolio content: anyone can READ it, nobody can write it from the API
--   * contact messages:  anyone can INSERT one (validated), nobody can READ them
-- You read the messages in the Supabase dashboard (Table Editor).
-- ---------------------------------------------------------------------------

alter table public.experiences      enable row level security;
alter table public.projects         enable row level security;
alter table public.skill_groups     enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences" on public.experiences
  for select to anon, authenticated using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects
  for select to anon, authenticated using (true);

drop policy if exists "Public read skill_groups" on public.skill_groups;
create policy "Public read skill_groups" on public.skill_groups
  for select to anon, authenticated using (true);

drop policy if exists "Public insert contact_messages" on public.contact_messages;
create policy "Public insert contact_messages" on public.contact_messages
  for insert to anon, authenticated
  with check (
    char_length(name) between 1 and 100
    and char_length(message) between 1 and 2000
  );

-- Explicit grants (some Supabase projects no longer expose new tables by default)
grant usage on schema public to anon, authenticated;
grant select on public.experiences, public.projects, public.skill_groups to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
