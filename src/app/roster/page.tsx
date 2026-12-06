import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { Marquee } from '@/components/site/marquee';
import { RosterFilters } from '@/components/roster/roster-filters';
import { demoRoster, rosterGenres, rosterPlatforms } from '@/lib/roster';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { marqueeWords } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Roster — underground DJs, producers & live acts',
  description:
    'Browse the GATEZERO roster: vetted underground electronic artists by genre, platform, draw and fee. Filter by availability and request a date in 48 hours.',
  path: '/roster',
  keywords: ['underground DJ roster', 'hard techno DJs', 'book a DJ', 'electronic artist agency'],
});

export default function RosterPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="border-b border-white/15">
          <div className="gz-container py-8">
            <BreadcrumbTrail items={[{ name: 'GATEZERO', path: '/' }, { name: 'Roster', path: '/roster' }]} />
            <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="gz-label-acid">GZ_ROSTER / {String(demoRoster.length).padStart(2, '0')} ARTISTS</p>
                <h1 className="gz-display mt-3 text-[clamp(2.5rem,7vw,5rem)] text-offwhite">
                  THE
                  <br />
                  ROSTER<span className="text-acid">.</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial sm:text-base">
                  Every artist here has been vetted for sound, draw and professionalism. Filter by
                  genre, platform, draw and availability — or send a date and we will shortlist.
                </p>
              </div>
              <Link
                href="/book"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-3 border border-acid bg-acid px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
              >
                Request a date ↗
              </Link>
            </div>
          </div>
        </section>

        <section className="gz-container py-8">
          <RosterFilters artists={demoRoster} genres={rosterGenres} platforms={rosterPlatforms} />

          <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
            {[
              {
                code: 'GZ_N01',
                title: 'Cannot find the fit?',
                body: 'The public roster is a sample. Requests are sourced against the wider network.',
                href: '/book',
                cta: 'Send a date',
              },
              {
                code: 'GZ_N02',
                title: 'Browse by genre',
                body: 'Genre pages with draw data, fees and booking notes for each sound.',
                href: `/genres/${rosterGenres[0].toLowerCase().replace(/\s+/g, '-')}`,
                cta: 'Open genres',
              },
              {
                code: 'GZ_N03',
                title: 'What does a set cost?',
                body: 'How fee cards work, what travel and rider add, how to spot an inflated quote.',
                href: '/resources/artist-fee-cards',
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
          { name: 'Roster', path: '/roster' },
        ])}
      />
    </>
  );
}
