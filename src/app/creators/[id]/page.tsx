import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Marquee } from '@/components/site/marquee';
import { Badge } from '@/components/ui/badge';
import { ShortlistToggle } from '@/components/shortlist/shortlist-toggle';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { demoCreators, getDemoCreator } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata, profileSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { formatCount, formatMoney } from '@/lib/utils';
import { site } from '@/lib/site';

type Params = { params: { id: string } };

export function generateStaticParams() {
  return demoCreators.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const creator = getDemoCreator(params.id);
  if (!creator) {
    return pageMetadata({ title: 'Creator not found', description: '', path: '/creators', noIndex: true });
  }
  return pageMetadata({
    title: `${creator.name} — ${creator.niche} creator, ${creator.city}`,
    description: `${creator.headline}. ${formatCount(creator.followers)} followers across ${creator.platforms.length} platforms, rates from ${formatMoney(
      creator.rateMin
    )} per post. Booked through GATEZERO with contract, usage rights and 30-day payouts.`,
    path: `/creators/${creator.id}`,
  });
}

export default function CreatorProfilePage({ params }: Params) {
  const creator = getDemoCreator(params.id);
  if (!creator) notFound();

  const related = demoCreators.filter((c) => c.id !== creator.id && c.niche === creator.niche).slice(0, 3);
  const fallback = demoCreators
    .filter((c) => c.id !== creator.id && !related.some((r) => r.id === c.id))
    .slice(0, 3 - related.length);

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
                { name: creator.name, path: `/creators/${creator.id}` },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container grid gap-8 py-8 lg:grid-cols-[1.5fr_1fr] lg:py-12">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-concrete">{creator.code}</span>
                <Badge variant={creator.availability ? 'success' : 'muted'}>
                  {creator.availability ? 'Available' : 'On hold'}
                </Badge>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{creator.niche}</span>
              </div>

              <h1 className="gz-display mt-5 text-[clamp(2.5rem,7.5vw,5.5rem)] text-offwhite">
                {creator.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-industrial">{creator.headline}</p>

              <dl className="mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
                {[
                  ['AUDIENCE', formatCount(creator.followers)],
                  ['ENGAGEMENT', `${creator.engagement}%`],
                  ['RATE / POST', `${formatMoney(creator.rateMin)}–${formatMoney(creator.rateMax)}`],
                  ['BASE', creator.city.split(',')[1]?.trim() ?? creator.city],
                ].map(([label, value]) => (
                  <div key={label} className="bg-void p-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">{label}</dt>
                    <dd className="mt-1.5 font-sans text-xl font-black leading-none tracking-[-0.02em] text-offwhite">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_BIO</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-industrial">{creator.bio}</p>
              </section>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_FORMATS</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {creator.highlights.map((h) => (
                    <li key={h} className="border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                      {h}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-10">
                <h2 className="gz-label-acid">GZ_PLATFORMS</h2>
                <div className="mt-3 overflow-hidden border border-white/15">
                  <table className="w-full text-left">
                    <thead className="border-b border-white/15">
                      <tr>
                        {['PLATFORM', 'HANDLE', 'AUDIENCE', 'ENGAGEMENT'].map((h) => (
                          <th key={h} className="px-4 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {creator.platforms.map((p) => (
                        <tr key={p.platform}>
                          <td className="px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[-0.01em] text-offwhite">
                            {p.platform}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-industrial">{p.handle}</td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-industrial">
                            {formatCount(p.followers)}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-industrial">{p.engagement}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mt-10 border border-white/15 bg-white/[0.02] p-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                  GZ_VETTING / HOW THIS CREATOR WAS CHECKED
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    'Audience authenticity and growth pattern',
                    'Engagement quality, not just volume',
                    'Content quality and brand fit',
                    'Past campaign reliability',
                    'Brand safety and conduct history',
                    'Disclosure record on paid content',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-industrial">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {(related.length > 0 || fallback.length > 0) && (
                <section className="mt-12">
                  <h2 className="gz-label-acid">GZ_ALSO_BRIEF</h2>
                  <div className="mt-3 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
                    {[...related, ...fallback].map((c) => (
                      <Link key={c.id} href={`/creators/${c.id}`} className="group bg-void p-4 transition-colors hover:bg-white/[0.04]">
                        <p className="font-mono text-[9px] tracking-[0.14em] text-concrete">{c.code}</p>
                        <p className="mt-2 font-sans text-base font-black uppercase tracking-[-0.02em] text-offwhite group-hover:text-acid">
                          {c.name}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
                          {c.niche} · {formatCount(c.followers)}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Brief panel */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 bg-acid px-4 py-2.5 text-void">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">GZ_BRIEF</span>
                  <span className="font-mono text-[10px] tracking-[0.1em]">01</span>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">RATE PER POST</p>
                  <p className="mt-2 font-sans text-3xl font-black leading-none tracking-[-0.03em] text-offwhite">
                    {formatMoney(creator.rateMin)}–{formatMoney(creator.rateMax)}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                    {[
                      'Usage and whitelisting quoted separately',
                      'Contract issued before content is made',
                      '30-day creator payout',
                      'Disclosure checked at review',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-industrial">
                        <span className="text-acid" aria-hidden="true">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ShortlistToggle
                    creatorId={creator.id}
                    creatorName={creator.name}
                    variant="full"
                    className="mb-2 w-full"
                  />
                  <Link
                    href={`/brief?creator=${creator.id}`}
                    className="group mt-5 flex h-12 items-center justify-between border border-acid bg-acid px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                  >
                    Brief {creator.name}
                    <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </Link>
                  <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
                    NO MINIMUM SPEND · COMMISSION CHARGED TO BRAND
                  </p>
                </div>
              </div>

              <div className="mt-3 border border-white/15 p-5">
                <p className="font-sans text-sm font-bold uppercase tracking-[-0.01em] text-offwhite">
                  Building a roster for a programme?
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-industrial">
                  Most always-on programmes run eight to twenty creators. Send one brief with budget
                  and cadence and we will build the pool.
                </p>
                <Link href="/planner" className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-acid hover:text-offwhite">
                  Price a creator mix →
                </Link>
              </div>

              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Campaign brief: ${creator.name}`)}`}
                className="mt-3 block border border-white/15 p-5 text-[13px] text-industrial transition-colors hover:border-acid/60 hover:text-offwhite"
              >
                Email the desk about {creator.name} →
              </a>
            </aside>
          </div>
        </section>

        <Marquee items={[creator.name, creator.niche, 'BRIEFS OPEN', creator.city.split(',')[0]]} ariaLabel="Creator keywords" />
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          profileSchema({
            name: creator.name,
            headline: creator.headline,
            bio: creator.bio,
            url: `${site.url}/creators/${creator.id}`,
            niche: creator.niche,
            platforms: creator.platforms,
          }),
          breadcrumbSchema([
            { name: 'GATEZERO', path: '/' },
            { name: 'Creators', path: '/creators' },
            { name: creator.name, path: `/creators/${creator.id}` },
          ]),
        ]}
      />
    </>
  );
}
