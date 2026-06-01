create table if not exists creator_context (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  creator_type text,
  primary_goal text,
  realistic_weekly_hours integer,
  best_work_time text,
  primary_platform text,
  life_constraints text,
  burnout_triggers text,
  success_definition text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

alter table creator_context enable row level security;

create policy "Users can select their own context"
on creator_context
for select
using (auth.uid() = user_id);

create policy "Users can insert their own context"
on creator_context
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own context"
on creator_context
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
