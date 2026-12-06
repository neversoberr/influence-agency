import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { differentiators, proofPoints, site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { demoRoster, rosterGenres } from '@/lib/roster';

export const metadata: Metadata = pageMetadata({
  title: 'About GATEZERO',
  description:
    'GATEZERO is a booking desk and management agency for underground electronic artists: vetted roster, contracted dates, one invoice, thirty-day payouts, rights in writing.',
  path: '/about',
});

const principles = [
  {
    code: 'GZ_P01',
    title: 'The roster is vetted, not scraped',
    body: 'Artists are checked on recorded sets, draw and ticket history before listing. Inflated numbers are the most common reason an application is declined, however good the mix is.',
  },
  {
    code: 'GZ_P02',
    title: 'Commission is disclosed in writing',
    body: 'Every invoice itemises artist fees, travel, rider and agency commission separately. Bookers always know what the artist was paid.',
  },
  {
    code: 'GZ_P03',
    title: 'Artists are paid in thirty days',
    body: 'Payout terms are contractual, tracked in the workspace and visible to the artist. Late payment is the fastest way to lose the good ones.',
  },
  {
    code: 'GZ_P04',
    title: 'We say no to dates that will not work',
    body: 'If a budget cannot carry the artist you want, you hear it before the announcement, not at the door.',
  },
];

const timeline = [
  { year: '2019', title: 'First night', body: 'A basement, a borrowed rig and a line-up run out of a group chat.' },
  { year: '2021', title: 'The desk', body: 'Promoters kept asking who to book. The desk became a full-time job.' },
  { year: '2023', title: 'The roster', body: 'Vetting formalised: draw data, ticket history and references, not follower counts.' },
  { year: '2025', title: 'The platform', body: 'Bookings, contracts, deliverables and payouts moved into one workspace.' },
  { year: '2026', title: 'Always on', body: 'Residency programmes for promoters and brands running regular programming.' },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'About', path: '/about' }]} />
          </div>
        </div>

        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-30" aria-hidden="true" />
          <div className="gz-container relative py-12 lg:py-16">
            <p className="gz-label-acid">GZ_ABOUT / LONDON</p>
            <h1 className="gz-display mt-5 max-w-4xl text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              AN AGENCY FOR
              <br />
              THE PEOPLE
              <br />
              IN THE <span className="text-acid">ROOM.</span>
            </h1>
            <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 lg:grid-cols-2">
              <p className="text-base leading-relaxed text-industrial sm:text-lg">
                {site.name} started as a night. It became a desk because promoters kept asking who
                to book and artists kept asking who would answer the email. Today we book, manage and
                run campaigns for underground electronic artists across the UK and EU.
              </p>
              <p className="text-base leading-relaxed text-industrial">
                We are not a directory and not a marketplace. We contract every artist, invoice every
                booker and pay on thirty-day terms — which means somebody is accountable when the
                date goes wrong.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-white/15">
          <div className="gz-container grid grid-cols-2 divide-white/15 sm:grid-cols-4 sm:divide-x">
            {[
              { code: 'GZ_A1', value: String(demoRoster.length).padStart(2, '0'), label: 'Artists on roster' },
              { code: 'GZ_A2', value: String(rosterGenres.length).padStart(2, '0'), label: 'Genres covered' },
              { code: 'GZ_A3', value: '02', label: 'Markets: UK + EU' },
              { code: 'GZ_A4', value: '30D', label: 'Artist payout terms' },
            ].map((s) => (
              <div key={s.code} className="border-b border-white/15 py-6 sm:border-b-0 sm:px-5 sm:first:pl-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-concrete">{s.code}</p>
                <p className="mt-2 font-sans text-3xl font-black leading-none tracking-[-0.03em] text-offwhite sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-industrial">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="gz-label-acid">GZ_PRINCIPLES</p>
              <h2 className="gz-h2 mt-3">Four rules we do not bend</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                These are not values on a wall. Each one is a clause in our contracts and a field in
                the workspace.
              </p>
              <div className="mt-6 border border-white/15 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_HQ</p>
                <p className="mt-3 text-sm leading-relaxed text-industrial">
                  {site.address}
                  <br />
                  <a href={`mailto:${site.email}`} className="mt-2 inline-block text-offwhite hover:text-acid">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {principles.map((p) => (
                <div key={p.code} className="grid grid-cols-[auto_1fr] gap-4 py-5">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-acid">{p.code}</span>
                  <div>
                    <h3 className="font-sans text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-industrial">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container">
            <p className="gz-label-acid">GZ_TIMELINE</p>
            <h2 className="gz-h2 mt-3">How the gate opened</h2>
            <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-5">
              {timeline.map((t) => (
                <div key={t.year} className="bg-void p-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-acid">{t.year}</p>
                  <p className="mt-3 font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                    {t.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-industrial">{t.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container">
            <h2 className="gz-h2 max-w-xl">
              What that means
              <br />
              <span className="text-concrete">on a Tuesday night.</span>
            </h2>
            <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {differentiators.map((d) => (
                <div key={d.code} className="bg-void p-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-acid">{d.code}</p>
                  <h3 className="mt-4 font-sans text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-industrial">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 bg-acid text-void">
          <div className="gz-container flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-display text-[clamp(1.75rem,4.5vw,3.25rem)]">
                COME THROUGH
                <br />
                THE GATE.
              </h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                BOOKINGS@GATEZERO.CO · EU + UK
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex h-12 items-center justify-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
              >
                Request a date
              </Link>
              <Link
                href="/artists/apply"
                className="inline-flex h-12 items-center justify-center border border-void/40 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:border-void"
              >
                Join the roster
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-white/15">
          <div className="gz-container grid grid-cols-2 divide-white/15 py-4 sm:grid-cols-4 sm:divide-x">
            {proofPoints.map((p) => (
              <p key={p.code} className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
                {p.value} — {p.label}
              </p>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'About', path: '/about' }])} />
    </>
  );
}
