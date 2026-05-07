create table if not exists automation_jobs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  job_type text not null,
  status text default 'queued' check (status in ('queued', 'running', 'completed', 'failed', 'cancelled')),
  priority integer default 5,
  attempts integer default 0,
  run_after timestamptz default now(),
  payload jsonb default '{}'::jsonb,
  result jsonb default '{}'::jsonb,
  error text
);

create index if not exists automation_jobs_status_idx on automation_jobs (status, run_after);
create index if not exists automation_jobs_type_idx on automation_jobs (job_type);
create index if not exists automation_jobs_created_at_idx on automation_jobs (created_at desc);

create table if not exists trend_topics (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  source text not null,
  topic text not null,
  cluster text,
  signal_score integer default 0,
  status text default 'new' check (status in ('new', 'queued', 'used', 'ignored')),
  metadata jsonb default '{}'::jsonb
);

create index if not exists trend_topics_created_at_idx on trend_topics (created_at desc);
create index if not exists trend_topics_cluster_idx on trend_topics (cluster);
create index if not exists trend_topics_status_idx on trend_topics (status);
create unique index if not exists trend_topics_source_topic_idx on trend_topics (source, topic);

create table if not exists content_assets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  status text default 'draft' check (status in ('draft', 'approved', 'rejected', 'scheduled', 'published')),
  asset_type text not null,
  cluster text,
  title text,
  body text,
  target_channel text,
  source_topic_id uuid references trend_topics(id) on delete set null,
  payload jsonb default '{}'::jsonb
);

create index if not exists content_assets_created_at_idx on content_assets (created_at desc);
create index if not exists content_assets_status_idx on content_assets (status);
create index if not exists content_assets_type_idx on content_assets (asset_type);
create index if not exists content_assets_cluster_idx on content_assets (cluster);

create table if not exists seo_page_drafts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  status text default 'draft' check (status in ('draft', 'approved', 'rejected', 'published')),
  slug text unique not null,
  cluster text not null,
  keyword text not null,
  title text not null,
  description text,
  outline jsonb default '[]'::jsonb,
  faqs jsonb default '[]'::jsonb,
  internal_links jsonb default '[]'::jsonb,
  quality_score integer default 0,
  payload jsonb default '{}'::jsonb
);

create index if not exists seo_page_drafts_created_at_idx on seo_page_drafts (created_at desc);
create index if not exists seo_page_drafts_status_idx on seo_page_drafts (status);
create index if not exists seo_page_drafts_cluster_idx on seo_page_drafts (cluster);
create index if not exists seo_page_drafts_quality_idx on seo_page_drafts (quality_score desc);

create table if not exists tool_share_assets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  tool_result_id uuid references tool_results(id) on delete cascade,
  status text default 'draft' check (status in ('draft', 'approved', 'published')),
  linkedin_copy text,
  whatsapp_copy text,
  tweet_thread jsonb default '[]'::jsonb,
  image_prompt text,
  payload jsonb default '{}'::jsonb
);

create index if not exists tool_share_assets_created_at_idx on tool_share_assets (created_at desc);
create index if not exists tool_share_assets_result_idx on tool_share_assets (tool_result_id);

create table if not exists growth_reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  report_date date default current_date,
  status text default 'generated',
  summary text,
  recommendations jsonb default '[]'::jsonb,
  metrics jsonb default '{}'::jsonb
);

create index if not exists growth_reports_date_idx on growth_reports (report_date desc);

alter table automation_jobs enable row level security;
alter table trend_topics enable row level security;
alter table content_assets enable row level security;
alter table seo_page_drafts enable row level security;
alter table tool_share_assets enable row level security;
alter table growth_reports enable row level security;
