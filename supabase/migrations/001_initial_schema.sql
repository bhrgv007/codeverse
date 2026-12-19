-- CodeVerse Initial PostgreSQL Schema (Supabase)
-- Includes UUID primary keys, foreign keys, indexes, timestamps, and Row Level Security.

create extension if not exists "pgcrypto";

-- Helper to auto-update updated_at timestamps
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  avatar_url text,
  role text not null default 'student' check (role in ('student', 'admin')),
  preferred_telugu_voice text default 'te-IN',
  playback_speed numeric(3,2) default 1.00 check (playback_speed in (0.75, 1.00, 1.25, 1.50)),
  daily_goal_xp integer not null default 100 check (daily_goal_xp between 20 and 1000),
  leaderboard_visibility text not null default 'public' check (leaderboard_visibility in ('public', 'friends', 'private')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 2. worlds
create table if not exists public.worlds (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_title text not null,
  description text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  category text not null default 'core' check (category in ('core', 'advanced')),
  order_index integer not null default 1,
  accent_color text not null default '#8b5cf6',
  estimated_hours integer not null default 10,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 3. courses
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  world_id uuid not null references public.worlds(id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  order_index integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 4. modules
create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  order_index integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 5. lessons
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  slug text not null unique,
  title text not null,
  level text not null default 'Beginner' check (level in ('Beginner', 'Intermediate', 'Advanced')),
  order_index integer not null default 1,
  duration_minutes integer not null default 10,
  xp_reward integer not null default 50,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 6. lesson_content (Markdown & structured Telugu-first payload)
create table if not exists public.lesson_content (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null unique references public.lessons(id) on delete cascade,
  objectives jsonb not null default '[]'::jsonb,
  telugu_explanation_md text not null,
  english_definition text not null,
  real_life_analogy jsonb not null default '{}'::jsonb,
  step_by_step jsonb not null default '[]'::jsonb,
  code_example jsonb not null default '{}'::jsonb,
  line_by_line jsonb not null default '[]'::jsonb,
  common_mistakes jsonb not null default '[]'::jsonb,
  memory_notes jsonb not null default '{}'::jsonb,
  quick_revision jsonb not null default '[]'::jsonb,
  interview_questions jsonb not null default '[]'::jsonb,
  practical_application jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 7. lesson_audio
create table if not exists public.lesson_audio (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  provider text not null default 'web-speech',
  voice_name text not null default 'te-IN',
  storage_path text,
  public_url text,
  duration_seconds integer,
  transcript_telugu text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 8. quizzes
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete set null,
  world_id uuid references public.worlds(id) on delete set null,
  title text not null,
  difficulty text not null default 'Easy' check (difficulty in ('Easy', 'Medium', 'Hard')),
  is_boss_battle boolean not null default false,
  time_limit_seconds integer,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 9. questions
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references public.quizzes(id) on delete set null,
  world_id uuid references public.worlds(id) on delete set null,
  topic text not null,
  question_type text not null check (question_type in ('mcq', 'true_false', 'fill_blank', 'output_prediction', 'find_bug', 'arrange_code', 'write_code', 'scenario')),
  difficulty text not null default 'Easy' check (difficulty in ('Easy', 'Medium', 'Hard')),
  prompt text not null,
  code_snippet text,
  correct_answer text not null,
  telugu_explanation text not null,
  english_explanation text not null,
  xp_reward integer not null default 20,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 10. question_options
create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  label text not null,
  order_index integer not null default 1,
  created_at timestamptz not null default timezone('utc', now())
);

-- 11. coding_challenges
create table if not exists public.coding_challenges (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete set null,
  world_id uuid references public.worlds(id) on delete set null,
  title text not null,
  instructions text not null,
  telugu_hint text,
  starter_code text not null,
  solution_code text not null,
  sample_input text default '',
  expected_output text not null,
  difficulty text not null default 'Easy' check (difficulty in ('Easy', 'Medium', 'Hard')),
  xp_reward integer not null default 40,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 12. challenge_submissions
create table if not exists public.challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.coding_challenges(id) on delete cascade,
  submitted_code text not null,
  stdout text,
  stderr text,
  passed boolean not null default false,
  execution_ms integer,
  created_at timestamptz not null default timezone('utc', now())
);

-- 13. user_enrollments
create table if not exists public.user_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default timezone('utc', now()),
  unique (user_id, course_id)
);

-- 14. user_progress
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null default 'in_progress' check (status in ('not_started', 'in_progress', 'completed')),
  audio_position_seconds integer not null default 0,
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, lesson_id)
);

-- 15. lesson_bookmarks
create table if not exists public.lesson_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, lesson_id)
);

