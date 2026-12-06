import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { ApplyForm } from '@/components/forms/apply-form';
import { demoRoster, rosterGenres, rosterPlatforms } from '@/lib/roster';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Apply to the roster',
  description:
    'Apply to join the GATEZERO roster. Free, non-exclusive, reviewed weekly. Tell us your genre, your draw and the set you would want booked.',
  path: '/artists/apply',
});

export default function ApplyPage() {
  const vetting = [
    'Recorded set archive reviewed in full',
    'Draw and ticket history checked with venues',
    'Audience authenticity assessed',
    'References from at least two promoters',
    'Rider and tech spec confirmed',
  ];

  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'For artists', path: '/for-artists' },
                { name: 'Apply', path: '/artists/apply' },
              ]}
            />
          </div>
        </div>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-[1fr_1.1fr] lg:py-14">
          <div>
            <p className="gz-label-acid">GZ_APPLY / OPEN</p>
            <h1 className="gz-display mt-4 text-[clamp(2.5rem,7vw,4.75rem)] text-offwhite">
              GET ON
              <br />
              THE
              <br />
              ROSTER<span className="text-acid">.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-industrial">
              Five minutes, no CV, no follower screenshots. Link the set you would want booked and
              tell us where you play.
            </p>

            <div className="mt-8 border border-white/15 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_VETTING</p>
              <ul className="mt-3 space-y-2">
                {vetting.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-industrial">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-acid" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-white/15 pt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-concrete">
                Current roster: {demoRoster.length} artists · {rosterGenres.length} genres · bookings open in EU + UK
              </p>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-industrial">
              Already have representation elsewhere? That is fine — this is non-exclusive. Read the{' '}
              <Link href="/legal/artist-terms" className="gz-link-underline text-offwhite">
                artist terms
              </Link>{' '}
              first, or email{' '}
              <a href={`mailto:${site.creatorEmail}`} className="gz-link-underline text-offwhite">
                {site.creatorEmail}
              </a>
              .
            </p>
          </div>

          <div className="border border-white/15">
            <div className="flex items-center justify-between border-b border-white/15 bg-acid px-5 py-3 text-void">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]">GZ_FORM / APPLICATION</span>
              <span className="font-mono text-[10px] tracking-[0.12em]">FREE</span>
            </div>
            <div className="p-5 sm:p-6">
              <ApplyForm genres={[...rosterGenres]} platforms={[...rosterPlatforms]} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'GATEZERO', path: '/' },
          { name: 'Apply', path: '/artists/apply' },
        ])}
      />
    </>
  );
}
