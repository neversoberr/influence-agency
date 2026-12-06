# GATEZERO

**Influencer marketing, run like an agency, not a marketplace.**

A one-stop platform for influencer marketing: a vetted creator roster, a campaign desk that
contracts and invoices properly, and a workspace where brands and creators see the same numbers.
Brands brief campaigns against real creators; creators list free, approve every deliverable, and
are paid within thirty days.

Built with Next.js 14 (App Router), React 18, Prisma 6 + PostgreSQL, NextAuth, Stripe and Tailwind.

---

## Design language

GATEZERO runs on an industrial-brutalist system, not a SaaS template:

| Token | Value | Use |
|---|---|---|
| `void` | `#0B0F00` | page background |
| `acid` | `#C8FF00` | actions, highlights, active state |
| `concrete` | `#8F8F8F` | secondary metadata |
| `industrial` | `#A7A7A7` | body copy on dark |
| `offwhite` | `#F5F5F5` | headings and primary text |

- **Type** — sans display (`font-black`, `-0.04em` tracking, `0.88` leading) + monospace for all
  metadata. Scale: 72 / 36 / 18 / 16 / 14 / 11px.
- **Shape** — square corners enforced globally (`border-radius: 0 !important`), hairline borders,
  offset hard shadows, grain and grid-line overlays used sparingly on immersive sections.
- **Motion** — 150ms transitions, colour inversion on hover, 28s marquees, blinking live dot. All
  animation is disabled under `prefers-reduced-motion`.
- **Layout** — asymmetrical editorial grids, full-bleed acid blocks, dense technical labels in the
  form `GZ_001`, `GZ_SRV_03`, `GZ_STATUS`.

Component classes live in `src/app/globals.css` (`.gz-container`, `.gz-section`, `.gz-display`,
`.gz-h2`, `.gz-label`, `.gz-block`, `.gz-acid-block`, `.gz-marquee`, …). Tokens live in
`tailwind.config.js`. Primitives live in `src/components/ui/`.

---

## What is in the box

| Surface | Routes | Notes |
|---|---|---|
| Marketing site | `/`, `/about`, `/services`, `/pricing`, `/for-brands`, `/for-creators`, `/faq`, `/contact` | Statically rendered, JSON-LD on every page |
| Roster + SEO | `/creators`, `/creators/[id]`, `/niches/[niche]`, `/platforms/[platform]` | 12 creators, 12 niche pages, 7 platform pages |
| Discovery | `/creators` filters, quick-view drawer, comparison tray | Filter by niche, platform, rate and audience; shortlist and compare without an account |
| Shortlist | `/shortlist` | Named lists, per-creator notes, indicative cost, markdown export, one-click brief |
| Planner | `/planner` | Creator mix + deliverables + usage → live budget with commission and CPM |
| Discovery | `/discovery`, `/discovery/brief`, `/discovery/creators/[id]`, `/discovery/compare`, `/discovery/sources` | Instagram creator search for India: factual filters, explainable 100-point ranking, verification levels, freshness, source register |
| Lead capture | `/brief`, `/creators/apply`, `/creators/join`, `/register` | zod-validated, persisted and/or forwarded to `LEADS_WEBHOOK_URL` |
| Editorial | `/resources`, `/resources/[slug]` | 6 long-form playbook entries |
| Legal | `/legal/[slug]` | Terms, privacy, cookies, creator terms, disclosure |
| Brand workspace | `/brands/dashboard` (+ `campaigns`, `deliverables`, `invoices`) | Campaigns, contracts, asset queue, itemised invoices |
| Creator workspace | `/influencer/dashboard` (+ `deliverables`, `payouts`) | Campaigns, assets owed, payout ledger |
| Admin | `/admin` | Briefs, applications, finance |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/api/health`, `/api/briefs`, `/api/creators/apply` | |

### Shortlists and the planner

Both are **client-side demo features**: the shortlist lives in `localStorage`
(`gz.shortlists.v1`) so a brand can build, annotate, compare and export a list with no
account and no database. `/shortlist` is `noindex`. The planner (`src/lib/estimate.ts`)
derives every figure from the roster rate cards — mid-point fee per creator, +30% per extra
asset, 60% for an integration, 15% for paid usage, 25% for perpetual — then adds the 20%
commission charged to the brand. Labels say *indicative* everywhere because rates are always
negotiated in writing.

### Discovery engine

`src/lib/discovery/` implements Instagram creator discovery: brief parsing (natural language
included), provider adapters, content relevance, peer-relative scoring, verification levels and
freshness. **Only the bundled sample dataset adapter is operational** — Meta Creator
Marketplace, approved providers, creator-authorised connections and self-registration are
declared with their access requirements and refuse to run until configured. Every discovery
screen labels its data as illustrative.

```bash
curl -s -X POST localhost:3000/api/v1/discovery/instagram/search \
  -H 'content-type: application/json' \
  -d '{"campaign":{"country":"IN","niches":["Fashion"],"followers":{"min":50000,"max":100000}}}'