-- 16. revision_notes
create table if not exists public.revision_notes (
  id uuid primary key default gen_random_uuid(),
  world_id uuid references public.worlds(id) on delete set null,
  lesson_id uuid references public.lessons(id) on delete set null,
  topic text not null,
  difficulty text not null default 'Beginner' check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  one_line_telugu text not null,
  english_definition text not null,
  key_points jsonb not null default '[]'::jsonb,
  syntax_example text,
  memory_trick text,
  interview_question text,
  important_snippet text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 17. flashcards
create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  world_id uuid references public.worlds(id) on delete set null,
  topic text not null,
  front text not null,
  back_telugu text not null,
  back_english text not null,
  code_hint text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 18. flashcard_reviews
create table if not exists public.flashcard_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  flashcard_id uuid not null references public.flashcards(id) on delete cascade,
  interval_days integer not null default 1,
  ease numeric(4,2) not null default 2.50,
  review_count integer not null default 1,
  next_review_at timestamptz not null default timezone('utc', now() + interval '1 day'),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, flashcard_id)
);

-- 19. user_xp
create table if not exists public.user_xp (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount integer not null check (amount <> 0),
  source text not null,
  source_id text,
  created_at timestamptz not null default timezone('utc', now())
);

-- 20. user_streaks
create table if not exists public.user_streaks (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_active_date date,
  updated_at timestamptz not null default timezone('utc', now())
);

-- 21. achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  icon text not null,
  xp_bonus integer not null default 50,
  category text not null default 'milestone',
  created_at timestamptz not null default timezone('utc', now())
);

-- 22. user_achievements
create table if not exists public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default timezone('utc', now()),
  unique (user_id, achievement_id)
);

-- 23. leaderboard_entries
create table if not exists public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  period_type text not null check (period_type in ('weekly', 'monthly')),
  period_key text not null,
  xp_total integer not null default 0,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, period_type, period_key)
);

-- 24. projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  world_id uuid references public.worlds(id) on delete set null,
  title text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  summary text not null,
  requirements jsonb not null default '[]'::jsonb,
  architecture jsonb not null default '[]'::jsonb,
  telugu_steps jsonb not null default '[]'::jsonb,
  starter_code text not null,
  challenges jsonb not null default '[]'::jsonb,
  testing_checklist jsonb not null default '[]'::jsonb,
  final_explanation_telugu text not null,
  xp_reward integer not null default 150,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 25. project_progress
create table if not exists public.project_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  status text not null default 'in_progress' check (status in ('not_started', 'in_progress', 'completed')),
  repo_url text,
  completed_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now()),
  unique (user_id, project_id)
);

-- 26. ai_conversations
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'New Telugu Tutor Session',
  mode text not null default 'tutor' check (mode in ('tutor', 'interview', 'debugger', 'quiz')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 27. ai_messages
create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  provider text default 'ollama',
  created_at timestamptz not null default timezone('utc', now())
);

