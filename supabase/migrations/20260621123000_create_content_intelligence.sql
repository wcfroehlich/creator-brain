create table if not exists public.content_intelligence (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_item_id uuid not null references public.content_items(id) on delete cascade,
  viewer_promise text,
  target_audience text,
  content_format text,
  readiness_status text,
  creator_confidence text,
  brain_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint content_intelligence_content_item_id_key unique (content_item_id),
  constraint content_intelligence_readiness_status_check check (
    readiness_status is null
    or readiness_status in (
      'needs_direction',
      'ready_to_draft',
      'ready_to_edit',
      'ready_to_publish'
    )
  ),
  constraint content_intelligence_creator_confidence_check check (
    creator_confidence is null
    or creator_confidence in ('low', 'medium', 'high')
  )
);

alter table public.content_intelligence enable row level security;

create policy "Users can select their own content intelligence"
  on public.content_intelligence
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own content intelligence"
  on public.content_intelligence
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own content intelligence"
  on public.content_intelligence
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
