import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { resources } from '@/lib/site';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Influencer marketing resources',
  description:
    'Practical guides for brand teams: campaign briefs, creator rate cards, fake-follower checks, disclosure rules and measuring influencer ROI.',
  path: '/resources',
});

export default function ResourcesPage() {
  const [featured, ...rest] = resources;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }]} />
          </div>
        </div>

        <section className="border-b border-slate-200">
          <div className="container-page py-12 lg:py-16">
            <h1 className="h2">Resources</h1>
            <p className="lead mt-3 max-w-2xl">
              Everything we wish brand teams knew before the first campaign. Written from live
              campaign experience, not theory.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-page">
            <article className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-7 lg:grid-cols-[1.3fr_1fr] lg:p-10">
              <div>
                <Badge variant="sky">{featured.category}</Badge>
                <h2 className="mt-4 text-2xl font-bold text-slate-900">{featured.title}</h2>
                <p className="mt-3 text-slate-600">{featured.description}</p>
                <p className="mt-4 text-sm text-slate-500">{featured.readTime} read</p>
                <Link
                  href={`/resources/${featured.slug}`}
                  className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Read the guide
                </Link>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Start here if</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• You are briefing an influencer campaign for the first time</li>
                  <li>• Finance keeps asking what the money bought</li>
                  <li>• You need a shortlist without a discovery call</li>
                </ul>
              </div>
            </article>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((resource) => (
                <article key={resource.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{resource.category}</Badge>
                    <span className="text-xs text-slate-500">{resource.readTime}</span>
                  </div>
                  <h2 className="mt-3 font-semibold text-slate-900">
                    <Link href={`/resources/${resource.slug}`} className="hover:text-sky-700">
                      {resource.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{resource.description}</p>
                  <Link href={`/resources/${resource.slug}`} className="mt-4 text-sm font-semibold text-sky-700 hover:text-sky-800">
                    Read →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-t border-slate-200 bg-slate-50">
          <div className="container-page flex flex-col items-start justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="h3">Want this applied to your campaign?</h2>
              <p className="mt-1.5 text-slate-600">Send a brief and we will use it as the starting point.</p>
            </div>
            <Link
              href="/brief"
              className="inline-flex shrink-0 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Send a brief
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Resources', path: '/resources' },
        ])}
      />
    </>
  );
}
