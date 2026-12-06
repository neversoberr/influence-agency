# Influence Agency

A one-stop influencer marketing platform: a **talent agency** (vetting, contracts, campaign
management, payouts) and the **software that runs it** (marketplace, campaign workspace,
consolidated invoicing, reporting) in one Next.js application.

Brands send one brief and get a shortlist; creators apply once and get matched work. Every
campaign ends with one consolidated invoice and one report.

---

## What is in here

| Surface | Routes | Notes |
|---|---|---|
| Marketing site | `/`, `/services`, `/pricing`, `/for-brands`, `/for-creators`, `/about`, `/faq`, `/contact` | Statically rendered, JSON-LD on every page |
| Lead capture | `/brief`, `/contact`, `/creators/apply` | Server-validated (zod), persisted to the DB and/or forwarded to `LEADS_WEBHOOK_URL` |
| Marketplace + SEO | `/influencers`, `/influencers/[id]`, `/niches/[niche]`, `/platforms/[platform]` | 12 seeded creators, 12 niches, 7 platform pages — all programmatically generated |
| Resources | `/resources`, `/resources/[slug]` | Six long-form guides with `Article` schema |
| Legal | `/legal/terms`, `/legal/privacy`, `/legal/cookies`, `/legal/creator-terms`, `/legal/disclosure` | Templates — have them reviewed before launch |
| Brand workspace | `/brands/dashboard` (+ `campaigns`, `deliverables`, `invoices`) | Campaigns, deliverables review queue, itemised invoices |
| Creator workspace | `/influencer/dashboard` (+ `deliverables`, `payouts`) | Briefs, submission status, payout tracking |
| Agency admin | `/admin` | Pipeline (briefs), applications, finance snapshot |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/api/health`, `/api/influencers` | |

**Demo mode:** with no `DATABASE_URL`, the marketing site and workspaces render illustrative
data so the product is explorable. Set `DATABASE_URL` to switch to real data and role-based
auth enforcement.

---

## Quick start

```bash
npm install
cp .env.example .env        # optional for the marketing site
npm run dev                 # http://localhost:3000
```

### With a database

```bash
# .env → DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL
npm run db:generate
npm run db:push             # or: npm run db:migrate
npm run db:seed             # demo accounts, password123
npm run dev
```

Seeded accounts: `admin@influenceagency.com`, `brand@nike.com`, `creator@example.com` — all
with the password `password123`.

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` / `build` / `start` | Next.js dev / production build / serve |
| `npm run db:generate` | Prisma client |
| `npm run db:push` / `db:migrate` | Sync schema / create a migration |
| `npm run db:seed` | Seed demo data |
| `npm run skills:list` / `skills:update` / `skills:restore` | Agent skills library (see below) |

---

## Architecture

```
src/app          App Router routes (server components by default)
src/components   ui/ (primitives), site/ (nav, footer), creators/, forms/, dashboard/, seo/
src/lib          site.ts (ALL marketing copy & pricing), seo.ts (metadata + JSON-LD),
                 roster.ts (demo roster + niche/platform copy), articles.ts, legal.ts,
                 db.ts, auth.ts, validations.ts (zod), constants.ts
prisma           schema.prisma (13 models), seed.js
```

**Single source of truth for copy and commercial rules:** `src/lib/site.ts`. Prices, commission
rate and payment terms live there; pricing pages, invoices and dashboards read from them.

**Estimated figures:** anything that could read as a company claim (shortlist turnaround, proof
points, testimonials) is marked as illustrative in the code and flagged "Placeholder" on the
page. Replace before launch — see `AGENTS.md`.

---

## Production checklist

1. **Replace placeholder claims** — testimonials, proof points and sample logos.
2. **Legal review** — every document in `src/lib/legal.ts` carries a draft notice.
3. **Auth** — set `NEXTAUTH_SECRET` (`openssl rand -base64 32`) and `NEXTAUTH_URL`.
4. **Email/CRM** — set `LEADS_WEBHOOK_URL` so briefs and applications reach a human.
5. **Stripe** — invoicing is modelled in the schema; wire `STRIPE_SECRET_KEY` and the webhook
   for card payments before taking money.
6. **Domain** — set `NEXT_PUBLIC_SITE_URL`; canonical URLs, Open Graph and the sitemap derive from it.
7. **Search Console** — submit `/sitemap.xml`; verify `robots.txt` allows `/api/` disallow only.

---

## Deploy

**Vercel (recommended).** Import the repo, set the environment variables above, deploy. Prisma
Client is generated during the build (`vercel.json` → `prisma generate && next build`). Use a
pooled Postgres connection string (Neon, Supabase, Vercel Postgres) for serverless.

**Any Node host.** `npm ci && npm run build && npm start` behind a reverse proxy, with
`DATABASE_URL` and `NEXTAUTH_SECRET` set.

---

## Agent skills

The repository vendors 172 skills from
[kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) in
`.agents/skills/` (and `.claude/skills/`), pinned by `skills-lock.json`. `AGENTS.md` maps common
tasks (SEO, page copy, campaign strategy, paid ads, analytics) to the right skill and records
the rule that unverified facts must be asked for, never invented.

```bash
npm run skills:list      # installed skills
npm run skills:update    # update to latest upstream commits
```

---

## Security notes

- Passwords are hashed with bcrypt; sessions are JWT-based via NextAuth.
- Route protection lives in `src/middleware.ts` and is enforced per role once a database is set.
- API routes validate bodies with zod; the deliverable endpoint checks ownership before writing.
- Client posts deliberately contain realistic-but-fictional creators and review text.
