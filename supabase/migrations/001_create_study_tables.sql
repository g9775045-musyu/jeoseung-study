-- ============================================================================
-- 001_create_study_tables.sql
-- 저승스터디(개인 자기 학습 앱) Supabase PostgreSQL 초기 스키마
-- - 보안 원칙: 모든 public 테이블에 RLS(행 수준 보안) 적용
-- - 민감 개인정보/메모는 클라이언트에서 AES-GCM 암호화 후 저장
-- ============================================================================

-- 1. 개인 학습 프로필 및 통계 테이블
create table if not exists public.user_study_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  encrypted_profile text,                  -- AES-GCM 암호화된 개인정보/메모
  course_code text not null default 'en' check (course_code in ('en', 'jp', 'es', 'cn')),
  streak_days integer not null default 0 check (streak_days >= 0),
  total_xp integer not null default 0 check (total_xp >= 0),
  hearts integer not null default 5 check (hearts between 0 and 5),
  dark_mode boolean not null default false,
  large_font boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 2. 내가 직접 입력한 대화문 · 독해문 학습 자료 테이블
create table if not exists public.custom_study_decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  mode text not null check (mode in ('dialogue', 'reading')),
  lang_code text not null check (lang_code in ('en', 'jp', 'es', 'cn')),
  speech_lang text not null,
  items jsonb not null default '[]'::jsonb, -- [{ text, meaning }] 배열
  encrypted_memo text,                      -- AES-GCM 암호화된 개인 학습 메모
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. 실수 명부(오답 노트) 테이블
create table if not exists public.mistake_notebook (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  course_code text not null check (course_code in ('en', 'jp', 'es', 'cn')),
  question_payload jsonb not null,          -- 오답 문제 전체 JSON
  wrong_count integer not null default 1 check (wrong_count >= 1),
  mastered boolean not null default false,  -- 복습 완료 시 true
  updated_at timestamptz not null default now(),
  unique (user_id, question_id)
);

-- 4. 단원 · 레슨 진행 기록 테이블
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_code text not null check (course_code in ('en', 'jp', 'es', 'cn')),
  unit_id text not null,
  node_id text not null,
  completed_count integer not null default 0 check (completed_count >= 0),
  last_accuracy integer check (last_accuracy between 0 and 100),
  completed_at timestamptz not null default now(),
  unique (user_id, course_code, node_id)
);

-- 조회 성능을 위한 인덱스
create index if not exists idx_custom_decks_user_created
  on public.custom_study_decks (user_id, created_at desc);

create index if not exists idx_mistakes_user_mastered
  on public.mistake_notebook (user_id, mastered, updated_at desc);

create index if not exists idx_progress_user_course
  on public.lesson_progress (user_id, course_code);

-- ============================================================================
-- RLS(Row Level Security) 활성화 및 소유자 본인 전용 정책 설정
-- ============================================================================
alter table public.user_study_profiles enable row level security;
alter table public.custom_study_decks enable row level security;
alter table public.mistake_notebook enable row level security;
alter table public.lesson_progress enable row level security;

-- user_study_profiles 정책
create policy "profiles_select_own" on public.user_study_profiles
  for select to authenticated
  using ( (select auth.uid()) = user_id );

create policy "profiles_insert_own" on public.user_study_profiles
  for insert to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "profiles_update_own" on public.user_study_profiles
  for update to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

-- custom_study_decks 정책
create policy "decks_select_own" on public.custom_study_decks
  for select to authenticated
  using ( (select auth.uid()) = user_id );

create policy "decks_insert_own" on public.custom_study_decks
  for insert to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "decks_update_own" on public.custom_study_decks
  for update to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "decks_delete_own" on public.custom_study_decks
  for delete to authenticated
  using ( (select auth.uid()) = user_id );

-- mistake_notebook 정책
create policy "mistakes_select_own" on public.mistake_notebook
  for select to authenticated
  using ( (select auth.uid()) = user_id );

create policy "mistakes_insert_own" on public.mistake_notebook
  for insert to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "mistakes_update_own" on public.mistake_notebook
  for update to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "mistakes_delete_own" on public.mistake_notebook
  for delete to authenticated
  using ( (select auth.uid()) = user_id );

-- lesson_progress 정책
create policy "progress_select_own" on public.lesson_progress
  for select to authenticated
  using ( (select auth.uid()) = user_id );

create policy "progress_insert_own" on public.lesson_progress
  for insert to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "progress_update_own" on public.lesson_progress
  for update to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );
