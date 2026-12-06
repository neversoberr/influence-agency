import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { ShortlistBoard } from '@/components/shortlist/shortlist-board';
import { pageMetadata } from '@/lib/seo';
import { demoCreators } from '@/lib/roster';
import { commission } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Your creator shortlist — estimate and send a brief',
  description:
    'Build a creator shortlist, compare rates and audience side by side, see an indicative campaign cost with commission, and convert it into a brief in one click.',
  path: '/shortlist',
  noIndex: true,
});

export default function ShortlistPage() {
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
                { name: 'Shortlist', path: '/shortlist' },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container grid gap-8 py-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-10">
            <div>
              <p className="gz-label-acid">GZ_SHORTLIST / WORKING DOCUMENT</p>
              <h1 className="gz-display mt-3 text-[clamp(2.25rem,6.5vw,4.5rem)] text-offwhite">
                THE
                <br />
                SHORT
                <br />
                LIST<span className="text-acid">.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial sm:text-base">
                Everything you add from the roster lands here. Rename the list per campaign, leave a
                note on each creator, see an indicative cost including our {commission.agency * 100}%
                commission, then convert the whole thing into a brief.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
              {[
                ['01', 'Add', 'Hit + on any creator in the roster.'],
                ['02', 'Compare', 'Metrics side by side, no guesswork.'],
                ['03', 'Estimate', 'Fees, usage and commission totalled.'],
                ['04', 'Brief', 'One click, prefilled and attached.'],
              ].map(([code, title, body]) => (
                <div key={code} className="bg-void p-3.5">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-acid">{code}</p>
                  <p className="mt-1.5 font-sans text-[12px] font-bold uppercase tracking-[-0.01em] text-offwhite">
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-industrial">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gz-container py-8">
          <ShortlistBoard creators={demoCreators} />

          <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
            {[
              {
                code: 'GZ_S01',
                title: 'Back to the roster',
                body: 'Filter by niche, platform, rate band and audience, then add more creators.',
                href: '/creators',
                cta: 'Browse creators',
              },
              {
                code: 'GZ_S02',
                title: 'Price it properly',
                body: 'What usage, whitelisting and exclusivity add to a creator rate card.',
                href: '/resources/creator-rate-cards',
                cta: 'Read the guide',
              },
              {
                code: 'GZ_S03',
                title: 'Send it anyway',
                body: 'No list? Send the objective and budget and we build the pool.',
                href: '/brief',
                cta: 'Send a brief',
              },
            ].map((card) => (
              <div key={card.code} className="bg-void p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-concrete">{card.code}</p>
                <p className="mt-3 font-sans text-base font-bold uppercase tracking-[-0.01em] text-offwhite">
                  {card.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-industrial">{card.body}</p>
                <Link
                  href={card.href}
                  className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-acid hover:text-offwhite"
                >
                  {card.cta} →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
