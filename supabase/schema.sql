-- Husband's case academy: database schema for Supabase.
-- Run this once in the Supabase SQL editor (or `supabase db push`). It is safe to re-run.
--
-- Security model
--   * Every table has row level security (RLS) on. Nothing is readable unless a policy allows it.
--   * Case data (cases, events, payments, visits, documents, progress) is private to its owner.
--   * Uploaded files live in the private storage bucket `case-files`, under a folder named
--     after the owner's user id. Only the owner can read, write or delete them.
--   * Forum content is readable by signed-in members only. Moderators can hide content.
--   * Roles (member, reviewer, moderator, admin) can only be changed by an admin, through
--     set_user_role(). Users cannot edit their own role.

-- ---------------------------------------------------------------- helpers

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 3 and 40),
  role text not null default 'member' check (role in ('member', 'reviewer', 'moderator', 'admin')),
  reviewer_title text check (char_length(reviewer_title) <= 120),  -- e.g. "Advocate, Bombay High Court"
  reviewer_name text check (char_length(reviewer_name) <= 120),    -- real name shown on lesson badges; set by an admin
  banned boolean not null default false,
  created_at timestamptz not null default now()
);

-- Role check used by policies. SECURITY DEFINER so it can read profiles regardless of RLS.
create or replace function public.has_role(roles text[])
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = any (roles) and not p.banned);
$$;

create or replace function public.is_active_member()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and not p.banned);
$$;

-- New sign-ups get a profile with a random pseudonym. Real names are never required.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, 'member-' || substr(replace(new.id::text, '-', ''), 1, 8))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles add column if not exists reviewer_name text check (char_length(reviewer_name) <= 120);
alter table public.profiles enable row level security;

drop policy if exists "profiles readable by members" on public.profiles;
create policy "profiles readable by members" on public.profiles
  for select to authenticated using (true);

-- Reviewer names and titles appear on lesson badges, which anyone can see.
drop policy if exists "reviewer profiles public" on public.profiles;
create policy "reviewer profiles public" on public.profiles
  for select to anon using (role = 'reviewer');

drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Users may change only their display name. Role, ban and title are admin-only (see below).
revoke update on public.profiles from authenticated, anon;
grant update (display_name) on public.profiles to authenticated;

