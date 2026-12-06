import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { creatorPlan, creatorSteps, faqs, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'For creators: get paid brand work',
  description:
    'Join a vetted creator roster. Free to list, briefs matched to your niche, rates you agree to, contracts reviewed and payouts within 30 days of approval.',
  path: '/for-creators',
});

const creatorFaqs = [
  {
    question: 'What does it cost to join?',
    answer:
      'Nothing. Listing, receiving briefs and being paid are free for creators. The agency is paid by the brand, so commission never comes out of your fee.',
  },
  {
    question: 'How do briefs find me?',
    answer:
      'We match briefs to your niche, platform mix, audience size and rate range. You only see work that fits; you can decline anything without penalty.',
  },
  {
    question: 'Who negotiates my rate?',
    answer:
      'You set the range. We negotiate inside it and never agree a fee below your floor. Usage rights, exclusivity and paid amplification are priced separately.',
  },
  {
    question: 'When do I get paid?',
    answer:
      'Within 30 days of your deliverable being approved. Your dashboard shows the payout status for every campaign.',
  },
  {
    question: 'Do you check audience authenticity?',
    answer:
      'Yes — for everyone. It protects the roster: brands keep booking because the numbers hold up. Inflated follower counts are the most common reason an application is declined.',
  },
  {
    question: 'Do I have to post things I do not believe in?',
    answer:
      'No. You can decline any brief, and we will not push a claim you cannot substantiate. Disclosure is handled in the contract so you never have to guess.',
  },
];

export default function ForCreatorsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:py-24">
            <div>
              <span className="eyebrow">For creators</span>
              <h1 className="h1 mt-5">Make the content. Skip the chasing.</h1>
              <p className="lead mt-5 max-w-xl">
                We bring the briefs, negotiate inside your rate, review the contract and pay you
                within 30 days. You never pay to be on the roster.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/creators/apply"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white hover:bg-sky-700"
                >
                  Apply to the roster
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/creators/join"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-medium text-slate-700 hover:bg-slate-50"
                >
                  Create a creator account
                </Link>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-semibold text-slate-900">{creatorPlan.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{creatorPlan.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {creatorPlan.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                {creatorPlan.commissionNote}
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="h2">How the roster works</h2>
              <ol className="mt-8 space-y-6">
                {creatorSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <h3 className="h3">What we check on every application</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                {[
                  'Engagement quality against follower count, not just the ratio',
                  'Comment authenticity and repeat-commenter patterns',
                  'Follower growth history — no sudden purchased spikes',
                  'Content consistency and posting cadence over the last 90 days',
                  'Category conflicts and previous brand behaviour',
                  'Willingness to disclose paid partnerships clearly',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-slate-500">
                Declined applications can reapply after 90 days. We tell you what to fix.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="h2">Creator questions</h2>
              <p className="lead mt-3">
                Or email{' '}
                <a href={`mailto:${site.creatorEmail}`} className="font-semibold text-sky-700 hover:underline">
                  {site.creatorEmail}
                </a>
                .
              </p>
            </div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {creatorFaqs.map((faq) => (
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

        <section className="section">
          <div className="container-page rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to be on the roster?</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Applications are reviewed weekly. Tell us your niche, platforms and rate range — that is
              all we need to start.
            </p>
            <Link
              href="/creators/apply"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 hover:bg-slate-100"
            >
              Apply now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          faqSchema(creatorFaqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'For creators', path: '/for-creators' },
          ]),
          ...(faqs.length ? [] : []),
        ]}
      />
    </>
  );
}
