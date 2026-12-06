import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { artistPlan, artistSteps, faqs, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'For artists — representation, fees and 30-day payouts',
  description:
    'Get listed free, matched to dates that fit your sound, and paid within thirty days. Commission is charged to the booker — the fee is yours. No exclusivity required.',
  path: '/for-artists',
  keywords: ['DJ agency representation', 'artist management UK', 'get DJ bookings', 'music agency apply'],
});

const artistFaqs = faqs.filter((f) =>
  ['How do booking fees work?', 'How are artists vetted?', 'Is there lock-in?', 'Do you handle usage and sync rights?'].includes(f.question)
);

const support = [
  { code: 'GZ_S1', title: 'Rate setting', body: 'We tell you what your draw supports, honestly, including when it is less than you hoped.' },
  { code: 'GZ_S2', title: 'Contract review', body: 'Every contract is reviewed before you sign it. Exclusivity and radius clauses get flagged.' },
  { code: 'GZ_S3', title: 'Release strategy', body: 'Release calendar and label liaison, timed around the dates you already have.' },
  { code: 'GZ_S4', title: 'Press and assets', body: 'Portraits, set capture and press kit, so promoters can sell the date properly.' },
  { code: 'GZ_S5', title: 'Payout tracking', body: 'Every booking shows payout status in the workspace. No chasing anyone on WhatsApp.' },
  { code: 'GZ_S6', title: 'Brand work, on your terms', body: 'Campaigns come through the desk with the usage, fee and disclosure agreed up front.' },
];

export default function ForArtistsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[{ name: 'GATEZERO', path: '/' }, { name: 'For artists', path: '/for-artists' }]}
            />
          </div>
        </div>

        <section className="relative overflow-hidden border-b border-white/15">
          <div className="pointer-events-none absolute inset-0 gz-grid-lines opacity-30" aria-hidden="true" />
          <div className="gz-container relative grid gap-10 py-12 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:py-16">
            <div>
              <p className="gz-label-acid">GZ_FOR_ARTISTS / DJS · PRODUCERS · LIVE ACTS</p>
              <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
                THE FEE
                <br />
                IS
                <br />
                <span className="text-acid">YOURS.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-industrial sm:text-lg">
                Listing is free. Commission is charged to the booker, never deducted from your fee.
                You approve every date before it is confirmed, and you are paid within thirty days.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/artists/apply"
                  className="group inline-flex h-14 items-center justify-between gap-8 border border-acid bg-acid px-6 font-mono text-xs uppercase tracking-[0.18em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                >
                  Apply to the roster
                  <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </Link>
                <Link
                  href="/roster"
                  className="inline-flex h-14 items-center justify-center border border-white/30 px-6 font-mono text-xs uppercase tracking-[0.18em] text-offwhite transition-colors duration-fast hover:border-acid hover:text-acid"
                >
                  See who is on it
                </Link>
              </div>
            </div>

            <div className="border border-acid/50 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_ARTIST_TERMS</p>
              <ul className="mt-4 space-y-2.5">
                {artistPlan.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[13px] leading-relaxed text-industrial">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/15 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-offwhite">
                {artistPlan.commissionNote}
              </p>
            </div>
          </div>
        </section>

        <section className="gz-section">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="gz-label-acid">GZ_REPRESENTATION</p>
              <h2 className="gz-h2 mt-3">
                What happens
                <br />
                after you apply
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                Applications are reviewed weekly. Everyone gets a real reply, including a no — with
                the reason.
              </p>
            </div>

            <ol className="border-t border-white/15">
              {artistSteps.map((step, i) => (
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
            <p className="gz-label-acid">GZ_SUPPORT</p>
            <h2 className="gz-h2 mt-3 max-w-lg">What the desk does for you</h2>
            <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
              {support.map((s) => (
                <div key={s.code} className="bg-void p-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-acid">{s.code}</p>
                  <h3 className="mt-4 font-sans text-base font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-industrial">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="gz-section scroll-mt-20">
          <div className="gz-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="gz-label-acid">GZ_FAQ / ARTISTS</p>
              <h2 className="gz-h2 mt-3">Straight answers</h2>
              <p className="mt-4 text-sm leading-relaxed text-industrial">
                Anything else, email{' '}
                <a href={`mailto:${site.creatorEmail}`} className="gz-link-underline text-offwhite">
                  {site.creatorEmail}
                </a>
                . A human replies.
              </p>
            </div>
            <div className="border-t border-white/15">
              {artistFaqs.map((f, i) => (
                <details key={f.question} className="group border-b border-white/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4">
                    <span className="flex gap-3">
                      <span className="font-mono text-[10px] leading-5 tracking-[0.14em] text-concrete">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-sans text-base font-semibold leading-snug text-offwhite group-hover:text-acid">
                        {f.question}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-base leading-5 text-acid transition-transform duration-fast group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pl-9 pr-8 text-sm leading-relaxed text-industrial">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/15 bg-acid text-void">
          <div className="gz-container flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-display text-[clamp(1.75rem,4.5vw,3.25rem)]">
                IF THE ROOM
                <br />
                SHOULD KNOW YOUR NAME.
              </h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                FREE TO APPLY · NO EXCLUSIVITY · REVIEWED WEEKLY
              </p>
            </div>
            <Link
              href="/artists/apply"
              className="inline-flex h-12 shrink-0 items-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
            >
              Apply now ↗
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'For artists', path: '/for-artists' }]),
          faqSchema(artistFaqs),
        ]}
      />
    </>
  );
}