drop function if exists public.set_user_role(uuid, text, text);
create or replace function public.set_user_role(target uuid, new_role text, title text default null, real_name text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(array['admin']) then raise exception 'admins only'; end if;
  update public.profiles set role = new_role, reviewer_title = coalesce(title, reviewer_title),
    reviewer_name = coalesce(real_name, reviewer_name) where id = target;
end $$;

create or replace function public.set_user_banned(target uuid, is_banned boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(array['admin', 'moderator']) then raise exception 'moderators only'; end if;
  if exists (select 1 from public.profiles where id = target and role = 'admin') then raise exception 'cannot ban an admin'; end if;
  update public.profiles set banned = is_banned where id = target;
end $$;

-- ---------------------------------------------------------------- learning progress

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade default auth.uid(),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------- case tracker (private)

create table if not exists public.cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  title text not null check (char_length(title) <= 200),
  case_type text check (char_length(case_type) <= 60),
  my_role text check (char_length(my_role) <= 40),
  court text check (char_length(court) <= 200),
  case_number text check (char_length(case_number) <= 100),
  cnr text check (char_length(cnr) <= 40),
  stage text check (char_length(stage) <= 100),
  status text not null default 'active' check (status in ('active', 'closed')),
  next_date date,
  next_purpose text check (char_length(next_purpose) <= 200),
  notes text check (char_length(notes) <= 20000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.case_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  case_id uuid references public.cases (id) on delete cascade,
  kind text not null default 'event' check (kind in ('hearing', 'order', 'deadline', 'event', 'filing')),
  date date not null,
  title text not null check (char_length(title) <= 300),
  notes text check (char_length(notes) <= 20000),
  done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  case_id uuid references public.cases (id) on delete set null,
  date date not null,
  amount numeric(12, 2) not null check (amount >= 0),
  mode text check (char_length(mode) <= 40),
  reference text check (char_length(reference) <= 120),
  purpose text check (char_length(purpose) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  date date not null,
  status text not null check (status in ('happened', 'denied', 'late', 'cancelled', 'video call')),
  notes text check (char_length(notes) <= 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  case_id uuid references public.cases (id) on delete set null,
  name text not null check (char_length(name) <= 255),
  storage_path text not null unique,
  size_bytes bigint,
  mime text,
  doc_date date,
  notes text check (char_length(notes) <= 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['cases', 'case_events', 'payments', 'visits', 'documents'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "owner only" on public.%I', t);
    execute format('create policy "owner only" on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

-- A case_id must belong to the same user (stops linking rows to someone else's case).
create or replace function public.check_case_owner()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.case_id is not null and not exists (select 1 from public.cases c where c.id = new.case_id and c.user_id = new.user_id) then
    raise exception 'case not found';
  end if;
  new.updated_at := now();
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['case_events', 'payments', 'documents'] loop
    execute format('drop trigger if exists check_case_owner on public.%I', t);
    execute format('create trigger check_case_owner before insert or update on public.%I for each row execute function public.check_case_owner()', t);
  end loop;
end $$;

create index if not exists case_events_user_date on public.case_events (user_id, date);
create index if not exists payments_user_date on public.payments (user_id, date);
create index if not exists visits_user_date on public.visits (user_id, date);
create index if not exists documents_user on public.documents (user_id);

-- ---------------------------------------------------------------- file storage (private)

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('case-files', 'case-files', false, 26214400,
        array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'text/plain',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword',
              'audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/wav', 'audio/ogg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "case files: owner read" on storage.objects;
create policy "case files: owner read" on storage.objects for select to authenticated
  using (bucket_id = 'case-files' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "case files: owner insert" on storage.objects;
create policy "case files: owner insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'case-files' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "case files: owner update" on storage.objects;
create policy "case files: owner update" on storage.objects for update to authenticated
  using (bucket_id = 'case-files' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "case files: owner delete" on storage.objects;
create policy "case files: owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'case-files' and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------------------------------------------------------------- community forum

create table if not exists public.threads (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('start', 'maintenance', 'dv', 'criminal', 'divorce', 'custody', 'procedure', 'wellbeing', 'course')),
  author_id uuid references public.profiles (id) on delete set null default auth.uid(),  -- null = deleted member
  title text not null check (char_length(title) between 5 and 160),
  body text not null check (char_length(body) between 10 and 10000),
  locked boolean not null default false,
  hidden boolean not null default false,
  post_count int not null default 0,
  last_post_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  edited_at timestamptz
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads (id) on delete cascade,
  author_id uuid references public.profiles (id) on delete set null default auth.uid(),  -- null = deleted member
  body text not null check (char_length(body) between 2 and 10000),
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  edited_at timestamptz
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  thread_id uuid references public.threads (id) on delete cascade,
  post_id uuid references public.posts (id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 1000),
  resolved boolean not null default false,
  created_at timestamptz not null default now(),
  check (thread_id is not null or post_id is not null)
);

alter table public.threads enable row level security;
alter table public.posts enable row level security;
alter table public.reports enable row level security;

drop policy if exists "read visible threads" on public.threads;
create policy "read visible threads" on public.threads for select to authenticated
  using (not hidden or author_id = auth.uid() or public.has_role(array['moderator', 'admin']));
drop policy if exists "create threads" on public.threads;
create policy "create threads" on public.threads for insert to authenticated
  with check (author_id = auth.uid() and public.is_active_member() and not hidden and not locked);
drop policy if exists "edit own threads" on public.threads;
create policy "edit own threads" on public.threads for update to authenticated
  using (author_id = auth.uid() or public.has_role(array['moderator', 'admin']));
drop policy if exists "delete own threads" on public.threads;
create policy "delete own threads" on public.threads for delete to authenticated
  using (author_id = auth.uid() or public.has_role(array['moderator', 'admin']));

drop policy if exists "read visible posts" on public.posts;
create policy "read visible posts" on public.posts for select to authenticated
  using ((not hidden or author_id = auth.uid() or public.has_role(array['moderator', 'admin']))
         and exists (select 1 from public.threads t where t.id = thread_id));
drop policy if exists "create posts" on public.posts;
create policy "create posts" on public.posts for insert to authenticated
  with check (author_id = auth.uid() and public.is_active_member() and not hidden
              and exists (select 1 from public.threads t where t.id = thread_id and not t.locked and not t.hidden));
drop policy if exists "edit own posts" on public.posts;
create policy "edit own posts" on public.posts for update to authenticated
  using (author_id = auth.uid() or public.has_role(array['moderator', 'admin']));
drop policy if exists "delete own posts" on public.posts;
create policy "delete own posts" on public.posts for delete to authenticated
  using (author_id = auth.uid() or public.has_role(array['moderator', 'admin']));

drop policy if exists "file reports" on public.reports;
create policy "file reports" on public.reports for insert to authenticated
  with check (reporter_id = auth.uid() and public.is_active_member());
drop policy if exists "moderators read reports" on public.reports;
create policy "moderators read reports" on public.reports for select to authenticated
  using (public.has_role(array['moderator', 'admin']));
drop policy if exists "moderators resolve reports" on public.reports;
create policy "moderators resolve reports" on public.reports for update to authenticated
  using (public.has_role(array['moderator', 'admin']));

-- Authors may edit text but not moderation flags; counters are maintained by triggers.
revoke update on public.threads from authenticated;
grant update (title, body, edited_at) on public.threads to authenticated;
revoke update on public.posts from authenticated;
grant update (body, edited_at) on public.posts to authenticated;

create or replace function public.moderate(kind text, target uuid, set_hidden boolean default null, set_locked boolean default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(array['moderator', 'admin']) then raise exception 'moderators only'; end if;
  if kind = 'thread' then
    update public.threads set hidden = coalesce(set_hidden, hidden), locked = coalesce(set_locked, locked) where id = target;
  elsif kind = 'post' then
    update public.posts set hidden = coalesce(set_hidden, hidden) where id = target;
  else raise exception 'bad kind'; end if;
end $$;

create or replace function public.forum_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare recent int;
begin
  -- Simple flood control: at most 5 new threads or posts per user per 10 minutes.
  select (select count(*) from public.threads where author_id = new.author_id and created_at > now() - interval '10 minutes')
       + (select count(*) from public.posts where author_id = new.author_id and created_at > now() - interval '10 minutes')
    into recent;
  if recent >= 5 then raise exception 'You are posting too quickly. Please wait a few minutes.'; end if;
  return new;
end $$;

drop trigger if exists forum_guard on public.threads;
create trigger forum_guard before insert on public.threads for each row execute function public.forum_guard();
drop trigger if exists forum_guard on public.posts;
create trigger forum_guard before insert on public.posts for each row execute function public.forum_guard();

create or replace function public.bump_thread()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update public.threads set post_count = post_count + 1, last_post_at = now() where id = new.thread_id;
  elsif tg_op = 'DELETE' then
    update public.threads set post_count = greatest(post_count - 1, 0) where id = old.thread_id;
  end if;
  return null;
end $$;

drop trigger if exists bump_thread on public.posts;
create trigger bump_thread after insert or delete on public.posts for each row execute function public.bump_thread();

create index if not exists threads_cat_last on public.threads (category, last_post_at desc);
create index if not exists posts_thread_created on public.posts (thread_id, created_at);

-- ---------------------------------------------------------------- lesson feedback and reviews

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  lesson_key text not null check (char_length(lesson_key) <= 80),
  user_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('error', 'outdated', 'unclear', 'suggestion')),
  message text not null check (char_length(message) between 5 and 5000),
  suggested_text text check (char_length(suggested_text) <= 10000),
  source text check (char_length(source) <= 1000),
  status text not null default 'open' check (status in ('open', 'accepted', 'rejected', 'done')),
  reviewer_note text check (char_length(reviewer_note) <= 2000),
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
drop policy if exists "submit feedback" on public.feedback;
create policy "submit feedback" on public.feedback for insert to authenticated
  with check (user_id = auth.uid() and status = 'open' and reviewer_note is null and public.is_active_member());
drop policy if exists "read feedback" on public.feedback;
create policy "read feedback" on public.feedback for select to authenticated
  using (user_id = auth.uid() or public.has_role(array['reviewer', 'moderator', 'admin']));
drop policy if exists "triage feedback" on public.feedback;
create policy "triage feedback" on public.feedback for update to authenticated
  using (public.has_role(array['reviewer', 'moderator', 'admin']));
revoke update on public.feedback from authenticated;
grant update (status, reviewer_note) on public.feedback to authenticated;

create table if not exists public.lesson_reviews (
  id uuid primary key default gen_random_uuid(),
  lesson_key text not null check (char_length(lesson_key) <= 80),
  reviewer_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  verdict text not null default 'approved' check (verdict in ('approved', 'changes needed')),
  note text check (char_length(note) <= 2000),
  reviewed_at timestamptz not null default now()
);
alter table public.lesson_reviews enable row level security;
drop policy if exists "reviews are public" on public.lesson_reviews;
create policy "reviews are public" on public.lesson_reviews for select to anon, authenticated using (true);
drop policy if exists "reviewers add reviews" on public.lesson_reviews;
create policy "reviewers add reviews" on public.lesson_reviews for insert to authenticated
  with check (reviewer_id = auth.uid() and public.has_role(array['reviewer']));
drop policy if exists "reviewers remove own reviews" on public.lesson_reviews;
create policy "reviewers remove own reviews" on public.lesson_reviews for delete to authenticated
  using (reviewer_id = auth.uid() or public.has_role(array['admin']));
create index if not exists lesson_reviews_key on public.lesson_reviews (lesson_key, reviewed_at desc);

create table if not exists public.reviewer_applications (
  user_id uuid primary key references public.profiles (id) on delete cascade default auth.uid(),
  full_name text not null check (char_length(full_name) between 3 and 120),
  enrolment_no text not null check (char_length(enrolment_no) between 3 and 60),
  bar_council text not null check (char_length(bar_council) between 3 and 120),
  practice_years int check (practice_years between 0 and 70),
  message text check (char_length(message) <= 3000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);
alter table public.reviewer_applications enable row level security;
drop policy if exists "apply" on public.reviewer_applications;
create policy "apply" on public.reviewer_applications for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending');
drop policy if exists "see own or admin" on public.reviewer_applications;
create policy "see own or admin" on public.reviewer_applications for select to authenticated
  using (user_id = auth.uid() or public.has_role(array['admin']));
drop policy if exists "admin decides" on public.reviewer_applications;
create policy "admin decides" on public.reviewer_applications for update to authenticated
  using (public.has_role(array['admin']));

-- ---------------------------------------------------------------- account deletion

-- Deletes the caller's account and, by cascade, every row they own. The app deletes their
-- uploaded files from storage first, then calls this.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke execute on function public.delete_my_account() from anon;
revoke execute on function public.set_user_role(uuid, text, text, text) from anon;
revoke execute on function public.set_user_banned(uuid, boolean) from anon;
revoke execute on function public.moderate(text, uuid, boolean, boolean) from anon;
