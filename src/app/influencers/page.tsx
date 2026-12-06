import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { RosterFilters } from '@/components/creators/roster-filters';
import { demoRoster, rosterNiches, rosterPlatforms } from '@/lib/roster';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';

export const metadata: Metadata = pageMetadata({
  title: 'Creator roster — vetted influencers by niche and platform',
  description:
    'Browse vetted influencers by niche, platform, reach, engagement and rate. Filter by availability and send a brief to book creators through the agency.',
  path: '/influencers',
  keywords: ['influencer roster', 'vetted influencers', 'creator database UK', 'micro influencers'],
});

export default function InfluencersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-10">
            <BreadcrumbTrail items={[{ name: 'Home', path: '/' }, { name: 'Creators', path: '/influencers' }]} />
            <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h1 className="h2">The roster</h1>
                <p className="lead mt-2 max-w-2xl">
                  Every creator here has been screened for audience authenticity, engagement quality
                  and brand fit. Filter by niche, platform and reach — or send a brief and we will
                  shortlist for you.
                </p>
              </div>
              <Link
                href="/brief"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Get a tailored shortlist
              </Link>
            </div>
          </div>
        </div>

        <section className="section pt-8">
          <div className="container-page">
            <RosterFilters creators={demoRoster} niches={rosterNiches} platforms={rosterPlatforms} />

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Cannot find the right fit?',
                  body: 'The public roster is a sample of who we work with. Briefs get sourced against the full network.',
                  href: '/brief',
                  cta: 'Send a brief',
                },
                {
                  title: 'Want niche-specific picks?',
                  body: 'Browse creators by category with rates, formats and audience detail.',
                  href: `/niches/${rosterNiches[0].toLowerCase().replace(/\s+/g, '-')}`,
                  cta: 'Browse by niche',
                },
                {
                  title: 'Not sure what a post costs?',
                  body: 'Read how rate cards work, what usage rights add, and how to spot an inflated quote.',
                  href: '/resources/creator-rate-cards-explained',
                  cta: 'Read the guide',
                },
              ].map((card) => (
                <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="font-semibold text-slate-900">{card.title}</p>
                  <p className="mt-1.5 text-sm text-slate-600">{card.body}</p>
                  <Link href={card.href} className="mt-3 inline-block text-sm font-semibold text-sky-700 hover:text-sky-800">
                    {card.cta} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Creators', path: '/influencers' },
        ])}
      />
    </>
  );
}
