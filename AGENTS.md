# Influence Agency — Agent Guide

Influencer & social media talent agency platform (Next.js 14 App Router, Prisma/Postgres,
NextAuth, Stripe, Tailwind). Brands discover talent, book campaigns, review deliverables,
and pay invoices; influencers manage profiles and deliverables; admins oversee both.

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
| Influencer/creator program strategy, outreach, rates | `influencer-marketing`, `creator-program`, `affiliate-marketing` |
| Talent-facing SEO landing pages, programmatic `/influencers/[id]` pages | `seo-strategy`, `programmatic-seo`, `website-structure`, `seo-audit` |
| Metadata, titles, schema, internal links on marketing pages | `page-metadata`, `schema-markup`, `internal-links`, `sitemap` (`xml-sitemap`), `robots` |
| Campaign landing pages, CTAs, pricing page | `landing-page-generator`, `pricing-page-generator`, `cta-generator`, `testimonials-generator` |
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

- **Product**: marketplace + agency console for influencer marketing.
- **Audience**: (1) brands/agencies booking creators, (2) influencers/creators managing deals.
- **Platforms modelled**: Instagram, TikTok, YouTube, X, Facebook, LinkedIn, Snapchat.
- **Domain objects**: `User`, `Brand`, `Influencer`, `Campaign`, `Deliverable`, `Invoice`, `Payment`.
- **Surfaces**: `/` (marketing), `/influencers`, `/influencers/[id]`, `/brands`,
  `/campaigns`, `/campaigns/create`, `/brands/dashboard`, `/influencer/dashboard`, `/admin`.

Unknown facts (pricing, customer counts, testimonials, case-study numbers) must be asked
for, not fabricated.

## Repo conventions

- Routes and components live under `src/app` and `src/components/ui`; shared helpers use `@/*`.
- Data access goes through Prisma (`prisma/schema.prisma`, `prisma/seed.js`); env vars are in `.env.example`.
- Run `npm run dev`, `npm run build`, `npm run lint`; there is no test suite yet.
- Keep generated artifacts (`.next`, `node_modules`) out of Git.