-- Indexes for fast queries
create index if not exists idx_courses_world_id on public.courses(world_id);
create index if not exists idx_modules_course_id on public.modules(course_id);
create index if not exists idx_lessons_module_id on public.lessons(module_id);
create index if not exists idx_questions_world_id on public.questions(world_id);
create index if not exists idx_questions_difficulty on public.questions(difficulty);
create index if not exists idx_user_progress_user_id on public.user_progress(user_id);
create index if not exists idx_user_xp_user_id on public.user_xp(user_id);
create index if not exists idx_ai_messages_conv_id on public.ai_messages(conversation_id);
create index if not exists idx_leaderboard_period on public.leaderboard_entries(period_type, period_key, xp_total desc);

-- Triggers for updated_at
create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.handle_updated_at();
create trigger trg_worlds_updated_at before update on public.worlds for each row execute function public.handle_updated_at();
create trigger trg_courses_updated_at before update on public.courses for each row execute function public.handle_updated_at();
create trigger trg_lessons_updated_at before update on public.lessons for each row execute function public.handle_updated_at();
create trigger trg_user_progress_updated_at before update on public.user_progress for each row execute function public.handle_updated_at();

-- Enable Row Level Security (RLS) on all tables
alter table public.profiles enable row level security;
alter table public.worlds enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_content enable row level security;
alter table public.lesson_audio enable row level security;
alter table public.quizzes enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.coding_challenges enable row level security;
alter table public.challenge_submissions enable row level security;
alter table public.user_enrollments enable row level security;
alter table public.user_progress enable row level security;
alter table public.lesson_bookmarks enable row level security;
alter table public.revision_notes enable row level security;
alter table public.flashcards enable row level security;
alter table public.flashcard_reviews enable row level security;
alter table public.user_xp enable row level security;
alter table public.user_streaks enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.leaderboard_entries enable row level security;
alter table public.projects enable row level security;
alter table public.project_progress enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;

-- Helper function to check admin role
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Public/Authenticated read policies for curriculum content
create policy "Readable published worlds" on public.worlds for select using (is_published = true or public.is_admin());
create policy "Readable published courses" on public.courses for select using (is_published = true or public.is_admin());
create policy "Readable published modules" on public.modules for select using (is_published = true or public.is_admin());
create policy "Readable published lessons" on public.lessons for select using (is_published = true or public.is_admin());
create policy "Readable lesson content" on public.lesson_content for select using (true);
create policy "Readable lesson audio" on public.lesson_audio for select using (true);
create policy "Readable quizzes" on public.quizzes for select using (true);
create policy "Readable questions" on public.questions for select using (true);
create policy "Readable question options" on public.question_options for select using (true);
create policy "Readable coding challenges" on public.coding_challenges for select using (true);
create policy "Readable revision notes" on public.revision_notes for select using (true);
create policy "Readable flashcards" on public.flashcards for select using (true);
create policy "Readable achievements" on public.achievements for select using (true);
create policy "Readable projects" on public.projects for select using (true);

-- Admin write policies for curriculum management
create policy "Admin manage worlds" on public.worlds for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage modules" on public.modules for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage lessons" on public.lessons for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage lesson content" on public.lesson_content for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage questions" on public.questions for all using (public.is_admin()) with check (public.is_admin());

-- User ownership policies for private data
create policy "Users manage own profile" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users manage own enrollments" on public.user_enrollments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own progress" on public.user_progress for all using (auth.uid() = user_id or public.is_admin()) with check (auth.uid() = user_id);
create policy "Users manage own bookmarks" on public.lesson_bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own submissions" on public.challenge_submissions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own flashcard reviews" on public.flashcard_reviews for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users read own xp" on public.user_xp for select using (auth.uid() = user_id or public.is_admin());
create policy "Users insert own xp" on public.user_xp for insert with check (auth.uid() = user_id);
create policy "Users manage own streaks" on public.user_streaks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own achievements" on public.user_achievements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Public leaderboard read" on public.leaderboard_entries for select using (
  exists (
    select 1 from public.profiles p
    where p.id = leaderboard_entries.user_id and p.leaderboard_visibility = 'public'
  ) or auth.uid() = user_id
);
create policy "Users manage own project progress" on public.project_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own ai conversations" on public.ai_conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own ai messages" on public.ai_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
