import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { bookerSteps, differentiators, proofPoints, site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'For promoters, venues and brands — how booking works',
  description:
    'Send one request with date, capacity, budget and sound. Get a shortlist in 48 hours, a signed contract before announcement, and one consolidated invoice after the night.',
  path: '/for-bookers',
  keywords: ['promoter booking service', 'venue booking agency', 'warehouse event booking'],
});

const objections = [
  {
    q: '"We already have artists we use."',
    a: 'Keep them. Nominate them in the request and we vet, contract and manage them under the same terms — you still get one invoice and one point of contact.',
  },
  {
    q: '"We cannot afford an agency."',
    a: 'You are already paying an agency fee, it is just spread across nine artists and their managers. One contract, one invoice, one commission line is usually cheaper than the admin.',
  },
  {
    q: '"Our budget is too small."',
    a: 'There is no minimum. If the budget only carries one mid-tier artist, we will tell you that rather than send a shortlist you cannot afford.',
  },
  {
    q: '"What if the artist pulls out?"',
    a: 'The contract covers it, and we offer like-for-like substitutions from the roster. You are not left holding a room on a Friday.',
  },
];

export default function ForBookersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[{ name: 'GATEZERO', path: '/' }, { name: 'For bookers', path: '/for-bookers' }]}
            />
          </div>
        </div>

        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-30" aria-hidden="true" />
          <div className="gz-container relative grid gap-10 py-12 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:py-16">
            <div>
              <p className="gz-label-acid">GZ_FOR_BOOKERS / PROMOTERS · VENUES · BRANDS</p>
              <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
                ONE REQUEST.
                <br />
                ONE CONTRACT.
                <br />
                ONE <span className="text-acid">INVOICE.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-industrial sm:text-lg">
                You are running a night, not an artist liaison department. Send the date and we handle
                availability, fees, contracts, riders and travel — then invoice once.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/book"
                  className="group inline-flex h-14 items-center justify-between gap-8 border border-acid bg-acid px-6 font-mono text-xs uppercase tracking-[0.18em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                >
                  Request a date
                  <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex h-14 items-center justify-center border border-white/30 px-6 font-mono text-xs uppercase tracking-[0.18em] text-offwhite transition-colors duration-fast hover:border-acid hover:text-acid"
                >
                  See the rates
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-white/10 border border-white/15">
              {proofPoints.map((p) => (
                <div key={p.code} className="flex items-center justify-between gap-4 px-4 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-concrete">{p.label}</dt>
                  <dd className="font-sans text-2xl font-black leading-none text-acid">{p.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="gz-label-acid">GZ_PROCESS / 05 STEPS</p>
              <h2 className="gz-h2 mt-3">
                From email
                <br />
                to invoice
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                This is the actual sequence, not a marketing version of it. Step two is where most
                agencies lose a week; it takes us two days.
              </p>
            </div>

            <ol className="border-t border-white/15">
              {bookerSteps.map((step, i) => (
                <li key={step.code} className="grid grid-cols-[auto_1fr] gap-5 border-b border-white/15 py-5">
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-acid">{step.code}</span>
                    <span className="font-sans text-3xl font-black leading-none tracking-[-0.04em] text-white/15">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-industrial">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container">
            <p className="gz-label-acid">GZ_DIFFERENCE</p>
            <h2 className="gz-h2 mt-3 max-w-lg">What a booking desk does that a booking does not</h2>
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

        <section className="gz-section">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="gz-label-acid">GZ_OBJECTIONS</p>
              <h2 className="gz-h2 mt-3">The four things everyone asks</h2>
            </div>
            <div className="border-t border-white/15">
              {objections.map((o) => (
                <details key={o.q} className="group border-b border-white/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4">
                    <span className="font-sans text-base font-semibold leading-snug text-offwhite group-hover:text-acid">
                      {o.q}
                    </span>
                    <span className="shrink-0 font-mono text-base leading-5 text-acid transition-transform duration-fast group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-sm leading-relaxed text-industrial">{o.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 bg-acid text-void">
          <div className="gz-container flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-display text-[clamp(1.75rem,4.5vw,3.25rem)]">GOT A DATE?</h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                FIVE FIELDS, TWO MINUTES, REPLY IN TWO DAYS · {site.email.toUpperCase()}
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex h-12 shrink-0 items-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
            >
              Request a date ↗
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'For bookers', path: '/for-bookers' }])} />
    </>
  );
}
