import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { CreatorCard } from '@/components/creators/creator-card';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoCreators, platformContent, rosterPlatforms } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount } from '@/lib/utils';

type Params = { params: { platform: string } };

const platformFromSlug = (slug: string) =>
  rosterPlatforms.find((p) => p.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug);

export function generateStaticParams() {
  return rosterPlatforms.map((p) => ({ platform: p.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));
}

export function generateMetadata({ params }: Params): Metadata {
  const platform = platformFromSlug(params.platform);
  if (!platform) {
    return pageMetadata({ title: 'Platform not found', description: '', path: '/creators', noIndex: true });
  }
  const creators = demoCreators.filter((c) => c.platforms.some((p) => p.platform === platform));
  const reach = creators.reduce(
    (sum, c) => sum + (c.platforms.find((p) => p.platform === platform)?.followers ?? 0),
    0
  );
  return pageMetadata({
    title: `${platform} influencers — reach and formats`,
    description: `${creators.length} roster creators with ${formatCount(
      reach
    )} followers on ${platform}. See the formats that convert, or send a brief.`,
    path: `/platforms/${params.platform}`,
  });
}

export default function PlatformPage({ params }: Params) {
  const platform = platformFromSlug(params.platform);
  if (!platform) notFound();

  const creators = demoCreators.filter((c) => c.platforms.some((p) => p.platform === platform));
  const content = platformContent[platform];
  const reach = creators.reduce(
    (sum, c) => sum + (c.platforms.find((p) => p.platform === platform)?.followers ?? 0),
    0
  );
  const engagement =
    creators.reduce((s, c) => s + (c.platforms.find((p) => p.platform === platform)?.engagement ?? 0), 0) /
    Math.max(creators.length, 1);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Creators', path: '/creators' },
                { name: platform, path: `/platforms/${params.platform}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-10 lg:py-14">
            <p className="gz-label-acid">GZ_PLATFORM / {String(creators.length).padStart(2, '0')} CREATORS</p>
            <h1 className="gz-display mt-4 text-[clamp(2.5rem,8vw,5.5rem)] text-offwhite">
              {platform.toUpperCase()}
              <span className="text-acid">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">{content?.intro}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {(content?.formats ?? []).map((f) => (
                <span key={f} className="border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                  {f}
                </span>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
              {[
                ['CREATORS', String(creators.length).padStart(2, '0')],
                ['FOLLOWERS', formatCount(reach)],
                ['FORMATS', String(content?.formats.length ?? 0).padStart(2, '0')],
                ['AVG ENGAGEMENT', `${engagement.toFixed(1)}%`],
              ].map(([label, value]) => (
                <div key={label} className="bg-void p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{label}</dt>
                  <dd className="mt-1.5 font-sans text-xl font-black tracking-[-0.02em] text-offwhite">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="gz-label-acid">GZ_CREATORS_ON_{platform.toUpperCase().replace(/[^A-Z]/g, '_')}</h2>
            <div className="mt-4 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              {creators.map((creator) => (
                <div key={creator.id} className="bg-void">
                  <CreatorCard creator={creator} />
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-white/15 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_OTHER_PLATFORMS</p>
              <ul className="mt-3 space-y-1.5">
                {rosterPlatforms
                  .filter((p) => p !== platform)
                  .map((p) => (
                    <li key={p}>
                      <Link
                        href={`/platforms/${p.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial hover:text-acid"
                      >
                        {p}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="border border-acid bg-acid p-5 text-void">
              <p className="font-sans text-base font-black uppercase tracking-[-0.01em]">
                Need {platform} assets?
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
                Our UGC studio produces creator-made video and stills you own outright, licensed and
                delivered ready for paid social.
              </p>
              <Link
                href="/services#ugc"
                className="mt-4 inline-flex h-11 items-center border border-void bg-void px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
              >
                UGC studio ↗
              </Link>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Creators', path: '/creators' },
          { name: platform, path: `/platforms/${params.platform}` },
        ])}
      />
    </>
  );
}
