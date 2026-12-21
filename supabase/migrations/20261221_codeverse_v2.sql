-- CodeVerse v2 Architecture Migration (Section 17.3)
-- Language-neutral concepts, native lessons with review states, interactive blocks,
-- attempt/mastery tracking, cohorts, line reports, and Build the City state.

create table if not exists public.concepts (
  id text primary key,
  world text not null,
  sort_order integer not null default 0,
  prereqs text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.concept_lessons (
  id text primary key,
  concept_id text not null references public.concepts(id) on delete cascade,
  lang text not null check (lang in ('en','te','hi','ta','kn','ml')),
  version integer not null default 1,
  reviewed_by text,
  reviewed_at timestamptz,
  status text not null default 'draft' check (status in ('draft','tech_ok','native_ok','audio_ok','live')),
  body jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_blocks (
  id text primary key,
  lesson_id text not null references public.concept_lessons(id) on delete cascade,
  type text not null,
  props jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0
);

create table if not exists public.block_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  block_id text not null,
  concept_id text not null,
  result text not null check (result in ('correct','incorrect','skipped')),
  hints_used integer not null default 0,
  duration_ms integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.concept_mastery (
  user_id uuid not null references auth.users(id) on delete cascade,
  concept_id text not null,
  score integer not null default 0 check (score between 0 and 100),
  last_seen timestamptz not null default now(),
  next_due timestamptz not null default (now() + interval '1 day'),
  primary key (user_id, concept_id)
);

create table if not exists public.city_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{"unlocked":[]}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  join_code text unique not null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.cohort_members (
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (cohort_id, user_id)
);

create table if not exists public.line_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  lesson_id text not null,
  line_ref text not null default '',
  lang text not null default 'en',
  note text not null,
  status text not null default 'open' check (status in ('open','triaged','fixed','dismissed')),
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security on every table
alter table public.concepts enable row level security;
alter table public.concept_lessons enable row level security;
alter table public.lesson_blocks enable row level security;
alter table public.block_attempts enable row level security;
alter table public.concept_mastery enable row level security;
alter table public.city_state enable row level security;
alter table public.cohorts enable row level security;
alter table public.cohort_members enable row level security;
alter table public.line_reports enable row level security;

-- Public read policies for live curriculum
create policy "concepts_public_read" on public.concepts for select using (true);
create policy "concept_lessons_live_read" on public.concept_lessons for select using (status = 'live');
create policy "lesson_blocks_public_read" on public.lesson_blocks for select using (true);

-- Strict per-user ownership policies
create policy "attempts_owner_select" on public.block_attempts for select using (auth.uid() = user_id);
create policy "attempts_owner_insert" on public.block_attempts for insert with check (auth.uid() = user_id);

create policy "mastery_owner_all" on public.concept_mastery for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "city_state_owner_all" on public.city_state for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cohort_members_owner" on public.cohort_members for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "reports_insert_any_auth" on public.line_reports for insert with check (auth.uid() = user_id or user_id is null);
create policy "reports_owner_select" on public.line_reports for select using (auth.uid() = user_id);

create index if not exists idx_block_attempts_user on public.block_attempts(user_id, created_at desc);
create index if not exists idx_concept_mastery_due on public.concept_mastery(user_id, next_due);
create index if not exists idx_line_reports_status on public.line_reports(status, created_at desc);
