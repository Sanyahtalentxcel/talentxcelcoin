# TalentXcel Autonomous Growth Engine

This is the controlled automation layer for the TalentXcel ecosystem. It is intentionally draft-first: agents create topics, content packs, SEO drafts, share assets, and reports for review before public distribution.

## What Runs Now

- Trend scan: saves high-intent launch topics into Supabase.
- Content cycle: creates one SEO article draft plus LinkedIn, X, WhatsApp, and reel-script assets.
- SEO daily: creates structured SEO page drafts with FAQs and internal links.
- Tool distribution: turns saved viral-tool results into shareable LinkedIn, WhatsApp, X, and image-prompt assets.
- Nightly analytics: summarizes leads, events, tool usage, content assets, SEO drafts, and recommends next actions.
- Queue worker: processes Supabase-backed queued jobs when Redis/BullMQ is not deployed yet.
- Social distribution: generates multi-platform drafts, schedules approved posts, publishes through official platform APIs, and creates nightly optimization reports.

## Required Environment

Set these on Vercel and in the n8n host:

```bash
NEXT_PUBLIC_SITE_URL=https://talentxcelcoin.com
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
ADMIN_USERNAME=YOUR_ADMIN_USERNAME
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD
CRON_SECRET=long-random-secret
REDIS_URL=redis://default:password@host:6379
OPENAI_API_KEY=optional-for-next-ai-upgrade
FACEBOOK_PAGE_ID=your-page-id
FACEBOOK_PAGE_ACCESS_TOKEN=page-access-token
X_USER_ACCESS_TOKEN=oauth2-user-token-with-tweet-write
LINKEDIN_ACCESS_TOKEN=linkedin-token
LINKEDIN_AUTHOR_URN=urn:li:organization:xxxx
WHATSAPP_CLOUD_ACCESS_TOKEN=cloud-api-token
WHATSAPP_PHONE_NUMBER_ID=phone-number-id
WHATSAPP_TEST_RECIPIENT=opted-in-phone-for-testing
TELEGRAM_BOT_TOKEN=bot-token
TELEGRAM_CHAT_ID=channel-or-chat-id
```

## Supabase

Run migrations in order:

1. `supabase/migrations/001_growth_os.sql`
2. `supabase/migrations/002_autonomous_growth_engine.sql`
3. `supabase/migrations/003_social_distribution_engine.sql`

The admin dashboard shows `Schema pending` until migrations `002` and `003` are applied.

## n8n Local/Server Start

```bash
cd automation
docker compose up -d
```

Then import:

```text
automation/n8n/talentxcel-growth-os.json
automation/n8n/talentxcel-social-distribution.json
```

Set n8n environment variables:

```bash
GROWTH_HUB_URL=https://talentxcelcoin.com
CRON_SECRET=the-same-secret-used-by-vercel
N8N_ENCRYPTION_KEY=long-random-key
```

## API Endpoints

- `POST /api/automation/trigger`
- `GET /api/automation/trigger`
- `POST /api/automation/worker?limit=5`
- `GET /api/automation/worker?limit=5`
- `POST /api/social/repurpose`
- `GET /api/social/posts`
- `PATCH /api/social/posts/:id`
- `POST /api/social/publish`
- `POST /api/social/optimize`

Authentication:

- Browser/admin: Basic Auth from `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
- Cron/n8n: `x-cron-secret: CRON_SECRET` or `Authorization: Bearer CRON_SECRET`.

Example:

```bash
curl -X POST "https://talentxcelcoin.com/api/automation/trigger" \
  -H "Content-Type: application/json" \
  -H "x-cron-secret: $CRON_SECRET" \
  -d '{"pipeline":"content-cycle","mode":"run","payload":{"topic":"ATS score checker India","cluster":"ai-careers"}}'
```

## Guardrails

- Do not auto-publish content until the draft quality and conversion data are proven.
- Do not use automated DMs or spam posting.
- Do not use unsafe scraping or browser automation for Facebook profiles.
- Facebook publishing is page-only through Meta Graph API.
- YouTube Shorts scripts stay queued until a real video asset and OAuth upload flow exist.
- Keep the first 14 days focused on high-signal pages, tools, and founder-led distribution.
- Review nightly growth reports before increasing volume.
