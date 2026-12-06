import Link from 'next/link';
import type { Metadata } from 'next';
import { Check, Minus } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import { commission, creatorPlan, plans, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata, productSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing',
  description:
    'Transparent influencer campaign pricing: free self-serve access, £499/month Managed with a dedicated campaign manager, £1,499/month Agency partner. Creators never pay to be listed.',
  path: '/pricing',
});

const comparison: { feature: string; values: (string | boolean)[] }[] = [
  { feature: 'Talent marketplace access', values: [true, true, true] },
  { feature: 'Briefs per month', values: ['2', 'Unlimited', 'Unlimited'] },
  { feature: 'Creator shortlist turnaround', values: ['48h', '48h', '24h priority'] },
  { feature: 'Dedicated campaign manager', values: [false, true, true] },
  { feature: 'Content review and revisions', values: ['Self-managed', '2 rounds', 'Unlimited rounds'] },
  { feature: 'Consolidated invoicing', values: ['Per campaign', 'Monthly', 'Monthly + PO support'] },
  { feature: 'Campaign reporting', values: ['Standard', '5 working days', '5 working days + dashboard'] },
  { feature: 'Seats included', values: ['1', '3', '10'] },
  { feature: 'Multi-brand workspaces', values: [false, false, true] },
  { feature: 'API and CSV export', values: [false, false, true] },
  { feature: 'Quarterly strategy review', values: [false, false, true] },
  { feature: 'Custom payment terms', values: [false, false, true] },
];

const pricingFaqs = [
  {
    question: 'Is commission included in the plan price?',
    answer: `No. Plan prices cover the platform and management. Agency commission is charged separately on creator spend and disclosed per campaign — our standard rate is ${Math.round(
      commission.agency * 100
    )}%, negotiable for always-on programmes.`,
  },
  {
    question: 'What counts as creator spend?',
    answer:
      'The fees paid to creators for deliverables. Usage rights, paid amplification and event costs are quoted separately and shown on the same invoice.',
  },
  {
    question: 'Is there a minimum campaign budget?',
    answer: 'No minimum on self-serve. Managed plans are designed for brands spending at least £5,000 a month on creators.',
  },
  {
    question: 'Can we cancel?',
    answer: 'Yes — monthly plans can be cancelled with 30 days notice. There is no annual lock-in unless you ask for one.',
  },
  {
    question: 'How are invoices paid?',
    answer: `Invoices are issued with ${commission.paymentTerms}-day terms and can be paid by card or bank transfer. Every invoice shows creator fees and commission as separate lines.`,
  },
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-page py-16 text-center lg:py-20">
            <span className="eyebrow">Pricing</span>
            <h1 className="h1 mx-auto mt-5 max-w-3xl">Pay for management, not for access</h1>
            <p className="lead mx-auto mt-5 max-w-2xl">
              Browsing the roster and sending a brief is free. Creator fees are paid to creators;
              commission is disclosed. Management is a flat monthly fee.
            </p>
          </div>
        </section>

        <section className="section pt-12">
          <div className="container-page grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.slug}
                className={`flex flex-col rounded-3xl border p-7 ${
                  plan.highlight
                    ? 'border-sky-300 bg-sky-50/40 shadow-md ring-1 ring-sky-200'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-slate-900">{plan.name}</h2>
                  {plan.highlight && <Badge variant="sky">Most popular</Badge>}
                </div>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">{plan.priceLabel}</span>
                  <span className="text-sm text-slate-500">{plan.cadence}</span>
                </p>
                <p className="mt-3 text-sm text-slate-600">{plan.summary}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-7 inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold ${
                    plan.highlight
                      ? 'bg-sky-600 text-white hover:bg-sky-700'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {plan.cta}
                </Link>
                <p className="mt-3 text-center text-xs text-slate-500">
                  {plan.seats} {plan.seats === 1 ? 'seat' : 'seats'} included
                </p>
              </div>
            ))}
          </div>
          <p className="container-page mt-8 text-center text-sm text-slate-500">
            Creator fees and {Math.round(commission.agency * 100)}% agency commission are billed
            separately and itemised on every invoice.
          </p>
        </section>

        <section className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page">
            <h2 className="h2">Compare plans</h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">Feature</th>
                    {plans.map((p) => (
                      <th key={p.slug} className="px-5 py-4 font-medium">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparison.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-5 py-3.5 font-medium text-slate-900">{row.feature}</td>
                      {row.values.map((value, i) => (
                        <td key={i} className="px-5 py-3.5 text-slate-600">
                          {typeof value === 'boolean' ? (
                            value ? (
                              <Check className="h-4 w-4 text-emerald-600" aria-label="Included" />
                            ) : (
                              <Minus className="h-4 w-4 text-slate-300" aria-label="Not included" />
                            )
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="h3">For creators: {creatorPlan.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{creatorPlan.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {creatorPlan.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href="/creators/apply"
                className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Apply to the roster
              </Link>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h2 className="h3">How a £10,000 creator budget breaks down</h2>
              <p className="mt-2 text-sm text-slate-600">
                Illustrative example showing how fees and commission are itemised.
              </p>
              <dl className="mt-5 divide-y divide-slate-200 text-sm">
                {[
                  ['Creator fees', '£10,000'],
                  [`Agency commission (${Math.round(commission.agency * 100)}%)`, '£2,000'],
                  ['Managed plan', '£499'],
                  ['Subtotal', '£12,499'],
                  ['VAT', 'Added where applicable'],
                ].map(([label, value], i) => (
                  <div key={label} className="flex justify-between py-2.5">
                    <dt className={i === 3 ? 'font-semibold text-slate-900' : 'text-slate-600'}>{label}</dt>
                    <dd className={i === 3 ? 'font-semibold text-slate-900' : 'text-slate-900'}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section border-t border-slate-200 bg-slate-50">
          <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="h2">Pricing questions</h2>
              <p className="lead mt-3">
                Anything else?{' '}
                <a href={`mailto:${site.email}`} className="font-semibold text-sky-700 hover:underline">
                  {site.email}
                </a>
              </p>
            </div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {pricingFaqs.map((faq) => (
                <details key={faq.question} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900">
                    {faq.question}
                    <span className="text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          productSchema(plans.map((p) => ({ name: p.name, summary: p.summary, priceMonthly: p.priceMonthly }))),
          faqSchema(pricingFaqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />
    </>
  );
}
