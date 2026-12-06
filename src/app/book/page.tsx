import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BookingForm } from '@/components/forms/booking-form';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { pageMetadata } from '@/lib/seo';
import { demoRoster, rosterGenres } from '@/lib/roster';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Request a date — booking desk',
  description:
    'Send a date, venue, budget and the sound you want. GATEZERO replies with an availability shortlist, fees and riders within two working days.',
  path: '/book',
});

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Request a date', path: '/book' },
              ]}
            />
          </div>
        </div>

        <section className="gz-container grid gap-10 py-10 lg:grid-cols-[1fr_1.15fr] lg:py-14">
          <div>
            <p className="gz-label-acid">GZ_BOOK / STEP 01</p>
            <h1 className="gz-display mt-4 text-[clamp(2.5rem,7vw,4.75rem)] text-offwhite">
              SEND
              <br />
              THE
              <br />
              DATE<span className="text-acid">.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-industrial">
              Five fields and we can work. No discovery call, no deck. You will get an availability
              shortlist with fees and riders within two working days.
            </p>

            <ul className="mt-8 border-t border-white/15">
              {[
                ['01', 'We check availability', 'Against the roster and the wider network, not just what is listed.'],
                ['02', 'You get fees and riders', 'Itemised by artist, with travel and tech spec noted.'],
                ['03', 'Contract and hold', 'One master agreement with us, artist contracts handled by us.'],
                ['04', 'Assets and aftercare', 'Announcement assets, set links and a single invoice after the date.'],
              ].map(([code, title, body]) => (
                <li key={code} className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/15 py-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-acid">{code}</span>
                  <div>
                    <p className="font-sans text-sm font-bold uppercase tracking-[-0.01em] text-offwhite">{title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-industrial">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-concrete">
              QUESTIONS BEFORE YOU SEND?{' '}
              <a href={`mailto:${site.email}`} className="text-acid hover:text-offwhite">
                {site.email}
              </a>
            </p>
          </div>

          <div className="border border-white/15">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FORM / BOOKING</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">2 MIN</span>
            </div>
            <div className="p-5 sm:p-6">
              <Suspense fallback={<p className="py-10 text-center font-mono text-xs uppercase tracking-[0.16em] text-concrete">Loading form…</p>}>
                <BookingForm
                  artists={demoRoster.map((a) => ({ id: a.id, name: a.name }))}
                  genres={[...rosterGenres]}
                />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
