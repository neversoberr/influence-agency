import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { differentiators, proofPoints, services, site } from '@/lib/site';
import { breadcrumbSchema, organizationSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'About the agency',
  description:
    'Influence Agency combines a talent agency with a campaign platform: vetted creators, managed campaigns, transparent commission and one consolidated invoice.',
  path: '/about',
});

const principles = [
  {
    title: 'The roster is vetted, not scraped',
    body: 'Creators are screened before listing. If the audience is inflated, they are not on the roster, however good the content looks.',
  },
  {
    title: 'Commission is disclosed in writing',
    body: 'Every invoice itemises creator fees and agency commission separately. Brands always know what the creators earned.',
  },
  {
    title: 'Creators are paid on time',
    body: 'Thirty-day payment terms, tracked in the dashboard. Late payment is the fastest way to lose the good creators.',
  },
  {
    title: 'We say no to briefs that will not work',
    body: 'If a budget cannot deliver the objective, you will hear it before the campaign, not in the post-mortem.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
          </div>
        </div>

        <section className="border-b border-slate-200">
          <div className="container-page py-14 lg:py-20">
            <span className="eyebrow">About</span>
            <h1 className="h1 mt-5 max-w-3xl">A talent agency that runs on software, not spreadsheets</h1>
            <p className="lead mt-5 max-w-2xl">
              {site.name} is a full-service influencer agency and a campaign workspace. Brands get a
              single partner from brief to invoice; creators get briefs, contracts and payouts without
              chasing anyone.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {proofPoints.map((p) => (
                <div key={p.label}>
                  <dt className="text-sm text-slate-500">{p.label}</dt>
                  <dd className="text-2xl font-bold text-slate-900">{p.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="h2">What we do</h2>
              <p className="lead mt-3">
                Six workstreams, one accountable partner. Take all six as a managed service, or take
                talent matching and run the rest yourself.
              </p>
              <ul className="mt-6 space-y-4">
                {services.map((s) => (
                  <li key={s.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <p className="font-semibold text-slate-900">{s.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{s.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="h2">How we work</h2>
              <div className="mt-6 space-y-4">
                {principles.map((p) => (
                  <div key={p.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="font-semibold text-slate-900">{p.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page">
            <h2 className="h2">Why one partner matters</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {differentiators.map((d) => (
                <div key={d.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="font-semibold text-slate-900">{d.title}</p>
                  <p className="mt-1.5 text-sm text-slate-600">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-slate-900 p-8 text-white">
              <h2 className="text-2xl font-bold">For brands</h2>
              <p className="mt-2 text-slate-300">
                Send a brief, get a shortlist in two working days, pay one invoice.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/brief" className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100">
                  Send a brief
                </Link>
                <Link
                  href="/for-brands"
                  className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
                >
                  How it works
                </Link>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="text-2xl font-bold text-slate-900">For creators</h2>
              <p className="mt-2 text-slate-600">
                Free to join, rates you set, payouts within 30 days of approval.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/creators/apply" className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700">
                  Apply to the roster
                </Link>
                <Link
                  href="/for-creators"
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Creator overview
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
    </>
  );
}
