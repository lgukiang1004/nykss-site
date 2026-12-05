-- 뉴욕스본스도연구원 사이트 DB 스키마
-- Supabase 대시보드 > SQL Editor 에 이 파일 전체를 붙여넣고 Run 하세요.

create extension if not exists "pgcrypto";

-- ───────── 관리자 ─────────
create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- ───────── 교육과정과 수업 일정 ─────────
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  summary text,
  description text,
  hours text,
  audience text,
  fee text,
  sort int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists class_sessions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete set null,
  title text not null,
  start_date date,
  end_date date,
  schedule text,
  time_text text,
  location text,
  capacity int,
  fee text,
  status text default '모집 중',
  notes text,
  is_published boolean default true,
  created_at timestamptz default now()
);

-- ───────── 신청과 예약 ─────────
create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references class_sessions(id) on delete set null,
  session_label text,
  name text not null,
  phone text not null,
  email text,
  church text,
  message text,
  status text default '새 신청',
  created_at timestamptz default now()
);

create table if not exists consultations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  preferred_date date,
  preferred_time text,
  topic text,
  message text,
  status text default '새 예약',
  created_at timestamptz default now()
);

-- ───────── 게시판 (공지, 자유게시판, 체험 후기) ─────────
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  board text not null check (board in ('notice','free','review')),
  title text not null,
  body text,
  author_name text,
  image_url text,
  youtube_url text,
  is_pinned boolean default false,
  is_hidden boolean default false,
  created_at timestamptz default now()
);

-- ───────── 자료실 ─────────
create table if not exists video_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  sort int default 0
);

create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references video_categories(id) on delete set null,
  title text not null,
  youtube_url text not null,
  sort int default 0,
  is_featured boolean default false,
  created_at timestamptz default now()
);

create table if not exists columns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  body text,
  cover_url text,
  images text[] default '{}',
  author text,
  published_at date default current_date,
  is_published boolean default true,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(10,2),
  price_note text,
  description text,
  image_url text,
  sort int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- ───────── 사진·영상 갤러리 ─────────
create table if not exists albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date date,
  cover_url text,
  sort int default 0,
  is_published boolean default true,
  created_at timestamptz default now()
);

create table if not exists album_items (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references albums(id) on delete cascade,
  image_url text,
  youtube_url text,
  caption text,
  sort int default 0,
  created_at timestamptz default now()
);

-- ───────── 보안 규칙 (RLS) ─────────
alter table admins enable row level security;
alter table courses enable row level security;
alter table class_sessions enable row level security;
alter table enrollments enable row level security;
alter table consultations enable row level security;
alter table posts enable row level security;
alter table video_categories enable row level security;
alter table videos enable row level security;
alter table columns enable row level security;
alter table products enable row level security;
alter table albums enable row level security;
alter table album_items enable row level security;

-- 관리자는 모든 표를 읽고 쓸 수 있음
do $$
declare t text;
begin
  foreach t in array array['courses','class_sessions','enrollments','consultations','posts','video_categories','videos','columns','products','albums','album_items'] loop
    execute format('drop policy if exists admin_all on %I', t);
    execute format('create policy admin_all on %I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

drop policy if exists admins_self on admins;
create policy admins_self on admins for select using (user_id = auth.uid());

-- 방문자가 볼 수 있는 것
drop policy if exists public_read on courses;
create policy public_read on courses for select using (is_active);
drop policy if exists public_read on class_sessions;
create policy public_read on class_sessions for select using (is_published);
drop policy if exists public_read on posts;
create policy public_read on posts for select using (not is_hidden);
drop policy if exists public_read on video_categories;
create policy public_read on video_categories for select using (true);
drop policy if exists public_read on videos;
create policy public_read on videos for select using (true);
drop policy if exists public_read on columns;
create policy public_read on columns for select using (is_published);
drop policy if exists public_read on products;
create policy public_read on products for select using (is_active);
drop policy if exists public_read on albums;
create policy public_read on albums for select using (is_published);
drop policy if exists public_read on album_items;
create policy public_read on album_items for select using (true);

-- 방문자가 쓸 수 있는 것: 수강 신청, 상담 예약, 자유게시판 글, 체험 후기(관리자 승인 후 공개)
drop policy if exists public_insert on enrollments;
create policy public_insert on enrollments for insert with check (true);
drop policy if exists public_insert on consultations;
create policy public_insert on consultations for insert with check (true);
drop policy if exists public_insert on posts;
create policy public_insert on posts for insert with check (
  (board = 'free' and is_pinned = false and is_hidden = false)
  or (board = 'review' and is_pinned = false and is_hidden = true)
);

-- ───────── 사진 저장소 ─────────
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists media_public_read on storage.objects;
create policy media_public_read on storage.objects for select using (bucket_id = 'media');
drop policy if exists media_admin_write on storage.objects;
create policy media_admin_write on storage.objects for insert with check (bucket_id = 'media' and is_admin());
drop policy if exists media_admin_update on storage.objects;
create policy media_admin_update on storage.objects for update using (bucket_id = 'media' and is_admin());
drop policy if exists media_admin_delete on storage.objects;
create policy media_admin_delete on storage.objects for delete using (bucket_id = 'media' and is_admin());
