# GATEZERO

**Booking, management and campaigns for underground artists.**

A one-stop platform for the underground electronic scene: a vetted artist roster, a booking desk
that contracts and invoices properly, and a workspace where bookers and artists see the same
numbers. Brands and promoters book DJs, producers and live acts; artists get listed free, approve
every date, and are paid within thirty days.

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
| Marketing site | `/`, `/about`, `/services`, `/pricing`, `/for-bookers`, `/for-artists`, `/faq`, `/contact` | Statically rendered, JSON-LD on every page |
| Roster + SEO | `/roster`, `/roster/[id]`, `/genres/[genre]`, `/platforms/[platform]` | 12 artists, 12 genre pages, 7 platform pages |
| Lead capture | `/book`, `/artists/apply`, `/artists/join`, `/register` | zod-validated, persisted and/or forwarded to `LEADS_WEBHOOK_URL` |
| Editorial | `/resources`, `/resources/[slug]` | 6 long-form field notes |
| Legal | `/legal/[slug]` | Terms, privacy, cookies, artist terms, disclosure |
| Booker workspace | `/clients/dashboard` (+ `campaigns`, `deliverables`, `invoices`) | Dates, contracts, asset queue, itemised invoices |
| Artist workspace | `/artists/dashboard` (+ `deliverables`, `payouts`) | Dates, assets owed, payout ledger |
| Admin | `/admin` | Requests, applications, finance |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/api/health`, `/api/roster` | |

### Commercial rules (single source of truth: `src/lib/site.ts`)

- Artists are **free** to list — no sign-up, listing or exclusivity fee.
- **20% commission**, charged to the booker, never deducted from the artist fee.
- Booker plans: **Open gate £0**, **Night shift £499/mo**, **Residency £1,499/mo**.
- **30-day** artist payout terms; one consolidated invoice per booking.
- No booking minimum on the free plan.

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

`npm run build` produces a fully static marketing site (75 pages); the workspaces are
`force-dynamic` and `noindex`.

### Demo mode

Without `DATABASE_URL` the site still runs. Workspaces render illustrative records from
`src/lib/demo.ts` behind a **demo data** banner, and `src/middleware.ts` leaves workspace routes
open so they can be explored. The booking and application APIs validate, forward to
`LEADS_WEBHOOK_URL` if set, and return `{ ok: true, persisted: false }`. Set `DATABASE_URL` and the
same code paths become real: requests persist to `Brief`, applications to `Profile`, and
role-based protection switches back on.

### Seeded accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@gatezero.co` | `password123` |
| Booker | `booker@tunnels.example` | `password123` |
| Artist | `artist@gatezero.co` | `password123` |

---

## Environment

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | for product features | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | yes (prod) | JWT signing |
| `NEXTAUTH_URL` | yes (prod) | Canonical auth callback URL |
| `NEXT_PUBLIC_SITE_URL` | recommended | Absolute URLs in metadata, sitemap, JSON-LD |
| `LEADS_WEBHOOK_URL` | optional | Forward booking requests and applications to a CRM/Slack |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | optional | Plan billing |

---

## Honesty rules for content

The roster names, draw figures, quotes and case-study numbers in this repo are **illustrative placeholders**.
Do not present them as real clients, real sales or verified results. Replace `src/lib/roster.ts`,
`testimonials` and `proofPoints` in `src/lib/site.ts` with attributable data before launch — and
never invent a number in its place.

---

## Project structure

```
src/
  app/                    routes (marketing, roster, workspaces, APIs)
  components/
    site/                 header, footer, logo, marquee, breadcrumb
    roster/               artist card, filters
    forms/                booking, application, register
    dashboard/            workspace shell, stats, status chips
    ui/                   button, badge, card, input, table, form
    seo/                  JSON-LD injector
  lib/                    site copy, roster, articles, legal, demo, seo, db, auth, validations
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
