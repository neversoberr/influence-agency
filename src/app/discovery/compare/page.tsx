import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { SampleNotice } from '@/components/discovery/sample-notice';
import { CompareTable, CompareConfidence } from '@/components/discovery/compare-table';
import { pageMetadata } from '@/lib/seo';
import { sampleCreators } from '@/lib/discovery/providers/sample';
import { buildPeerGroups, scoreCreator } from '@/lib/discovery/ranking';
import { DEFAULT_BRIEF } from '@/lib/discovery/search';
import type { DiscoveryResult } from '@/lib/discovery/types';

export const metadata: Metadata = pageMetadata({
  title: 'Compare creators',
  description: 'Compare up to ten creators on followers, engagement, views, keyword match, rate, score and verification.',
  path: '/discovery/compare',
  noIndex: true,
});

type Params = { searchParams: Record<string, string | string[] | undefined> };

export default function ComparePage({ searchParams }: Params) {
  const raw = searchParams.ids;
  const ids = (Array.isArray(raw) ? raw[0] : raw ?? '').split(',').filter(Boolean).slice(0, 10);
  const peers = buildPeerGroups(sampleCreators);
  const results: DiscoveryResult[] = ids
    .map((id) => sampleCreators.find((c) => c.id === id))
    .filter((c): c is (typeof sampleCreators)[number] => Boolean(c))
    .map((c) => scoreCreator(c, DEFAULT_BRIEF, peers));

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
                { name: 'Compare', path: '/discovery/compare' },
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container py-8">
            <p className="gz-label-acid">GZ_COMPARE / SIDE BY SIDE</p>
            <h1 className="gz-display mt-3 text-[clamp(2rem,5.5vw,3.75rem)] text-offwhite">COMPARE THE SHORTLIST.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-industrial">
              Up to ten creators, scored against the same brief. Unavailable metrics show as n/a and are never
              counted as zero — an incomplete record should not look like a weak one.
            </p>
          </div>
        </section>

        <section className="gz-container py-8">
          <SampleNotice compact />

          {results.length < 2 ? (
            <div className="mt-6 border border-dashed border-white/25 p-10 text-center">
              <p className="font-sans text-lg font-bold uppercase text-offwhite">Pick at least two creators</p>
              <p className="mt-2 text-sm text-industrial">
                Select creators with the checkboxes on the results table, then press Compare.
              </p>
              <Link
                href="/discovery"
                className="mt-5 inline-flex h-10 items-center border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-void hover:bg-void hover:text-acid"
              >
                Back to discovery ↗
              </Link>
            </div>
          ) : (
            <>
              <div className="mt-6">
                <CompareTable results={results} />
              </div>
              <CompareConfidence results={results} />
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/discovery"
                  className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:border-acid hover:text-acid"
                >
                  ← Back to results
                </Link>
                <Link
                  href="/discovery/sources"
                  className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:border-acid hover:text-acid"
                >
                  What the data sources can prove
                </Link>
              </div>
            </>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
