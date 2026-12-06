import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { CreatorCard } from '@/components/creators/creator-card';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoRoster, nicheContent, rosterNiches } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';
import { formatCount } from '@/lib/utils';

type Params = { params: { niche: string } };

const slugToNiche = (slug: string) =>
  rosterNiches.find((n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug);

export function generateStaticParams() {
  return rosterNiches.map((n) => ({ niche: n.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));
}

export function generateMetadata({ params }: Params): Metadata {
  const niche = slugToNiche(params.niche);
  if (!niche) {
    return pageMetadata({ title: 'Niche not found', description: '', path: '/influencers', noIndex: true });
  }
  const creators = demoRoster.filter((c) => c.niche === niche);
  const reach = creators.reduce((s, c) => s + c.followers, 0);
  return pageMetadata({
    title: `${niche} influencers — vetted creators and rates`,
    description: `${creators.length} vetted ${niche.toLowerCase()} creators with ${formatCount(
      reach
    )} combined reach. See rates, platforms and audience data, or send a brief for a tailored shortlist.`,
    path: `/niches/${params.niche}`,
    keywords: [`${niche.toLowerCase()} influencers`, `${niche.toLowerCase()} influencer agency`, `hire ${niche.toLowerCase()} creators`],
  });
}

export default function NichePage({ params }: Params) {
  const niche = slugToNiche(params.niche);
  if (!niche) notFound();

  const creators = demoRoster.filter((c) => c.niche === niche);
  const content = nicheContent[niche];
  const reach = creators.reduce((s, c) => s + c.followers, 0);
  const avgEngagement = creators.length
    ? Math.round((creators.reduce((s, c) => s + c.engagement, 0) / creators.length) * 10) / 10
    : 0;
  const minRate = creators.length ? Math.min(...creators.map((c) => c.rateMin)) : 0;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="container-page py-6">
            <BreadcrumbTrail
              items={[
                { name: 'Home', path: '/' },
                { name: 'Creators', path: '/influencers' },
                { name: niche, path: `/niches/${params.niche}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-slate-200">
          <div className="container-page py-12 lg:py-16">
            <span className="eyebrow">{niche}</span>
            <h1 className="h2 mt-4 max-w-3xl">{niche} influencers on the roster</h1>
            <p className="lead mt-4 max-w-2xl">{content?.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { label: 'Creators', value: String(creators.length) },
                { label: 'Combined reach', value: formatCount(reach) },
                { label: 'Avg engagement', value: `${avgEngagement}%` },
                { label: 'Rates from', value: `£${minRate.toLocaleString('en-GB')}` },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-slate-500">{s.label}</dt>
                  <dd className="text-2xl font-bold text-slate-900">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="h3">Creators in this niche</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {creators.map((c) => (
                  <CreatorCard key={c.id} creator={c} compact />
                ))}
              </div>
            </div>
            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-semibold text-slate-900">Why {niche.toLowerCase()} works</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                  {(content?.why ?? []).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                <p className="font-semibold">Want the full shortlist?</p>
                <p className="mt-1.5 text-sm text-slate-300">
                  The public roster is a sample. Send a brief and we will source against the wider
                  network.
                </p>
                <Link
                  href={`/brief?niche=${params.niche}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Send a brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">Other niches</p>
                <ul className="mt-2 space-y-1.5">
                  {rosterNiches
                    .filter((n) => n !== niche)
                    .slice(0, 6)
                    .map((n) => (
                      <li key={n}>
                        <Link
                          href={`/niches/${n.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          className="text-sky-700 hover:underline"
                        >
                          {n} influencers
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="section border-t border-slate-200 bg-slate-50">
          <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="h3">Planning a {niche.toLowerCase()} campaign?</h2>
              <p className="mt-1.5 text-slate-600">
                Email{' '}
                <a href={`mailto:${site.email}`} className="font-medium text-sky-700 hover:underline">
                  {site.email}
                </a>{' '}
                with your budget and timing — we will tell you what is realistic.
              </p>
            </div>
            <Link
              href="/brief"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Start a brief
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Creators', path: '/influencers' },
          { name: niche, path: `/niches/${params.niche}` },
        ])}
      />
    </>
  );
}
