# GATEZERO — Agent Guide

Influencer marketing agency and campaign platform (Next.js 14 App Router, Prisma/Postgres,
NextAuth, Stripe, Tailwind). Brands brief campaigns against a vetted creator roster; creators
approve deliverables and track payouts; the desk oversees briefs, vetting, content review and
finance.

## Installed agent skills

The [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) library
(172 skills) is vendored in this repo:

| Path | Used by |
|---|---|
| `.agents/skills/<skill>/SKILL.md` | Universal location — Cursor, Codex, Gemini CLI, Copilot, OpenCode, OpenClaw, … |
| `.claude/skills/<skill>/SKILL.md` | Claude Code |
| `skills-lock.json` | Pin/commit + content hash for every installed skill |

Skills are plain Markdown instructions (no executable code). Load only the ones a task
needs — focused sets outperform the full bundle. Update them with `npm run skills:update`.

## Task → skill routing for this product

| Task | Skills |
|---|---|
| Creator roster strategy, niche positioning, rate cards | `influencer-marketing`, `creator-program`, `pricing-page-generator` |
| Roster-facing SEO pages, programmatic `/creators/[id]`, `/niches/[niche]` pages | `seo-strategy`, `programmatic-seo`, `website-structure`, `seo-audit` |
| Metadata, titles, schema, internal links on marketing pages | `page-metadata`, `schema-markup`, `internal-links`, `sitemap` (`xml-sitemap`), `robots` |
| Brief funnel, CTAs, rate card page | `landing-page-generator`, `pricing-page-generator`, `cta-generator` |
| Email sequences for brands/creators, newsletter capture | `email-marketing`, `newsletter-signup-generator` |
| Launch, positioning, first customers | `product-launch`, `gtm-strategy`, `cold-start-strategy` |
| Social posts announcing campaigns | `linkedin-posts`, `tiktok-captions`, `youtube-seo`, `reddit-posts` |
| Paid acquisition for the agency itself | `paid-ads-strategy`, `meta-ads`, `google-ads`, `linkedin-ads` |
| Analytics and search traffic measurement | `analytics-tracking`, `google-search-console`, `ai-traffic-tracking` |
| Brand identity, logo, favicon, hero artwork | `branding`, `brand-visual-generator`, `logo-generator`, `favicon-generator` |

Ownership notes: page construction methods route to
[Pagina](https://github.com/kostja94/pagina) and component methods to
[Bricks](https://github.com/kostja94/bricks) via compatibility entries in the library;
analytics methods route to [Open Analytics](https://github.com/kostja94/open-analytics).

## Product context for skills

The installed skills expect a root `{project}.md` context file when using
[Contextus](https://github.com/kostja94/contextus). Until one exists, treat this file as the
source of truth and do not invent product facts:

- **Product**: influencer marketing agency + managed campaign platform.
- **Audience**: (1) brands, agencies and in-house teams running creator campaigns, (2) creators
  using the roster for briefs, deliverables and payouts.
- **Niches modelled**: beauty, fashion, fitness & wellbeing, food & drink, home & interiors, tech,
  gaming, travel, parenting, money & finance, sustainability, entertainment.
- **Channels modelled**: Instagram, TikTok, YouTube, Twitch, Pinterest, LinkedIn, X.
- **Domain objects**: `User`, `Brand`, `Influencer`, `Campaign`, `Deliverable`, `Invoice`, `Payment`, `Payout`.
- **Surfaces**: `/` (marketing), `/planner` (budget builder), `/shortlist` (client-side), `/creators`, `/creators/[id]`, `/niches/[niche]`,
  `/platforms/[platform]`, `/brief`, `/creators/apply`, `/for-brands`, `/for-creators`,
  `/brands/dashboard`, `/influencer/dashboard`, `/admin`.
- **Commercial rules**: creators free; 20% commission charged to the brand; 30-day creator payouts;
  plans £0 / £499 / £1,499. All sourced from `src/lib/site.ts`.
- **Discovery engine** (`src/lib/discovery/`): Instagram creator discovery for India. Factual
  filters exclude; keywords only rank. Scores are explainable 100-point breakdowns normalised
  over components that had data, compared against niche × follower-bracket peers. Missing
  metrics are null and excluded, never zero. Only the sample dataset adapter is operational;
  the others declare requirements and stay `not_configured`. Never describe sample records as
  live Instagram data.
- **Discovery features**: shortlists persist in `localStorage` (no account, no DB) and the
  planner prices a creator mix from the rate cards plus 20% brand-side commission. Both are
  demo-mode by design — do not describe them as saved to an account.
- **Design language**: void/acid/concrete/industrial/offwhite tokens, square corners, monospace
  metadata, 150ms transitions, 28s marquee. See `README.md` and `src/app/globals.css`.

Unknown facts (customer counts, testimonials, case-study numbers, real audience figures) must
be asked for, not fabricated. Roster names and demo records are illustrative; label them as such.

## Repo conventions

- Routes and components live under `src/app` and `src/components/ui`; shared helpers use `@/*`.
- Data access goes through Prisma (`prisma/schema.prisma`, `prisma/seed.js`); env vars are in `.env.example`.
- Run `npm run dev`, `npm run build`, `npm run lint`; there is no test suite yet.
- Keep generated artifacts (`.next`, `node_modules`) out of Git.
