import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { faqs, site } from '@/lib/site';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Frequently asked questions',
  description:
    'Pricing, timelines, contracts, vetting, measurement and compliance — answers to the questions we are asked most about influencer campaigns.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]} />
          </div>
        </div>

        <section className="border-b border-slate-200">
          <div className="container-page py-12 lg:py-16">
            <h1 className="h2">Frequently asked questions</h1>
            <p className="lead mt-3 max-w-2xl">
              If the answer is not here, email{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-sky-700 hover:underline">
                {site.email}
              </a>{' '}
              — a human replies, usually within one working day.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-page max-w-4xl">
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-slate-900">
                    {faq.question}
                    <span className="text-slate-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/brief"
                className="inline-flex justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Send a brief
              </Link>
              <Link
                href="/for-creators#faq"
                className="inline-flex justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Creator questions
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
        ]}
      />
    </>
  );
}
