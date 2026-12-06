import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoRoster, getDemoCreator } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata, profileSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount, formatMoney, formatRate } from '@/lib/utils';
import { site } from '@/lib/site';

type Params = { params: { id: string } };

export function generateStaticParams() {
  return demoRoster.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const creator = getDemoCreator(params.id);
  if (!creator) return pageMetadata({ title: 'Creator not found', description: '', path: '/influencers', noIndex: true });
  return pageMetadata({
    title: `${creator.name} — ${creator.niche} creator`,
    description: `${creator.headline}. ${formatCount(creator.followers)} total reach across ${creator.platforms
      .map((p) => p.platform)
      .join(', ')}. Rates from ${formatMoney(creator.rateMin)} per post.`,
    path: `/influencers/${creator.id}`,
  });
}

export default function CreatorProfilePage({ params }: Params) {
  const creator = getDemoCreator(params.id);
  if (!creator) notFound();

  const related = demoRoster.filter((c) => c.id !== creator.id && c.niche === creator.niche).slice(0, 3);
  const fallbackRelated = demoRoster
    .filter((c) => c.id !== creator.id && !related.some((r) => r.id === c.id))
    .slice(0, 3 - related.length);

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
                { name: creator.name, path: `/influencers/${creator.id}` },
              ]}
            />
          </div>
        </div>

        <section className="container-page grid gap-10 py-10 lg:grid-cols-[1.6fr_1fr] lg:py-14">
          <div>
            <div className="flex flex-wrap items-start gap-5">
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 text-2xl font-bold text-sky-800">
                {creator.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900">{creator.name}</h1>
                  {creator.availability ? (
                    <Badge variant="success">Available</Badge>
                  ) : (
                    <Badge variant="warning">Currently booked</Badge>
                  )}
                </div>
                <p className="mt-1 text-slate-600">
                  {creator.niche} · {creator.location}
                </p>
                <p className="mt-3 text-lg text-slate-700">{creator.headline}</p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Total reach', value: formatCount(creator.followers) },
                { label: 'Avg engagement', value: `${creator.engagement}%` },
                { label: 'Rate per post', value: formatRate(creator.rateMin, creator.rateMax) },
                { label: 'Platforms', value: String(creator.platforms.length) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <dt className="text-xs text-slate-500">{stat.label}</dt>
                  <dd className="mt-1 text-lg font-bold text-slate-900">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <section className="mt-10">
              <h2 className="h3">About</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{creator.bio}</p>
              <p className="mt-3 text-sm text-slate-600">
                <strong className="text-slate-900">Audience:</strong> {creator.audience}
              </p>
            </section>

            <section className="mt-10">
              <h2 className="h3">Platforms</h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Platform</th>
                      <th className="px-4 py-3 font-medium">Handle</th>
                      <th className="px-4 py-3 font-medium">Followers</th>
                      <th className="px-4 py-3 font-medium">Engagement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {creator.platforms.map((p) => (
                      <tr key={p.platform}>
                        <td className="px-4 py-3 font-medium text-slate-900">{p.platform}</td>
                        <td className="px-4 py-3 text-slate-600">{p.handle}</td>
                        <td className="px-4 py-3 text-slate-600">{formatCount(p.followers)}</td>
                        <td className="px-4 py-3 text-slate-600">{p.engagement}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="h3">Formats</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {creator.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700">
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                How this creator was vetted
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                {[
                  'Engagement quality against follower count',
                  'Comment authenticity reviewed',
                  'Follower growth history checked',
                  '90-day posting cadence reviewed',
                  'Category conflicts screened',
                  'Disclosure compliance confirmed',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {related.length + fallbackRelated.length > 0 && (
              <section className="mt-12">
                <h2 className="h3">Similar creators</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[...related, ...fallbackRelated].map((c) => (
                    <Link
                      key={c.id}
                      href={`/influencers/${c.id}`}
                      className="rounded-xl border border-slate-200 bg-white p-4 hover:border-sky-300"
                    >
                      <p className="font-semibold text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">
                        {c.niche} · {formatCount(c.followers)}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Booking sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Book this creator</p>
              <p className="mt-3 text-2xl font-bold text-slate-900">
                {formatRate(creator.rateMin, creator.rateMax)}
                <span className="ml-1 text-sm font-normal text-slate-500">/ post</span>
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Usage rights and amplification quoted separately</li>
                <li>Contract handled by the agency</li>
                <li>Payout within 30 days of approval</li>
              </ul>
              <Link
                href={`/brief?creator=${creator.id}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Request this creator
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center text-xs text-slate-500">
                No minimum spend on self-serve. Commission is charged to the brand.
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Need a mix?</p>
              <p className="mt-1.5">
                Most campaigns run 4–6 creators. Send one brief with your budget and we will build
                the mix.
              </p>
              <Link href="/brief" className="mt-3 inline-block text-sm font-semibold text-sky-700 hover:text-sky-800">
                Get a shortlist →
              </Link>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 p-5 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Questions about this creator?</p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${creator.name}`)}`}
                className="mt-2 inline-block text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                {site.email}
              </a>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          profileSchema({
            name: creator.name,
            headline: creator.headline,
            bio: creator.bio,
            url: `${site.url}/influencers/${creator.id}`,
            niche: creator.niche,
            followers: creator.followers,
            platforms: creator.platforms,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Creators', path: '/influencers' },
            { name: creator.name, path: `/influencers/${creator.id}` },
          ]),
        ]}
      />
    </>
  );
}
