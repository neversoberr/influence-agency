import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import { brandSteps, proofPoints, services, site, testimonials } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'For brands: managed influencer campaigns',
  description:
    'Send one brief and get a vetted creator shortlist in 48 hours. We contract the creators, review the content, consolidate the invoice and report on performance.',
  path: '/for-brands',
});

const objections = [
  {
    q: '“My team can run this in-house.”',
    a: 'Then keep the strategy in-house and outsource the part that eats the week: creator outreach, rate negotiation, contracts, chasing live links and paying twenty people. Most brands keep control of the creative and hand us the operations.',
  },
  {
    q: '“Agencies are expensive.”',
    a: 'Commission is disclosed per campaign and sits on the brand side, so creator rates stay clean. Self-serve costs nothing monthly; you only pay when you book.',
  },
  {
    q: '“We already have creators we like.”',
    a: 'Nominate them in the brief. We vet, contract and manage them under the same terms as the roster, so you keep the relationship and lose the admin.',
  },
  {
    q: '“How do I know the audience is real?”',
    a: 'Audience authenticity is checked before a creator is listed: engagement-to-follower ratios, comment quality and follower growth patterns. Anyone inflating numbers does not make the roster.',
  },
];

export default function ForBrandsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
          <div className="container-page py-16 lg:py-24">
            <span className="eyebrow">For brands &amp; agencies</span>
            <h1 className="h1 mt-5 max-w-3xl">
              Run a campaign without becoming a creator management agency
            </h1>
            <p className="lead mt-5 max-w-2xl">
              You send one brief. We return a vetted shortlist, contract the creators, review the
              content, and send one invoice with a performance report attached.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/brief"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white hover:bg-sky-700"
              >
                Send a brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-medium text-slate-700 hover:bg-slate-50"
              >
                See pricing
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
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
              <h2 className="h2">What you actually get</h2>
              <p className="lead mt-3">
                Not a deck and a spreadsheet. A shortlist you can book, a campaign workspace you can
                log into, and a report your finance team will accept.
              </p>
              <ul className="mt-8 space-y-5">
                {services.map((service) => (
                  <li key={service.slug} className="flex gap-4">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
                    <div>
                      <p className="font-semibold text-slate-900">{service.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <h3 className="h3">The process, start to invoice</h3>
              <ol className="mt-6 space-y-6">
                {brandSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{step.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 rounded-xl bg-white p-4 text-sm text-slate-600">
                <strong className="text-slate-900">Typical timeline:</strong> brief to shortlist in
                48 hours, first content live in 7–14 days depending on review rounds.
              </div>
            </div>
          </div>
        </section>

        <section className="section border-y border-slate-200 bg-slate-50">
          <div className="container-page">
            <h2 className="h2">Objections we hear, answered</h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {objections.map((item) => (
                <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <p className="font-semibold text-slate-900">{item.q}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="h2">Sample feedback</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Placeholder quotes from sample engagements — replace with attributable customer
                  quotes before publishing.
                </p>
              </div>
              <Badge variant="warning">Placeholder</Badge>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.quote}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700"
                >
                  “{t.quote}”
                  <footer className="mt-4 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">{t.name}</span> · {t.role} ·{' '}
                    {t.company}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-t border-slate-200 bg-slate-950 text-white">
          <div className="container-page grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Send one brief. Get a real shortlist.
              </h2>
              <p className="mt-3 max-w-xl text-slate-300">
                Five minutes to fill in. If we cannot help, we will say so rather than send a deck.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/brief"
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-semibold text-slate-900 hover:bg-slate-100"
              >
                Start a brief
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3.5 font-medium text-white hover:bg-slate-800"
              >
                Email us
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'For brands', path: '/for-brands' },
        ])}
      />
    </>
  );
}
