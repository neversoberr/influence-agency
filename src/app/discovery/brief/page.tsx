import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { BriefComposer } from '@/components/discovery/brief-composer';
import { SampleNotice } from '@/components/discovery/sample-notice';
import { pageMetadata } from '@/lib/seo';
import { WEIGHTS, BANDS } from '@/lib/discovery/ranking';

export const metadata: Metadata = pageMetadata({
  title: 'Describe a campaign — natural language creator search',
  description:
    'Type the campaign in plain English and see exactly which filters the engine extracted, what it assumed, and what it ignored before running a creator search.',
  path: '/discovery/brief',
  noIndex: true,
});

export default function BriefComposerPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="border-b border-white/15">
          <div className="gz-container py-5">
            <BreadcrumbTrail
              items={[
                { name: 'GATEZERO', path: '/' },
                { name: 'Discovery', path: '/discovery' },
                { name: 'Brief', path: '/discovery/brief' },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-8">
            <p className="gz-label-acid">GZ_BRIEF_COMPOSER</p>
            <h1 className="gz-display mt-3 text-[clamp(2rem,5.5vw,3.75rem)] text-offwhite">
              SAY IT IN
              <br />
              PLAIN ENGLISH.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-industrial">
              The engine reads the brief, extracts filters, expands keywords and shows you every assumption before a
              single creator is scored. Anything it could not use is listed rather than quietly dropped.
            </p>
          </div>
        </section>

        <section className="gz-container py-8">
          <SampleNotice compact />
          <div className="mt-6">
            <BriefComposer />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="border border-white/15">
              <div className="border-b border-white/15 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_SCORING_MODEL</span>
              </div>
              <ul className="divide-y divide-white/10">
                {Object.values(WEIGHTS).map((w) => (
                  <li key={w.label} className="flex items-center justify-between px-4 py-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-industrial">{w.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-offwhite">{w.weight}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/15 px-4 py-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
                WEIGHTS SUM TO 100 · COMPONENTS WITHOUT DATA ARE EXCLUDED AND THE SCORE IS NORMALISED OVER WHAT REMAINS
              </p>
            </section>

            <section className="border border-white/15">
              <div className="border-b border-white/15 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_SCORE_BANDS</span>
              </div>
              <ul className="divide-y divide-white/10">
                {BANDS.map((band) => (
                  <li key={band.label} className="flex items-center justify-between px-4 py-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-industrial">{band.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-offwhite">
                      {band.min === 0 ? 'below 50' : `${band.min}+`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/15 px-4 py-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
                PROPOSED BANDS, NOT VALIDATED OUTCOMES · CALIBRATE AGAINST REAL CAMPAIGN RESULTS
              </p>
            </section>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
