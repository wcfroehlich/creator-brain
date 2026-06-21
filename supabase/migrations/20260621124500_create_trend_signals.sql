create table if not exists public.trend_signals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  summary text,
  source_url text,
  source_type text not null default 'manual',
  platform text,
  topic text,
  detected_at timestamptz not null default now(),
  status text not null default 'new',
  trend_strength integer,
  audience_fit integer,
  brand_fit integer,
  platform_fit integer,
  urgency integer,
  effort integer,
  opportunity_score integer,
  recommended_action text,
  rationale text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint trend_signals_status_check check (
    status in ('new', 'watching', 'act_today', 'skip', 'used', 'archived')
  ),
  constraint trend_signals_source_type_check check (
    source_type in ('manual', 'rss', 'reddit', 'youtube', 'google_trends', 'other')
  ),
  constraint trend_signals_trend_strength_check check (
    trend_strength is null or (trend_strength >= 0 and trend_strength <= 100)
  ),
  constraint trend_signals_audience_fit_check check (
    audience_fit is null or (audience_fit >= 0 and audience_fit <= 100)
  ),
  constraint trend_signals_brand_fit_check check (
    brand_fit is null or (brand_fit >= 0 and brand_fit <= 100)
  ),
  constraint trend_signals_platform_fit_check check (
    platform_fit is null or (platform_fit >= 0 and platform_fit <= 100)
  ),
  constraint trend_signals_urgency_check check (
    urgency is null or (urgency >= 0 and urgency <= 100)
  ),
  constraint trend_signals_effort_check check (
    effort is null or (effort >= 0 and effort <= 100)
  ),
  constraint trend_signals_opportunity_score_check check (
    opportunity_score is null or (opportunity_score >= 0 and opportunity_score <= 100)
  )
);

alter table public.trend_signals enable row level security;

create policy "Users can select their own trend signals"
  on public.trend_signals
  for select
  using (auth.uid() = user_id);

create policy "Users can insert their own trend signals"
  on public.trend_signals
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own trend signals"
  on public.trend_signals
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own trend signals"
  on public.trend_signals
  for delete
  using (auth.uid() = user_id);
