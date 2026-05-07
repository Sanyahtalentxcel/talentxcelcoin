create extension if not exists pgcrypto;

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null,
  email text,
  phone text not null,
  organization text,
  segment text,
  source text,
  intent text,
  message text,
  lead_score integer default 0,
  pipeline_stage text default 'new',
  metadata jsonb default '{}'::jsonb
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_source_idx on leads (source);
create index if not exists leads_intent_idx on leads (intent);
create index if not exists leads_pipeline_stage_idx on leads (pipeline_stage);
create index if not exists leads_lead_score_idx on leads (lead_score desc);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  email text unique not null,
  source text
);

create index if not exists newsletter_created_at_idx on newsletter_subscribers (created_at desc);

create table if not exists growth_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  event text not null,
  source text,
  subject_type text,
  subject_id text,
  lead_id uuid references leads(id) on delete set null,
  session_id text,
  metadata jsonb default '{}'::jsonb
);

create index if not exists growth_events_created_at_idx on growth_events (created_at desc);
create index if not exists growth_events_event_idx on growth_events (event);
create index if not exists growth_events_source_idx on growth_events (source);
create index if not exists growth_events_subject_idx on growth_events (subject_type, subject_id);
create index if not exists growth_events_session_idx on growth_events (session_id);

create table if not exists content_queue (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  status text default 'draft' check (status in ('draft', 'approved', 'rejected', 'scheduled', 'published')),
  content_type text,
  topic text not null,
  target_channel text,
  payload jsonb default '{}'::jsonb,
  approved_at timestamptz,
  published_at timestamptz
);

create index if not exists content_queue_created_at_idx on content_queue (created_at desc);
create index if not exists content_queue_status_idx on content_queue (status);
create index if not exists content_queue_target_channel_idx on content_queue (target_channel);

create table if not exists outreach_sequences (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  segment text,
  channel text,
  stage text,
  template text,
  is_active boolean default true
);

create index if not exists outreach_sequences_segment_idx on outreach_sequences (segment);

create table if not exists seo_pages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  slug text unique not null,
  cluster text,
  keyword text,
  title text,
  description text,
  status text default 'draft',
  payload jsonb default '{}'::jsonb
);

create index if not exists seo_pages_cluster_idx on seo_pages (cluster);
create index if not exists seo_pages_status_idx on seo_pages (status);

create table if not exists tool_results (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  tool_slug text not null,
  tool_name text not null,
  input text not null,
  output text not null,
  metadata jsonb default '{}'::jsonb
);

create index if not exists tool_results_created_at_idx on tool_results (created_at desc);
create index if not exists tool_results_tool_slug_idx on tool_results (tool_slug);

alter table leads enable row level security;
alter table newsletter_subscribers enable row level security;
alter table growth_events enable row level security;
alter table content_queue enable row level security;
alter table outreach_sequences enable row level security;
alter table seo_pages enable row level security;
alter table tool_results enable row level security;