```

Design docs: [`docs/discovery-architecture.md`](docs/discovery-architecture.md),
[`docs/discovery-database.md`](docs/discovery-database.md),
[`docs/discovery-api.md`](docs/discovery-api.md),
[`docs/discovery-permissions.md`](docs/discovery-permissions.md).

### Commercial rules (single source of truth: `src/lib/site.ts`)

- Creators are **free** to list — no sign-up, listing or exclusivity fee.
- **20% commission**, charged to the brand, never deducted from the creator fee.
- Brand plans: **Open gate £0**, **Always on £499/mo**, **Programme £1,499/mo**.
- **30-day** creator payout terms; one consolidated invoice per campaign.
- No minimum spend on the free plan.

Every figure on the site resolves from `site.ts`, `roster.ts` or the pricing rules above — change
it there and the pages follow.

---

## Getting started

```bash
npm install
cp .env.example .env            # fill DATABASE_URL + NEXTAUTH_SECRET
npm run db:push && npm run db:seed
npm run dev
```

`npm run build` produces a fully static marketing site; the workspaces are
`force-dynamic` and `noindex`.

### Demo mode

Without `DATABASE_URL` the site still runs. `src/lib/db.ts` never constructs a Prisma client
unless `DATABASE_URL` is set, so an ungenerated client cannot take a preview down. Workspaces render illustrative records from
`src/lib/demo.ts` behind a **demo data** banner, and `src/middleware.ts` leaves workspace routes
open so they can be explored. The booking and application APIs validate, forward to
`LEADS_WEBHOOK_URL` if set, and return `{ ok: true, persisted: false }`. Set `DATABASE_URL` and the
same code paths become real: briefs persist to `Brief`, applications to `Profile`, and
role-based protection switches back on.

### Seeded accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@gatezero.co` | `password123` |
| Brand | `brand@nocturne.example` | `password123` |
| Creator | `creator@gatezero.co` | `password123` |

---

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | for product features | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | yes (prod) | JWT signing |
| `NEXTAUTH_URL` | yes (prod) | Canonical auth callback URL |
| `NEXT_PUBLIC_SITE_URL` | recommended | Absolute URLs in metadata, sitemap, JSON-LD |
| `LEADS_WEBHOOK_URL` | optional | Forward campaign briefs and creator applications to a CRM/Slack |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | optional | Plan billing |

---

## Honesty rules for content

The roster names, audience figures, quotes and case-study numbers in this repo are **illustrative placeholders**.
Do not present them as real clients, real sales or verified results. Replace `src/lib/roster.ts`,
`testimonials` and `proofPoints` in `src/lib/site.ts` with attributable data before launch — and
never invent a number in its place.

---

## Project structure

```
src/
  app/                    routes (marketing, creators, workspaces, APIs)
  components/
    site/                 header, footer, logo, marquee, breadcrumb
    creators/             creator card, filters, quick view, compare tray
    shortlist/            shortlist store provider, toggle, board
    planner/              live budget builder
    discovery/            results table, compare table, score and provenance components
    forms/                brief, application, register
    dashboard/            workspace shell, stats, status chips
    ui/                   button, badge, card, input, table, form
    seo/                  JSON-LD injector
  lib/                    site copy, roster, articles, legal, demo, seo, db, auth, validations,
                          shortlist store, fee estimator, discovery engine
docs/                   discovery architecture, database, API and permissions
prisma/                   schema + seed
.agents/skills, .claude/skills   vendored marketing-skills library
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build and serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` / `db:seed` | Sync schema, seed demo data |
| `npm run skills:update` | Refresh the vendored skills library |
