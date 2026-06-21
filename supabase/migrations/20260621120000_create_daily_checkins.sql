create table if not exists daily_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  capacity text not null,
  notes text,
  created_at timestamptz not null default now(),
  constraint daily_checkins_capacity_check
    check (capacity in ('clear', 'limited', 'overloaded'))
);

alter table daily_checkins enable row level security;

create policy "Users can select their own daily checkins"
on daily_checkins
for select
using (auth.uid() = user_id);

create policy "Users can insert their own daily checkins"
on daily_checkins
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own daily checkins"
on daily_checkins
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
