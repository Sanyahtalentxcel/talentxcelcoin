# TalentXcel Ecosystem Growth Engine

Startup-grade Next.js growth hub for `talentxcelcoin.com`.

## Run locally

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env.local` and fill analytics, WhatsApp, and Supabase values.

`/admin` is protected with HTTP Basic Auth. Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` before launch.

## Supabase setup

Run these migrations in your Supabase SQL editor, in order:

1. `supabase/migrations/001_growth_os.sql`
2. `supabase/migrations/002_autonomous_growth_engine.sql`
3. `supabase/migrations/003_social_distribution_engine.sql`

The first migration creates:

- `leads`
- `newsletter_subscribers`
- `growth_events`
- `content_queue`
- `outreach_sequences`
- `seo_pages`
- `tool_results`

It also adds indexes for lead scoring, pipeline stages, event analytics, content queue status, tool results, and SEO clusters.

The second migration adds the autonomous growth tables:

- `automation_jobs`
- `trend_topics`
- `content_assets`
- `seo_page_drafts`
- `tool_share_assets`
- `growth_reports`

The system can run in compatibility mode with migration `001`, but migration `002` unlocks the full automation dashboard and queue visibility.

The third migration adds the autonomous social distribution tables:

- `social_channels`
- `social_posts`
- `social_publish_attempts`
- `social_metrics`
- `social_optimization_reports`

Social publishing remains disabled in the admin dashboard until migration `003` is applied.

Reference SQL summary:

```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text,
  email text,
  phone text,
  organization text,
  segment text,
  source text,
  intent text,
  message text,
  lead_score integer default 0,
  pipeline_stage text default 'new',
  metadata jsonb default '{}'::jsonb
);

create index leads_created_at_idx on leads (created_at desc);
create index leads_source_idx on leads (source);
create index leads_intent_idx on leads (intent);

create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  email text unique,
  source text
);

create index newsletter_created_at_idx on newsletter_subscribers (created_at desc);

create table content_queue (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  status text default 'draft',
  content_type text,
  topic text,
  target_channel text,
  payload jsonb default '{}'::jsonb
);

create table growth_events (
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

create table tool_results (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  tool_slug text not null,
  tool_name text not null,
  input text not null,
  output text not null,
  metadata jsonb default '{}'::jsonb
);

create table outreach_sequences (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  segment text,
  channel text,
  stage text,
  template text,
  is_active boolean default true
);

create table seo_pages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  slug text unique,
  cluster text,
  keyword text,
  title text,
  description text,
  payload jsonb default '{}'::jsonb
);
```

## Scale notes

- `/seo/[cluster]/[slug]` uses ISR and structured keyword datasets.
- `/sitemaps/[id]` is a chunked XML sitemap route for large URL sets.
- `/api/content/repurpose` converts one input into blog, LinkedIn, thread, caption, short script, WhatsApp, and email formats.
- `/tools/*` pages are viral lead magnets connected to Supabase lead capture.
- `/api/automation/trigger` runs controlled automation pipelines for trends, content, SEO drafts, tool-share assets, and growth reports.
- `/api/automation/worker` processes Supabase-backed queued automation jobs.
- `automation/` contains the n8n workflow and Redis/n8n Docker Compose foundation.
- `/api/social/repurpose` creates multi-platform social drafts from a blog, tool result, trend, or founder update.
- `/api/social/publish` publishes approved/scheduled posts through official platform APIs only.
- `/api/social/optimize` creates nightly social performance recommendations.

## Deploy

Push to GitHub, import in Vercel, add environment variables, and deploy. The app includes sitemap, robots, OpenGraph, schema, lead APIs, campaign pages, and a markdown blog pipeline.
