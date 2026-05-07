create table if not exists social_channels (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  platform text not null,
  name text not null,
  handle text,
  url text not null unique,
  status text default 'active' check (status in ('active', 'paused', 'needs_config')),
  api_provider text,
  external_id text,
  config jsonb default '{}'::jsonb
);

create index if not exists social_channels_platform_idx on social_channels (platform);
create index if not exists social_channels_status_idx on social_channels (status);

insert into social_channels (platform, name, handle, url, status, api_provider)
values
  ('facebook', 'TalentXcel Facebook Page', 'talentxcel', 'https://www.facebook.com/talentxcel/', 'needs_config', 'meta_graph'),
  ('youtube', 'TalentXcel YouTube', '@TalentXcel', 'https://www.youtube.com/@TalentXcel', 'needs_config', 'youtube_data_api'),
  ('x', 'TalentXcel X', '@TalentxcelS', 'https://x.com/TalentxcelS', 'needs_config', 'x_api_v2'),
  ('linkedin', 'TalentXcel LinkedIn', null, 'https://www.linkedin.com/company/talentxcel', 'needs_config', 'linkedin_marketing_api'),
  ('whatsapp', 'TalentXcel WhatsApp Channel', null, 'https://whatsapp.com/channel/talentxcel', 'needs_config', 'whatsapp_cloud_api'),
  ('telegram', 'TalentXcel Telegram', null, 'https://t.me/talentxcel', 'needs_config', 'telegram_bot_api')
on conflict (url) do nothing;

create table if not exists social_posts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  source_type text,
  source_id text,
  platform text not null,
  channel_url text,
  content_type text not null,
  title text,
  body text not null,
  media_prompt text,
  link_url text,
  status text default 'draft' check (status in ('draft', 'needs_approval', 'approved', 'scheduled', 'publishing', 'published', 'failed', 'skipped')),
  scheduled_at timestamptz,
  published_at timestamptz,
  external_post_id text,
  error text,
  quality_score integer default 70,
  hook_score integer default 60,
  payload jsonb default '{}'::jsonb
);

create index if not exists social_posts_created_at_idx on social_posts (created_at desc);
create index if not exists social_posts_platform_idx on social_posts (platform);
create index if not exists social_posts_status_idx on social_posts (status);
create index if not exists social_posts_scheduled_idx on social_posts (scheduled_at) where status = 'scheduled';
create index if not exists social_posts_source_idx on social_posts (source_type, source_id);

create table if not exists social_publish_attempts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  social_post_id uuid references social_posts(id) on delete cascade,
  platform text not null,
  status text not null check (status in ('success', 'failed', 'skipped')),
  external_post_id text,
  response jsonb default '{}'::jsonb,
  error text
);

create index if not exists social_publish_attempts_post_idx on social_publish_attempts (social_post_id);
create index if not exists social_publish_attempts_created_at_idx on social_publish_attempts (created_at desc);

create table if not exists social_metrics (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  social_post_id uuid references social_posts(id) on delete cascade,
  platform text not null,
  impressions integer default 0,
  engagements integer default 0,
  clicks integer default 0,
  shares integer default 0,
  watch_time_seconds integer default 0,
  follower_delta integer default 0,
  conversions integer default 0,
  payload jsonb default '{}'::jsonb
);

create index if not exists social_metrics_post_idx on social_metrics (social_post_id);
create index if not exists social_metrics_platform_idx on social_metrics (platform);
create index if not exists social_metrics_created_at_idx on social_metrics (created_at desc);

create table if not exists social_optimization_reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  summary text not null,
  best_hooks jsonb default '[]'::jsonb,
  best_topics jsonb default '[]'::jsonb,
  best_times jsonb default '[]'::jsonb,
  recommendations jsonb default '[]'::jsonb,
  metrics jsonb default '{}'::jsonb
);

create index if not exists social_optimization_reports_created_at_idx on social_optimization_reports (created_at desc);

alter table social_channels enable row level security;
alter table social_posts enable row level security;
alter table social_publish_attempts enable row level security;
alter table social_metrics enable row level security;
alter table social_optimization_reports enable row level security;
