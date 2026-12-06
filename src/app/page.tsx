import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Marquee } from '@/components/site/marquee';
import { Badge } from '@/components/ui/badge';
import {
  brandSteps,
  creatorSteps,
  differentiators,
  faqs,
  manifesto,
  marqueeWords,
  plans,
  proofPoints,
  services,
  site,
} from '@/lib/site';
import { demoCreators } from '@/lib/roster';
import { faqSchema, pageMetadata, productSchema, serviceSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount, formatMoney } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Influencer marketing agency & campaign platform',
  description:
    'GATEZERO runs influencer campaigns for brands: vetted creators, shortlists in 48 hours, content reviewed before publication, one consolidated invoice and 30-day creator payouts.',
  path: '/',
  keywords: [
    'influencer marketing agency',
    'creator campaign management',
    'influencer platform UK',
    'UGC agency',
    'influencer shortlist',
  ],
});

export default function HomePage() {
  const featured = demoCreators.filter((c) => c.availability).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-[0.35]" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05] mix-blend-screen"
            aria-hidden="true"
          />
          <div className="gz-container relative grid gap-10 py-12 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:py-16">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="acid">BRIEFS OPEN</Badge>
                <span className="gz-label">GZ_001 / EST. LONDON</span>
              </div>

              <h1 className="gz-display mt-6 text-[clamp(2.75rem,8.4vw,7rem)] text-offwhite">
                CREATOR
                <br />
                MARKETING
                <br />
                <span className="text-acid">WITHOUT</span>
                <br />
                THE GUESS<span className="text-acid">.</span>
              </h1>

              <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
                <p className="text-base leading-relaxed text-industrial sm:text-lg">
                  {site.name} is an influencer marketing agency and campaign platform. Vetted
                  creators, shortlists in 48 hours, content reviewed before it goes out — and one
                  invoice at the end.
                </p>
                <ul className="space-y-2">
                  {[
                    'Shortlist in 48 hours',
                    'One invoice per campaign',
                    'Creators paid in 30 days',
                    'Usage rights in writing',
                  ].map((item) => (
                    <li key={item} className="flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-offwhite">
                      <span className="text-acid">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/brief"
                  className="group inline-flex h-14 items-center justify-between gap-6 border border-acid bg-acid px-6 font-mono text-xs uppercase tracking-[0.18em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                >
                  Send a brief
                  <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </Link>
                <Link
                  href="/creators"
                  className="inline-flex h-14 items-center justify-center border border-white/30 px-6 font-mono text-xs uppercase tracking-[0.18em] text-offwhite transition-colors duration-fast hover:border-acid hover:text-acid"
                >
                  View the roster
                </Link>
              </div>
            </div>

            {/* Technical side panel — dense metadata block */}
            <aside className="border border-white/15">
              <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
                <span className="gz-label-acid">GZ_STATUS</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-acid">
                  <span className="inline-block h-1.5 w-1.5 animate-blink bg-acid" aria-hidden="true" />
                  LIVE
                </span>
              </div>
              <dl className="divide-y divide-white/10">
                {[
                  ['CREATORS ON ROSTER', String(demoCreators.length).padStart(2, '0')],
                  ['NICHES COVERED', '12'],
                  ['SHORTLIST TURNAROUND', '48H'],
                  ['INVOICE PER CAMPAIGN', '01'],
                  ['CREATOR PAYOUT TERMS', '30D'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 px-4 py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-concrete">{label}</dt>
                    <dd className="font-sans text-xl font-bold leading-none text-offwhite">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-white/15 bg-white/[0.03] px-4 py-3">
                <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-industrial">
                  {site.address}
                  <br />
                  <span className="text-concrete">CAMPAIGNS@GATEZERO.CO</span>
                </p>
              </div>
            </aside>
          </div>
        </section>

        <Marquee items={marqueeWords} ariaLabel="GATEZERO keywords" />

        {/* ── MANIFESTO ────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-white/15 bg-acid text-void">
          <div
            className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-multiply"
            aria-hidden="true"
          />
          <div className="gz-container relative grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-end lg:py-20">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-void/70">
                GZ_001 — HOW WE WORK
              </p>
              <h2 className="gz-display mt-4 text-[clamp(2rem,6.4vw,5rem)]">
                {manifesto.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-void/30 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {[
                ['VISUAL', 'INDUSTRIAL BRUTALISM'],
                ['COLOUR', 'ACID × VOID'],
                ['TYPE', 'SANS × MONO'],
                ['ENERGY', 'RAW × DIRECT'],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-void/60">{k}</p>
                  <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROOF STRIP ──────────────────────────────────────────────── */}
        <section aria-label="Operating rules" className="border-b border-white/15">
          <div className="gz-container grid grid-cols-2 divide-white/15 sm:grid-cols-4 sm:divide-x">
            {proofPoints.map((point) => (
              <div key={point.code} className="border-b border-white/15 py-6 sm:border-b-0 sm:px-5 sm:first:pl-0">
                <p className="gz-label">{point.code}</p>
                <p className="mt-2 font-sans text-3xl font-black leading-none tracking-[-0.03em] text-offwhite sm:text-4xl">
                  {point.value}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-industrial">{point.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TWO AUDIENCES ────────────────────────────────────────────── */}
        <section className="gz-section">
          <div className="gz-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="gz-h2">
                Two doors.
                <br />
                <span className="text-concrete">One gate.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-industrial">
                Brands brief campaigns. Creators take them. Both sides get a contract, a schedule and
                a real invoice.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-2">
              {[
                {
                  href: '/for-brands',
                  num: '01',
                  label: 'FOR BRANDS & AGENCIES',
                  title: 'SHORTLIST IN 48H',
                  body: 'One brief: objective, audience, platforms, budget. You get matched creators with rates and audience data — then a contract.',
                  points: ['Vetted creators', 'Content review', 'One invoice'],
                  cta: 'How campaigns work',
                },
                {
                  href: '/for-creators',
                  num: '02',
                  label: 'FOR CREATORS & UGC MAKERS',
                  title: 'RATE STAYS YOURS',
                  body: 'Get listed free, get briefed on work that fits your audience, and get paid within thirty days. Commission is charged to the brand.',
                  points: ['No listing fee', 'No exclusivity', '30-day payout'],
                  cta: 'How representation works',
                },
              ].map((card) => (
                <div key={card.href} className="group relative flex flex-col bg-void p-6 transition-colors duration-fast hover:bg-white/[0.03] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-concrete">{card.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-acid">{card.num}</span>
                  </div>
                  <h3 className="gz-display mt-6 text-[clamp(1.75rem,3.6vw,2.75rem)] text-offwhite">
                    {card.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-industrial">{card.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {card.points.map((p) => (
                      <li key={p} className="border border-white/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={card.href}
                    className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:text-offwhite"
                  >
                    {card.cta}
                    <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ROSTER PREVIEW ───────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="gz-label-acid">GZ_ROSTER / AVAILABLE NOW</p>
                <h2 className="gz-h2 mt-3">Bookable this quarter</h2>
              </div>
              <Link
                href="/creators"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-offwhite transition-colors hover:text-acid"
              >
                All {demoCreators.length} creators ↗
              </Link>
            </div>

            <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((creator) => (
                <Link
                  key={creator.id}
                  href={`/creators/${creator.id}`}
                  className="group flex flex-col bg-void p-5 transition-colors duration-fast hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-concrete">{creator.code}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">
                      {creator.availability ? 'AVAILABLE' : 'ON HOLD'}
                    </span>
                  </div>

                  {/* Portrait placeholder — brutalist monogram block */}
                  <div className="relative mt-4 aspect-[4/5] overflow-hidden border border-white/15 bg-white/[0.02]">
                    <span className="pointer-events-none absolute inset-0 gz-grid-lines opacity-60" aria-hidden="true" />
                    <div
                      className="pointer-events-none absolute inset-0 bg-grain opacity-[0.1] mix-blend-screen"
                      aria-hidden="true"
                    />
                    <span className="absolute inset-0 flex items-center justify-center font-sans text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.05em] text-white/[0.14] transition-transform duration-300 group-hover:scale-105">
                      {creator.name.slice(0, 2)}
                    </span>
                    <span className="absolute bottom-0 left-0 border-t border-r border-white/15 bg-void px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial">
                      {creator.niche}
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-lg font-black uppercase leading-none tracking-[-0.02em] text-offwhite group-hover:text-acid">
                    {creator.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
                    {creator.city} · {formatCount(creator.followers)}
                  </p>

                  <div className="mt-4 flex items-end justify-between border-t border-white/15 pt-3">
                    <span className="font-mono text-[11px] tracking-[0.06em] text-offwhite">
                      {formatMoney(creator.rateMin)}–{formatMoney(creator.rateMax)}
                    </span>
                    <span aria-hidden="true" className="font-mono text-xs text-acid transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── SERVICES ─────────────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="gz-label-acid">GZ_SERVICES / 06</p>
              <h2 className="gz-h2 mt-3">
                Six things
                <br />
                we actually do
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                No strategy decks. Sourcing, campaigns, UGC, paid amplification, measurement and
                compliance — run by people who ship the work.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid hover:text-offwhite"
              >
                Full service detail →
              </Link>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  className="group grid gap-2 py-5 transition-colors duration-fast hover:bg-white/[0.03] sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-6 sm:px-2"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-concrete">
                    {service.code.replace('GZ_SRV_', '')}
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-bold uppercase tracking-[-0.01em] text-offwhite group-hover:text-acid">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-industrial">{service.summary}</p>
                  </div>
                  <span aria-hidden="true" className="hidden font-mono text-sm text-acid transition-transform duration-fast group-hover:translate-x-1 sm:block">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ──────────────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container grid gap-12 lg:grid-cols-2">
            {[
              { title: 'BRANDS / AGENCIES', steps: brandSteps, href: '/for-brands', cta: 'Campaign process' },
              { title: 'CREATORS / UGC MAKERS', steps: creatorSteps, href: '/for-creators', cta: 'Creator process' },
            ].map((group) => (
              <div key={group.title}>
                <h2 className="gz-label-acid">{group.title}</h2>
                <ol className="mt-5 border-t border-white/15">
                  {group.steps.map((step) => (
                    <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/15 py-4">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-acid">{step.code}</span>
                      <div>
                        <p className="font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-industrial">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href={group.href}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid hover:text-offwhite"
                >
                  {group.cta} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ── WHY ──────────────────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container">
            <h2 className="gz-h2 max-w-xl">
              Built for the parts
              <br />
              <span className="text-concrete">that usually go wrong.</span>
            </h2>
            <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {differentiators.map((item) => (
                <div key={item.code} className="bg-void p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-acid">{item.code}</span>
                    <span aria-hidden="true" className="h-1.5 w-1.5 bg-acid/40" />
                  </div>
                  <h3 className="mt-5 font-sans text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-industrial">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── RATES TEASER ─────────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="gz-label-acid">GZ_RATES</p>
                <h2 className="gz-h2 mt-3">No surprises on the invoice</h2>
              </div>
              <Link
                href="/pricing"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-offwhite hover:text-acid"
              >
                Full rate card ↗
              </Link>
            </div>

            <div className="mt-8 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.slug}
                  className={
                    plan.highlight
                      ? 'relative bg-acid p-6 text-void sm:p-7'
                      : 'flex flex-col bg-void p-6 sm:p-7'
                  }
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                        plan.highlight ? 'text-void/70' : 'text-concrete'
                      }`}
                    >
                      {plan.code}
                    </span>
                    {plan.highlight && (
                      <span className="border border-void/30 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em]">
                        RECOMMENDED
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-sans text-xl font-black uppercase tracking-[-0.02em]">{plan.name}</h3>
                  <p className="mt-3 flex items-baseline gap-2">
                    <span className="font-sans text-4xl font-black leading-none tracking-[-0.04em]">
                      {plan.priceLabel}
                    </span>
                    <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${plan.highlight ? 'text-void/70' : 'text-concrete'}`}>
                      {plan.cadence}
                    </span>
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${plan.highlight ? 'text-void/80' : 'text-industrial'}`}>
                    {plan.summary}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[13px] leading-snug">
                        <span className={plan.highlight ? 'text-void' : 'text-acid'}>▸</span>
                        <span className={plan.highlight ? 'text-void/90' : 'text-industrial'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.href}
                    className={`mt-6 inline-flex h-11 items-center justify-center border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-fast ${
                      plan.highlight
                        ? 'border-void bg-void text-acid hover:bg-transparent hover:text-void'
                        : 'border-white/30 text-offwhite hover:border-acid hover:bg-acid hover:text-void'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
              CREATOR FEES + 20% COMMISSION BILLED SEPARATELY · ITEMISED ON EVERY INVOICE
            </p>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section className="gz-section border-t border-white/15">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="gz-label-acid">GZ_FAQ</p>
              <h2 className="gz-h2 mt-3">Asked before the kickoff</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                Still unclear? Email{' '}
                <a href={`mailto:${site.email}`} className="gz-link-underline text-offwhite">
                  {site.email}
                </a>{' '}
                — a human replies.
              </p>
              <Link href="/faq" className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid hover:text-offwhite">
                Full FAQ →
              </Link>
            </div>
            <div className="border-t border-white/15">
              {faqs.slice(0, 6).map((faq, i) => (
                <details key={faq.question} className="group border-b border-white/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4">
                    <span className="flex gap-3">
                      <span className="font-mono text-[10px] leading-5 tracking-[0.14em] text-concrete">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-sans text-base font-semibold leading-snug text-offwhite group-hover:text-acid">
                        {faq.question}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-base leading-5 text-acid transition-transform duration-fast group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pl-9 pr-8 text-sm leading-relaxed text-industrial">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────── */}
        <section className="border-t border-white/15 bg-acid text-void">
          <div className="gz-container relative flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-void/70">GZ_END</p>
              <h2 className="gz-display mt-3 text-[clamp(2rem,6vw,4.5rem)]">
                BUILT FOR
                <br />
                THE BRIEF.
              </h2>
              <p className="mt-4 max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-void/70">
                OBJECTIVE, AUDIENCE, BUDGET. SEND IT AND WE WILL SHORTLIST.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/brief"
                className="group inline-flex h-14 items-center justify-between gap-8 border border-void bg-void px-6 font-mono text-xs uppercase tracking-[0.18em] text-acid transition-colors duration-fast hover:bg-transparent hover:text-void"
              >
                Send a brief
                <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>
              <Link
                href="/creators/apply"
                className="inline-flex h-14 items-center justify-center border border-void/40 px-6 font-mono text-xs uppercase tracking-[0.18em] text-void transition-colors duration-fast hover:border-void hover:bg-void hover:text-acid"
              >
                Join the roster
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />

      <JsonLd
        data={[
          serviceSchema(services.map((s) => ({ name: s.title, description: s.summary, slug: s.slug }))),
          faqSchema(faqs),
          productSchema(plans.map((p) => ({ name: p.name, summary: p.summary, priceMonthly: p.priceMonthly }))),
        ]}
      />
    </>
  );
}
