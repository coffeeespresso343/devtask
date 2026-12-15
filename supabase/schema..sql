-- Tables
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null,
  role text not null default 'Developer'
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 60),
  description text not null default '',
  status text not null default 'active' check (status in ('active', 'on-hold', 'completed')),
  due_date date,
  created_at timestamptz not null default now()
);

create table public.project_members (
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (project_id, user_id)
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 120),
  description text not null default '',
  status text not null default 'todo' check (status in ('todo', 'in-progress', 'done')),
  priority text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  category text not null default 'General',
  assignee_ids uuid[] not null default '{}',
  due_date date,
  estimate_hours numeric,
  attachments jsonb not null default '[]',
  comments jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create index tasks_project_idx on public.tasks(project_id);

-- Helpers (security definer avoids recursive policy checks)
create function public.is_member(pid uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from project_members where project_id = pid and user_id = auth.uid())
$$;

create function public.is_owner(pid uuid) returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from projects where id = pid and owner_id = auth.uid())
$$;

-- Auto-create a profile on sign-up
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, name)
  values (
    new.id,
    lower(new.email),
    coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(new.email, '@', 1))
  );
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

-- The owner is always a member of their own project
create function public.handle_new_project() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into project_members (project_id, user_id) values (new.id, new.owner_id);
  return new;
end $$;

create trigger on_project_created
after insert on public.projects for each row execute function public.handle_new_project();

-- Row-level security
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.tasks enable row level security;

create policy "profiles readable by signed-in users" on public.profiles
  for select to authenticated using (true);
create policy "update own profile" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "view own or member projects" on public.projects
  for select to authenticated using (owner_id = auth.uid() or public.is_member(id));
create policy "create own projects" on public.projects
  for insert to authenticated with check (owner_id = auth.uid());
create policy "owner updates project" on public.projects
  for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owner deletes project" on public.projects
  for delete to authenticated using (owner_id = auth.uid());

create policy "members see members" on public.project_members
  for select to authenticated using (public.is_member(project_id));
create policy "owner adds members" on public.project_members
  for insert to authenticated with check (public.is_owner(project_id));
create policy "owner removes members or leave" on public.project_members
  for delete to authenticated using (public.is_owner(project_id) or user_id = auth.uid());

create policy "members manage tasks" on public.tasks
  for all to authenticated
  using (public.is_member(project_id)) with check (public.is_member(project_id));

grant usage on schema public to authenticated;

grant select, insert, update, delete
  on all tables in schema public to authenticated;

grant usage, select
  on all sequences in schema public to authenticated;

grant execute
  on function public.is_member(uuid), public.is_owner(uuid)
  to authenticated;

-- Make future tables work the same way
alter default privileges in schema public
  grant select, insert, update, delete on tables to authenticated;