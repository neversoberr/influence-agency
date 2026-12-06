import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { CreatorCard } from '@/components/creators/creator-card';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoCreators, nicheContent, rosterNiches } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';
import { formatCount, formatMoney } from '@/lib/utils';

type Params = { params: { niche: string } };

const slugOf = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const nicheFromSlug = (slug: string) => rosterNiches.find((n) => slugOf(n) === slug);

export function generateStaticParams() {
  return rosterNiches.map((n) => ({ niche: slugOf(n) }));
}

export function generateMetadata({ params }: Params): Metadata {
  const niche = nicheFromSlug(params.niche);
  if (!niche) {
    return pageMetadata({ title: 'Niche not found', description: '', path: '/creators', noIndex: true });
  }
  const creators = demoCreators.filter((c) => c.niche === niche);
  const reach = creators.reduce((s, c) => s + c.followers, 0);
  return pageMetadata({
    title: `${niche} influencers for hire — roster & rates`,
    description: `${creators.length} vetted ${niche.toLowerCase()} creators with ${formatCount(
      reach
    )} combined audience. See rates, platforms and audience data, or send a brief for a shortlist in 48 hours.`,
    path: `/niches/${params.niche}`,
    keywords: [`${niche.toLowerCase()} influencers`, `${niche.toLowerCase()} influencer agency`, `hire ${niche.toLowerCase()} creators`],
  });
}

export default function NichePage({ params }: Params) {
  const niche = nicheFromSlug(params.niche);
  if (!niche) notFound();

  const creators = demoCreators.filter((c) => c.niche === niche);
  const content = nicheContent[niche];
  const reach = creators.reduce((s, c) => s + c.followers, 0);
  const rateFrom = creators.length ? Math.min(...creators.map((c) => c.rateMin)) : 0;
  const avgEngagement = creators.length
    ? creators.reduce((s, c) => s + c.engagement, 0) / creators.length
    : 0;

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
                { name: niche, path: `/niches/${params.niche}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-10 lg:py-14">
            <p className="gz-label-acid">GZ_NICHE / {String(creators.length).padStart(2, '0')} CREATORS</p>
            <h1 className="gz-display mt-4 text-[clamp(2.5rem,8vw,5.5rem)] text-offwhite">
              {niche.toUpperCase()}
              <span className="text-acid">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-industrial sm:text-lg">{content?.intro}</p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
              {[
                ['CREATORS', String(creators.length).padStart(2, '0')],
                ['COMBINED REACH', formatCount(reach)],
                ['RATE FROM', formatMoney(rateFrom)],
                ['AVG ENGAGEMENT', `${avgEngagement.toFixed(1)}%`],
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
            <h2 className="gz-label-acid">GZ_ON_THE_ROSTER</h2>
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
              <h2 className="font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                Why {niche.toLowerCase()} converts
              </h2>
              <ul className="mt-3 space-y-2.5">
                {(content?.why ?? []).map((item) => (
                  <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-industrial">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-acid bg-acid p-5 text-void">
              <p className="font-sans text-base font-black uppercase tracking-[-0.01em]">Want the full shortlist?</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-void/80">
                The public roster is a sample. Send a brief and we source against the wider network.
              </p>
              <Link
                href={`/brief?niche=${params.niche}`}
                className="mt-4 inline-flex h-11 items-center gap-2 border border-void bg-void px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-acid transition-colors hover:bg-transparent hover:text-void"
              >
                Send a brief ↗
              </Link>
            </div>

            <div className="border border-white/15 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_OTHER_NICHES</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {rosterNiches
                  .filter((n) => n !== niche)
                  .map((n) => (
                    <li key={n}>
                      <Link href={`/niches/${slugOf(n)}`} className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial hover:text-acid">
                        {n}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-t border-white/15">
          <div className="gz-container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="gz-h3">Planning a {niche.toLowerCase()} campaign?</h2>
              <p className="mt-1.5 text-sm text-industrial">
                Email{' '}
                <a href={`mailto:${site.email}`} className="gz-link-underline text-offwhite">
                  {site.email}
                </a>{' '}
                with objective, budget and timing — we will tell you what is realistic.
              </p>
            </div>
            <Link
              href="/brief"
              className="inline-flex h-12 shrink-0 items-center border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-void hover:text-acid"
            >
              Send the brief
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Creators', path: '/creators' },
          { name: niche, path: `/niches/${params.niche}` },
        ])}
      />
    </>
  );
}
