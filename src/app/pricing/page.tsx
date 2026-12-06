import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { creatorPlan, commission, faqs, plans, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata, productSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Rates — plans, commission and creator payouts',
  description:
    'Transparent rates: free to browse and brief, £499 and £1,499 monthly plans for brands and agencies, 20% commission charged to the brand, creators paid in 30 days.',
  path: '/pricing',
  keywords: ['influencer agency fees', 'creator commission', 'influencer marketing pricing'],
});

const feeRows = [
  ['Creator fee', 'Agreed per deliverable with the creator', 'Paid to the creator in full within 30 days'],
  ['Agency commission', '20% of creator fee', 'Charged to the brand, itemised on the invoice'],
  ['Usage rights', '10–25% of creator fee', 'Organic, paid media or perpetual — priced per term'],
  ['Paid amplification', '10–20% of creator fee', 'Whitelisting and media buying, quoted separately'],
  ['Plan fee', '£0 / £499 / £1,499 per month', 'Only where a monthly plan is in place'],
];

const included = [
  'Availability checks against the roster and wider network',
  'Rate negotiation within the creator floor and ceiling',
  'Contract drafting and issuance',
  'Usage, whitelisting and exclusivity terms',
  'Content review and revision handling',
  'Creator payout processing on 30-day terms',
  'One consolidated invoice per campaign',
  'Tracking links, promo codes and reporting',
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Rates', path: '/pricing' }]} />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-12 lg:py-16">
            <p className="gz-label-acid">GZ_RATES / NO SURPRISES</p>
            <h1 className="gz-display mt-5 max-w-3xl text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
              THE PRICE
              <br />
              IS ON
              <br />
              THE <span className="text-acid">WALL.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">
              {commission.agency * 100}% commission, charged to the brand. Creators are never charged
              a listing fee and commission is never taken out of their fee. No minimum spend.
            </p>
          </div>
        </section>

        {/* Plans */}
        <section className="gz-container py-10 lg:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="gz-label-acid">GZ_PLANS / 03</p>
              <h2 className="gz-h2 mt-3">Brand plans</h2>
            </div>
            <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-concrete">
              Monthly plans, cancel with 30 days notice. Campaign commission applies on every plan.
            </p>
          </div>

          <div className="mt-8 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.slug}
                className={plan.highlight ? 'relative bg-acid p-6 text-void sm:p-7' : 'flex flex-col bg-void p-6 sm:p-7'}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${plan.highlight ? 'text-void/70' : 'text-concrete'}`}>
                    {plan.code}
                  </span>
                  {plan.highlight && (
                    <span className="border border-void/30 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em]">
                      RECOMMENDED
                    </span>
                  )}
                </div>
                <h3 className="mt-5 font-sans text-2xl font-black uppercase tracking-[-0.02em]">{plan.name}</h3>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="font-sans text-5xl font-black leading-none tracking-[-0.04em]">{plan.priceLabel}</span>
                  <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${plan.highlight ? 'text-void/70' : 'text-concrete'}`}>
                    {plan.cadence}
                  </span>
                </p>
                <p className={`mt-4 text-sm leading-relaxed ${plan.highlight ? 'text-void/80' : 'text-industrial'}`}>
                  {plan.summary}
                </p>
                <p className={`mt-3 font-mono text-[10px] uppercase tracking-[0.14em] ${plan.highlight ? 'text-void/60' : 'text-concrete'}`}>
                  {plan.seats} {plan.seats === 1 ? 'USER' : 'USERS'}
                </p>
                <ul className="mt-5 flex-1 space-y-2 border-t border-current/15 pt-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13px] leading-snug">
                      <span className={plan.highlight ? 'text-void' : 'text-acid'}>▸</span>
                      <span className={plan.highlight ? 'text-void/90' : 'text-industrial'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-6 inline-flex h-12 items-center justify-center border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-fast ${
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
        </section>

        {/* Fee breakdown */}
        <section className="gz-container py-10 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="gz-label-acid">GZ_BREAKDOWN</p>
              <h2 className="gz-h2 mt-3">Where the money goes</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-industrial">
                Every quote has five lines. If a quote you receive does not, ask for it in writing
                before signing anything.
              </p>
            </div>
            <div className="overflow-x-auto border border-white/15">
              <table className="w-full text-left">
                <thead className="border-b border-white/15">
                  <tr>
                    {['LINE', 'RATE', 'NOTES'].map((h) => (
                      <th key={h} className="px-4 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {feeRows.map(([line, rate, notes]) => (
                    <tr key={line}>
                      <td className="px-4 py-4 font-sans text-sm font-bold uppercase tracking-[-0.01em] text-offwhite">{line}</td>
                      <td className="px-4 py-4 font-mono text-xs text-acid">{rate}</td>
                      <td className="px-4 py-4 text-[13px] leading-relaxed text-industrial">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Creators */}
        <section className="gz-container py-10 lg:py-14">
          <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-2">
            <div className="bg-void p-6 sm:p-8">
              <p className="gz-label-acid">GZ_CREATORS</p>
              <h2 className="gz-h2 mt-3">{creatorPlan.name}</h2>
              <p className="mt-4 text-sm leading-relaxed text-industrial">{creatorPlan.summary}</p>
              <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                {creatorPlan.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[13px] text-industrial">
                    <span className="text-acid">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-l-2 border-acid pl-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-offwhite">
                {creatorPlan.commissionNote}
              </p>
              <Link
                href="/creators/apply"
                className="mt-6 inline-flex h-12 items-center border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
              >
                Apply to the roster ↗
              </Link>
            </div>

            <div className="bg-void p-6 sm:p-8">
              <p className="gz-label-acid">GZ_ALWAYS_INCLUDED</p>
              <h2 className="gz-h2 mt-3">In every plan</h2>
              <ul className="mt-5 grid gap-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-industrial">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="gz-container py-10 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="gz-label-acid">GZ_FAQ / FEES</p>
              <h2 className="gz-h2 mt-3">Money questions</h2>
              <p className="mt-4 text-sm leading-relaxed text-industrial">
                Anything else, email{' '}
                <a href={`mailto:${site.email}`} className="gz-link-underline text-offwhite">
                  {site.email}
                </a>
                .
              </p>
            </div>
            <div className="border-t border-white/15">
              {faqs.slice(0, 5).map((f, i) => (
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
              <h2 className="gz-display text-[clamp(1.75rem,4.5vw,3.25rem)]">NOT SURE WHICH PLAN?</h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                START ON OPEN GATE. YOU CAN ALWAYS MOVE UP.
              </p>
            </div>
            <Link
              href="/brief"
              className="inline-flex h-12 shrink-0 items-center border border-void bg-void px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
            >
              Send a brief ↗
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          productSchema(plans.map((p) => ({ name: p.name, summary: p.summary, priceMonthly: p.priceMonthly }))),
          faqSchema(faqs.slice(0, 5)),
          breadcrumbSchema([{ name: 'GATEZERO', path: '/' }, { name: 'Rates', path: '/pricing' }]),
        ]}
      />
    </>
  );
}
