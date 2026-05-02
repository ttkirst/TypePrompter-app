-- TypePrompter database schema
-- Run this in the Supabase SQL editor to initialize the database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────
-- profiles
-- ─────────────────────────────────────────────
create table public.profiles (
  id           uuid references auth.users on delete cascade primary key,
  email        text not null,
  display_name text,
  avatar_url   text,
  -- subscription
  stripe_customer_id    text unique,
  subscription_status   text default 'free' check (subscription_status in ('free', 'pro', 'cancelled')),
  subscription_period_end timestamptz,
  created_at   timestamptz default now() not null,
  updated_at   timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────
-- typing_sessions
-- ─────────────────────────────────────────────
create table public.typing_sessions (
  id            uuid default uuid_generate_v4() primary key,
  user_id       uuid references public.profiles on delete cascade not null,
  prompt_text   text not null,
  typed_text    text not null default '',
  wpm           numeric(6,2),
  accuracy      numeric(5,2),  -- percentage 0-100
  duration_ms   integer,       -- time taken in milliseconds
  completed     boolean default false,
  ai_feedback   text,          -- stored AI feedback for the session
  created_at    timestamptz default now() not null
);

alter table public.typing_sessions enable row level security;

create policy "Users can view their own sessions"
  on public.typing_sessions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own sessions"
  on public.typing_sessions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own sessions"
  on public.typing_sessions for update
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- user_stats (aggregated, updated via function)
-- ─────────────────────────────────────────────
create table public.user_stats (
  user_id          uuid references public.profiles on delete cascade primary key,
  sessions_count   integer default 0,
  total_words      integer default 0,
  best_wpm         numeric(6,2) default 0,
  avg_wpm          numeric(6,2) default 0,
  avg_accuracy     numeric(5,2) default 0,
  updated_at       timestamptz default now() not null
);

alter table public.user_stats enable row level security;

create policy "Users can view their own stats"
  on public.user_stats for select
  using (auth.uid() = user_id);

-- Auto-create stats row when profile is created
create or replace function public.handle_new_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.user_stats (user_id) values (new.id);
  return new;
end;
$$;

create trigger on_profile_created
  after insert on public.profiles
  for each row execute procedure public.handle_new_profile();

-- Recalculate stats when a session is completed
create or replace function public.update_user_stats()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if new.completed = true then
    insert into public.user_stats (user_id, sessions_count, total_words, best_wpm, avg_wpm, avg_accuracy, updated_at)
    select
      new.user_id,
      count(*),
      coalesce(sum(wpm * duration_ms / 60000), 0)::integer,
      max(wpm),
      avg(wpm),
      avg(accuracy),
      now()
    from public.typing_sessions
    where user_id = new.user_id and completed = true
    on conflict (user_id) do update set
      sessions_count = excluded.sessions_count,
      total_words    = excluded.total_words,
      best_wpm       = excluded.best_wpm,
      avg_wpm        = excluded.avg_wpm,
      avg_accuracy   = excluded.avg_accuracy,
      updated_at     = excluded.updated_at;
  end if;
  return new;
end;
$$;

create trigger on_session_completed
  after insert or update on public.typing_sessions
  for each row execute procedure public.update_user_stats();

-- ─────────────────────────────────────────────
-- Indexes
-- ─────────────────────────────────────────────
create index typing_sessions_user_id_idx on public.typing_sessions (user_id);
create index typing_sessions_created_at_idx on public.typing_sessions (created_at desc);
