import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { RatePlanner } from '@/components/planner/rate-planner';
import { JsonLd } from '@/components/seo/json-ld';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { demoCreators, rosterPlatforms } from '@/lib/roster';
import { commission } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Campaign planner — build a creator mix and price it',
  description:
    'Pick creators, deliverables, usage rights and formats and see an indicative campaign budget live: creator fees, usage and 20% agency commission on one screen.',
  path: '/planner',
  keywords: ['influencer campaign budget calculator', 'creator rate estimator', 'influencer marketing costs UK'],
});

export default function PlannerPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Creators', path: '/creators' },
                { name: 'Planner', path: '/planner' },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-8 lg:py-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="gz-label-acid">GZ_PLANNER / INDICATIVE BUDGET</p>
                <h1 className="gz-display mt-3 text-[clamp(2.25rem,6.5vw,4.5rem)] text-offwhite">
                  PRICE
                  <br />
                  THE
                  <br />
                  MIX<span className="text-acid">.</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial sm:text-base">
                  Choose creators, deliverables, formats and usage. The estimate updates as you go, shows
                  exactly where every pound lands, and converts straight into a brief. No call required.
                </p>
              </div>
              <dl className="grid shrink-0 grid-cols-3 gap-px border border-white/15 bg-white/15">
                {[
                  ['NICHES', '12'],
                  ['PLATFORMS', String(rosterPlatforms.length)],
                  ['COMMISSION', `${commission.agency * 100}%`],
                ].map(([label, value]) => (
                  <div key={label} className="bg-void p-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-concrete">{label}</dt>
                    <dd className="mt-1 font-sans text-xl font-black leading-none tracking-[-0.02em] text-acid">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="gz-container py-8">
          <RatePlanner creators={demoCreators} />

          <div className="mt-10 border border-white/15">
            <div className="border-b border-white/15 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_HOW_WE_PRICE</span>
            </div>
            <div className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['01', 'Rate cards, not vibes', 'Every creator has a published per-deliverable range. The planner uses the mid-point.'],
                ['02', 'Extra assets', 'Each additional deliverable adds 30% of the first, or 60% for an integration.'],
                ['03', 'Usage rights', 'Paid media adds 15%, perpetual usage 25% of the creator fee. Quoted in writing.'],
                ['04', 'One invoice', `${commission.agency * 100}% commission is charged to the brand, itemised. Creators are paid in ${commission.paymentTerms} days.`],
              ].map(([code, title, body]) => (
                <div key={code} className="bg-void p-5">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-concrete">{code}</p>
                  <p className="mt-2 font-sans text-[13px] font-bold uppercase tracking-[-0.01em] text-offwhite">{title}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-industrial">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
            RATES ARE INDICATIVE UNTIL CONFIRMED IN WRITING ·{' '}
            <Link href="/pricing" className="text-acid hover:text-offwhite">
              see the full rate card
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Creators', path: '/creators' },
          { name: 'Planner', path: '/planner' },
        ])}
      />
    </>
  );
}
