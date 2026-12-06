import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { CreatorCard } from '@/components/creators/creator-card';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoRoster, platformContent, rosterPlatforms } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount } from '@/lib/utils';

type Params = { params: { platform: string } };

const slugToPlatform = (slug: string) =>
  rosterPlatforms.find((p) => p.toLowerCase() === slug.toLowerCase());

export function generateStaticParams() {
  return rosterPlatforms.map((p) => ({ platform: p.toLowerCase() }));
}

export function generateMetadata({ params }: Params): Metadata {
  const platform = slugToPlatform(params.platform);
  if (!platform) {
    return pageMetadata({ title: 'Platform not found', description: '', path: '/influencers', noIndex: true });
  }
  const creators = demoRoster.filter((c) => c.platforms.some((p) => p.platform === platform));
  const reach = creators.reduce(
    (sum, c) => sum + (c.platforms.find((p) => p.platform === platform)?.followers ?? 0),
    0
  );
  return pageMetadata({
    title: `${platform} influencers — creators, formats and rates`,
    description: `Hire vetted ${platform} creators: ${creators.length} on the roster with ${formatCount(
      reach
    )} followers on ${platform}. See formats, rates and audience data, or send a brief.`,
    path: `/platforms/${params.platform}`,
    keywords: [`${platform} influencers`, `${platform} influencer agency`, `hire ${platform} creators`],
  });
}

export default function PlatformPage({ params }: Params) {
  const platform = slugToPlatform(params.platform);
  if (!platform) notFound();

  const creators = demoRoster.filter((c) => c.platforms.some((p) => p.platform === platform));
  const content = platformContent[platform];
  const reach = creators.reduce(
    (sum, c) => sum + (c.platforms.find((p) => p.platform === platform)?.followers ?? 0),
    0
  );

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
                { name: platform, path: `/platforms/${params.platform}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-slate-200">
          <div className="container-page py-12 lg:py-16">
            <span className="eyebrow">{platform}</span>
            <h1 className="h2 mt-4 max-w-3xl">{platform} influencers, vetted and bookable</h1>
            <p className="lead mt-4 max-w-2xl">{content?.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {(content?.formats ?? []).map((f) => (
                <span key={f} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-page grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="h3">
                {creators.length} creators · {formatCount(reach)} followers on {platform}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {creators.map((c) => (
                  <CreatorCard key={c.id} creator={c} compact />
                ))}
              </div>
            </div>
            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-semibold text-slate-900">Other platforms</h2>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {rosterPlatforms
                    .filter((p) => p !== platform)
                    .map((p) => (
                      <li key={p}>
                        <Link href={`/platforms/${p.toLowerCase()}`} className="text-sky-700 hover:underline">
                          {p} influencers
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                <p className="font-semibold">Need a {platform} shortlist?</p>
                <p className="mt-1.5 text-sm text-slate-300">
                  Tell us the format and budget. Shortlists are returned within two working days.
                </p>
                <Link
                  href={`/brief?platform=${params.platform}`}
                  className="mt-4 inline-flex rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Send a brief
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Creators', path: '/influencers' },
          { name: platform, path: `/platforms/${params.platform}` },
        ])}
      />
    </>
  );
}
