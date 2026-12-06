import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BriefForm } from '@/components/forms/brief-form';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { brandSteps, commission, site } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Send a campaign brief',
  description:
    'Tell us the goal, budget and platforms. You get a vetted creator shortlist with rates and audience data within two working days — free, with no minimum spend.',
  path: '/brief',
});

export default function BriefPage({ searchParams }: { searchParams: { creator?: string } }) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'Send a brief', path: '/brief' }]} />
          </div>
        </div>

        <section className="container-page grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr] lg:py-16">
          <div>
            <h1 className="h2">Send a brief</h1>
            <p className="lead mt-3">
              Five minutes now saves a week of creator outreach. We reply with a shortlist, not a
              sales deck.
            </p>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <BriefForm preselectedCreator={searchParams.creator} />
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {brandSteps.slice(0, 3).map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{step.title}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">No minimum spend</p>
              <p className="mt-1.5">
                Commission is {Math.round(commission.agency * 100)}% of creator spend and is
                itemised on the invoice. Creators are paid their quoted rate.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Prefer to talk?</p>
              <p className="mt-1.5">
                Book 15 minutes with a campaign manager, or email{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-sky-700 hover:underline">
                  {site.email}
                </a>
                .
              </p>
            </div>

            <ul className="space-y-2 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
              {[
                'Shortlist in 2 working days',
                'Transparent rates and itemised commission',
                'Content reviewed before publishing',
                'One consolidated invoice',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Send a brief', path: '/brief' },
        ])}
      />
    </>
  );
}
