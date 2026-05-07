# Autonomous Social Distribution Architecture

## Operating Model

TalentXcel uses human-guided autonomous publishing:

1. Source signal enters the system: blog, tool result, trend, founder update, Search Console insight.
2. AI/content engine creates platform-specific drafts.
3. Drafts are stored in `social_posts`.
4. Admin or policy rule approves/schedules content.
5. n8n calls `/api/social/publish` on a schedule.
6. Official API adapters publish where credentials and platform support exist.
7. Attempts are stored in `social_publish_attempts`.
8. Metrics enter `social_metrics`.
9. `/api/social/optimize` creates nightly recommendations.

## Platform Policy

- Facebook: publish only to the official TalentXcel Page through Meta Graph API.
- X/Twitter: publish through X API v2 using a user token with write scope.
- LinkedIn: publish through LinkedIn UGC/Marketing API.
- Telegram: publish through Telegram Bot API.
- WhatsApp: use Cloud API only for opted-in recipients or approved business messaging flows.
- YouTube: scripts are generated now; auto-upload requires a real video asset and OAuth upload adapter.

No personal-profile scraping, unsafe browser automation, fake engagement, or automated DMs.

## Queues

BullMQ queue names:

- `content-generation`
- `social-repurposing`
- `image-generation`
- `publishing`
- `analytics-ingestion`
- `trend-detection`
- `optimization`

Without Redis, scheduled work can still be driven by n8n hitting the API routes.

## Production Cron

Import `automation/n8n/talentxcel-social-distribution.json`.

Recommended initial schedule:

- Founder/social pack: every 2 hours, draft-first.
- Publish due posts: every 30 minutes.
- Social optimization report: nightly.

## Scale Guardrails

- Keep volume low until engagement and failure rates are visible.
- Require approval for new templates and new channels.
- Use platform-specific rate limits.
- Pause a platform automatically after repeated failures.
- Never auto-publish YouTube scripts without generated video QA.
