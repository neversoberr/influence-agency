import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Marquee } from '@/components/site/marquee';
import { RosterFilters } from '@/components/creators/roster-filters';
import { CompareTray } from '@/components/creators/compare-tray';
import { demoCreators, rosterNiches, rosterPlatforms } from '@/lib/roster';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { marqueeWords } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Creator roster — vetted influencers by niche and platform',
  description:
    'Browse the GATEZERO roster: vetted creators across beauty, fashion, fitness, gaming, tech and more. Filter by niche, platform, audience size and rate, then send a brief.',
  path: '/creators',
  keywords: ['influencer roster', 'vetted creators', 'influencer agency UK', 'creator marketing'],
});

export default function CreatorsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-white/15">
          <div className="gz-container py-8">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Creators', path: '/creators' }]} />
            <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="gz-label-acid">GZ_ROSTER / {String(demoCreators.length).padStart(2, '0')} CREATORS</p>
                <h1 className="gz-display mt-3 text-[clamp(2.5rem,7vw,5rem)] text-offwhite">
                  THE
                  <br />
                  ROSTER<span className="text-acid">.</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial sm:text-base">
                  Every creator here has been vetted for audience authenticity, content quality and
                  reliability. Filter by niche, platform, rate and audience, add creators to a
                  shortlist, compare them side by side — or send a brief and we will do it for you.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/shortlist"
                  className="inline-flex h-12 items-center justify-center gap-2 border border-white/30 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-offwhite transition-colors duration-fast hover:border-acid hover:text-acid"
                >
                  My shortlist
                </Link>
                <Link
                  href="/brief"
                  className="inline-flex h-12 items-center justify-center gap-3 border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
                >
                  Send a brief ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="gz-container py-8">
          <RosterFilters creators={demoCreators} niches={rosterNiches} platforms={rosterPlatforms} />
          <CompareTray creators={demoCreators} />

          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
            {[
              {
                code: 'GZ_N01',
                title: 'Cannot find the fit?',
                body: 'The public roster is a sample. Briefs are sourced against the wider network.',
                href: '/brief',
                cta: 'Send a brief',
              },
              {
                code: 'GZ_N02',
                title: 'Browse by niche',
                body: 'Niche pages with audience data, rates and briefing notes for each category.',
                href: '/niches/beauty',
                cta: 'Open niches',
              },
              {
                code: 'GZ_N03',
                title: 'What does a post cost?',
                body: 'How rate cards work, what usage and exclusivity add, how to spot an inflated quote.',
                href: '/resources/creator-rate-cards',
                cta: 'Read the guide',
              },
            ].map((card) => (
              <div key={card.code} className="bg-void p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-concrete">{card.code}</p>
                <p className="mt-3 font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                  {card.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-industrial">{card.body}</p>
                <Link href={card.href} className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-acid hover:text-offwhite">
                  {card.cta} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <Marquee items={marqueeWords} ariaLabel="GATEZERO roster keywords" reverse />
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Creators', path: '/creators' },
        ])}
      />
    </>
  );
}
