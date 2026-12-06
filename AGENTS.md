# GATEZERO — Agent Guide

Artist booking desk and talent agency for underground electronic culture (Next.js 14 App Router,
Prisma/Postgres, NextAuth, Stripe, Tailwind). Promoters, venues and brands book vetted DJs,
producers and live acts; artists approve dates and track payouts; the desk oversees requests,
vetting and finance.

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
| Artist roster strategy, genre positioning, fee cards | `influencer-marketing`, `creator-program`, `pricing-page-generator` |
| Roster-facing SEO pages, programmatic `/roster/[id]`, `/genres/[genre]` pages | `seo-strategy`, `programmatic-seo`, `website-structure`, `seo-audit` |
| Metadata, titles, schema, internal links on marketing pages | `page-metadata`, `schema-markup`, `internal-links`, `sitemap` (`xml-sitemap`), `robots` |
| Booking funnel, CTAs, rate card page | `landing-page-generator`, `pricing-page-generator`, `cta-generator` |
| Email sequences for bookers/artists, newsletter capture | `email-marketing`, `newsletter-signup-generator` |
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

- **Product**: artist booking desk + talent agency + campaign platform for underground electronic music.
- **Audience**: (1) promoters, venues and brands booking artists, (2) DJs, producers and live acts
  using the roster for dates, campaigns and payouts.
- **Genres modelled**: hard techno, acid, electro, breakbeat, jungle, dub techno, industrial,
  ambient, hyperpop, bass, trance, experimental.
- **Channels modelled**: Instagram, TikTok, SoundCloud, YouTube, Bandcamp, Twitch, Resident Advisor.
- **Domain objects**: `User`, `Brand`, `Influencer`, `Campaign`, `Deliverable`, `Invoice`, `Payment`, `Payout`.
- **Surfaces**: `/` (marketing), `/roster`, `/roster/[id]`, `/genres/[genre]`, `/platforms/[platform]`,
  `/book`, `/artists/apply`, `/clients/dashboard`, `/artists/dashboard`, `/admin`.
- **Commercial rules**: artists free; 20% commission charged to the booker; 30-day artist payouts;
  plans £0 / £499 / £1,499. All sourced from `src/lib/site.ts`.
- **Design language**: void/acid/concrete/industrial/offwhite tokens, square corners, monospace
  metadata, 150ms transitions, 28s marquee. See `README.md` and `src/app/globals.css`.

Unknown facts (customer counts, testimonials, case-study numbers, real artist draw figures) must
be asked for, not fabricated. Roster names and demo records are illustrative; label them as such.

## Repo conventions

- Routes and components live under `src/app` and `src/components/ui`; shared helpers use `@/*`.
- Data access goes through Prisma (`prisma/schema.prisma`, `prisma/seed.js`); env vars are in `.env.example`.
- Run `npm run dev`, `npm run build`, `npm run lint`; there is no test suite yet.
- Keep generated artifacts (`.next`, `node_modules`) out of Git.
