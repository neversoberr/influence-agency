import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { ApplyForm } from '@/components/forms/apply-form';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { creatorSteps } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Apply to the creator roster',
  description:
    'Apply to join a vetted creator roster. Free to list, briefs matched to your niche, rates you set and payouts within 30 days. Applications reviewed weekly.',
  path: '/creators/apply',
});

export default function CreatorApplyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail
              items={[
                { name: 'Home', path: '/' },
                { name: 'For creators', path: '/for-creators' },
                { name: 'Apply', path: '/creators/apply' },
              ]}
            />
          </div>
        </div>

        <section className="container-page grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr] lg:py-16">
          <div>
            <h1 className="h2">Apply to the roster</h1>
            <p className="lead mt-3">
              Free to join, no exclusivity. Applications are reviewed weekly and we tell you the
              outcome either way.
            </p>
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <ApplyForm />
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">Review process</h2>
              <ol className="mt-4 space-y-4">
                {creatorSteps.slice(0, 3).map((step, i) => (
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
              <p className="font-semibold text-slate-900">What gets an application declined</p>
              <ul className="mt-2 space-y-1.5">
                <li>• Purchased or inflated followers</li>
                <li>• Engagement that does not match audience size</li>
                <li>• Fewer than 12 posts in the last 90 days</li>
                <li>• Unwillingness to disclose paid partnerships</li>
              </ul>
              <p className="mt-3 text-xs">You can reapply after 90 days.</p>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'For creators', path: '/for-creators' },
          { name: 'Apply', path: '/creators/apply' },
        ])}
      />
    </>
  );
}
