import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { SampleNotice } from '@/components/discovery/sample-notice';
import { ResultsTable } from '@/components/discovery/results-table';
import { pageMetadata } from '@/lib/seo';
import { DEFAULT_BRIEF, search, similarCreators, poolHealth } from '@/lib/discovery/search';
import { sampleCreators } from '@/lib/discovery/providers/sample';
import { formatCount } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Creator discovery — Instagram fashion creators in India',
  description:
    'Run an AI-ranked Instagram creator search: follower range, city, language, Reels and keyword relevance, scored against the brief with verification levels and data freshness.',
  path: '/discovery',
  keywords: ['instagram influencer discovery india', 'creator search', 'influencer database india'],
  noIndex: true,
});

type Params = { searchParams: Record<string, string | string[] | undefined> };

const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default function DiscoveryPage({ searchParams }: Params) {
  const similarId = one(searchParams.similar);
  const city = one(searchParams.city);
  const minFollowers = Number(one(searchParams.min) ?? DEFAULT_BRIEF.followers.min);
  const maxFollowers = Number(one(searchParams.max) ?? DEFAULT_BRIEF.followers.max);
  const language = one(searchParams.lang);
  const sort = (one(searchParams.sort) ?? 'relevance') as typeof DEFAULT_BRIEF.sort;

  const pool = similarId ? similarCreators(similarId, 12) : undefined;
  const summary = search(
    {
      cities: city ? [city] : [],
      languages: language ? [language] : [],
      followers: { min: minFollowers, max: maxFollowers },
      sort,
      pageSize: 50,
    },
    { pool }
  );

  const health = poolHealth();
  const base = pool ?? sampleCreators;
  const cities = Array.from(new Set(base.map((c) => c.city).filter((c): c is string => Boolean(c)))).sort();
  const languages = Array.from(new Set(base.flatMap((c) => c.languages))).sort();
  const similarTo = similarId ? base.find((c) => c.id === similarId) : undefined;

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
              ]}
            />
          </div>
        </div>

        <section className="border-b border-white/15">
          <div className="gz-container grid gap-8 py-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <p className="gz-label-acid">GZ_DISCOVERY / INSTAGRAM · INDIA · FASHION</p>
              <h1 className="gz-display mt-3 text-[clamp(2.25rem,6.5vw,4.5rem)] text-offwhite">
                FIND
                <br />
                THE
                <br />
                RIGHT<span className="text-acid">.</span> CREATOR
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-industrial sm:text-base">
                Discovery reads what creators actually publish — captions, hashtags, topics, price
                signals and Reel performance — then scores each one against this campaign brief. Filters
                exclude on facts; keywords only ever change the ranking.
              </p>
            </div>
            <ol className="grid gap-px border border-white/15 bg-white/15 text-[11px]">
              {[
                ['01', 'Brief', `${summary.brief.keywords.length} keywords · ${summary.brief.lookbackDays}-day lookback`],
                ['02', 'Candidates', `${summary.totalCandidates} inside the follower, country and format filters`],
                ['03', 'Scored', `${summary.strongMatches} at 80+ · peer-relative, explainable`],
                ['04', 'Verified', `${summary.profileChecked} at level 2 or above`],
              ].map(([code, title, body]) => (
                <div key={code} className="flex items-start gap-3 bg-void p-3">
                  <span className="font-mono text-[9px] tracking-[0.12em] text-acid">{code}</span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-offwhite">{title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-industrial">{body}</p>
                  </div>
                </div>
              ))}
            </ol>
          </div>
        </section>

        <section className="gz-container py-8">
          <SampleNotice />

          {similarTo && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border border-acid/50 bg-acid/[0.05] px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-acid">
                SIMILAR CREATOR VIEW / FROM {similarTo.displayName}
              </p>
              <Link href="/discovery" className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial underline underline-offset-4 hover:text-acid">
                Clear
              </Link>
            </div>
          )}

          {/* Brief summary */}
          <div className="mt-6 border border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_BRIEF / {summary.brief.name.toUpperCase()}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
                {summary.brief.followers.min.toLocaleString('en-IN')}–{summary.brief.followers.max.toLocaleString('en-IN')} FOLLOWERS · {summary.brief.contentFormats.join(' + ')} · {summary.brief.lookbackDays}D
              </span>
            </div>
            <dl className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['PLATFORM', 'Instagram'],
                ['COUNTRY', 'India'],
                ['CITY', city ?? 'Any city'],
                ['NICHE', summary.brief.niches.join(', ')],
                ['FOLLOWERS', `${formatCount(summary.brief.followers.min)}–${formatCount(summary.brief.followers.max)}`],
                ['LANGUAGE', language ?? 'Any language'],
                ['FORMAT', 'Reels'],
                ['ENGAGEMENT', 'No minimum'],
              ].map(([label, value]) => (
                <div key={label} className="bg-void px-3 py-2.5">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-concrete">{label}</dt>
                  <dd className="mt-0.5 font-mono text-[11px] text-offwhite">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-white/15 px-4 py-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">CAMPAIGN KEYWORDS</p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {summary.brief.keywords.map((k) => (
                  <li key={k} className="border border-white/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-industrial">
                    {k}
                  </li>
                ))}
                {summary.brief.hashtags.map((h) => (
                  <li key={h} className="border border-acid/40 px-2 py-0.5 font-mono text-[9px] tracking-[0.04em] text-acid">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Filters */}
          <form method="get" action="/discovery" className="mt-4 flex flex-wrap items-end gap-3 border border-white/15 p-4">
            <div>
              <label htmlFor="city" className="gz-label mb-1.5 block">City</label>
              <select id="city" name="city" defaultValue={city ?? ''} className="h-9 border border-white/25 bg-transparent px-2 font-mono text-[11px] uppercase text-offwhite [&>option]:bg-void">
                <option value="">Any city</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="lang" className="gz-label mb-1.5 block">Language</label>
              <select id="lang" name="lang" defaultValue={language ?? ''} className="h-9 border border-white/25 bg-transparent px-2 font-mono text-[11px] uppercase text-offwhite [&>option]:bg-void">
                <option value="">Any language</option>
                {languages.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="min" className="gz-label mb-1.5 block">Min followers</label>
              <input id="min" name="min" type="number" step={5000} defaultValue={minFollowers} className="h-9 w-28 border border-white/25 bg-transparent px-2 font-mono text-[11px] tabular-nums text-offwhite" />
            </div>
            <div>
              <label htmlFor="max" className="gz-label mb-1.5 block">Max followers</label>
              <input id="max" name="max" type="number" step={5000} defaultValue={maxFollowers} className="h-9 w-28 border border-white/25 bg-transparent px-2 font-mono text-[11px] tabular-nums text-offwhite" />
            </div>
            <div>
              <label htmlFor="sort" className="gz-label mb-1.5 block">Sort</label>
              <select id="sort" name="sort" defaultValue={sort} className="h-9 border border-white/25 bg-transparent px-2 font-mono text-[11px] uppercase text-offwhite [&>option]:bg-void">
                <option value="relevance">Relevance</option>
                <option value="followers">Followers</option>
                <option value="engagement">Engagement</option>
                <option value="recent">Most recent post</option>
              </select>
            </div>
            <button type="submit" className="h-9 border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-void hover:bg-void hover:text-acid">
              Run search
            </button>
            <Link href="/discovery" className="font-mono text-[10px] uppercase tracking-[0.12em] text-concrete underline underline-offset-4 hover:text-acid">
              Reset
            </Link>
          </form>

          {/* Summary numbers */}
          <dl className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
            {[
              ['CANDIDATES', summary.totalCandidates, 'passed the factual filters'],
              ['PROFILE CHECKED', summary.profileChecked, 'verification level 2+'],
              ['STRONG MATCHES', summary.strongMatches, 'scored 80 or above'],
            ].map(([label, value, hint]) => (
              <div key={String(label)} className="bg-void p-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">{label}</dt>
                <dd className="mt-1 font-sans text-4xl font-black leading-none tracking-[-0.03em] text-offwhite">{value as number}</dd>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{hint as string}</p>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            {summary.results.length > 0 ? (
              <ResultsTable results={summary.results} />
            ) : (
              <div className="border border-dashed border-white/25 p-10 text-center">
                <p className="font-sans text-lg font-bold uppercase text-offwhite">No creators passed the filters</p>
                <p className="mt-2 text-sm text-industrial">
                  Widen the follower range or clear the city and language filters. Exclusions below explain each
                  drop.
                </p>
              </div>
            )}
          </div>

          {/* Filter availability + exclusions */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="border border-white/15">
              <div className="border-b border-white/15 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FILTER_COVERAGE</span>
              </div>
              <ul className="divide-y divide-white/10">
                {summary.filterAvailability.map((f) => (
                  <li key={f.id} className="flex items-start justify-between gap-3 px-4 py-2.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-offwhite">{f.label}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-industrial">{f.note}</p>
                    </div>
                    <span className={`shrink-0 font-mono text-[10px] tabular-nums ${f.enabled ? 'text-acid' : 'text-concrete'}`}>
                      {f.coverage}/{f.total}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-white/15">
              <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_EXCLUSIONS</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{summary.excluded.length} dropped</span>
              </div>
              {summary.excluded.length === 0 ? (
                <p className="px-4 py-4 text-[12px] text-industrial">Nothing was excluded by the factual filters.</p>
              ) : (
                <ul className="divide-y divide-white/10">
                  {summary.excluded.map((e) => (
                    <li key={e.creatorId} className="px-4 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-offwhite">@{e.username}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-industrial">{e.reason}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Pool health */}
          <section className="mt-6 border border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_POOL_HEALTH</span>
              <Link href="/discovery/sources" className="font-mono text-[9px] uppercase tracking-[0.12em] text-industrial hover:text-acid">
                Sources & permissions →
              </Link>
            </div>
            <dl className="grid gap-px bg-white/15 sm:grid-cols-3 lg:grid-cols-6">
              {[
                ['PROFILES', health.total],
                ['STATES', health.states],
                ['CITIES', health.cities],
                ['LANGUAGES', health.languages],
                ['REELS ANALYSED', health.reels],
                ['ANOMALY FLAGS', health.flagged],
              ].map(([label, value]) => (
                <div key={String(label)} className="bg-void p-3">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-concrete">{label}</dt>
                  <dd className="mt-1 font-sans text-2xl font-black leading-none tracking-[-0.02em] text-offwhite">{value as number}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-3 border-t border-white/15 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
              <span>FRESHNESS:</span>
              <span className="text-acid">{health.freshness.fresh} fresh</span>
              <span>{health.freshness.recent} recent</span>
              <span className="text-amber-300">{health.freshness.stale} stale</span>
              <span className="text-red-400">{health.freshness.outdated} outdated</span>
              <span className="ml-auto">
                VERIFICATION L1 {health.levels[1]} · L2 {health.levels[2]} · L3 {health.levels[3]} · L4 {health.levels[4]}
              </span>
            </div>
          </section>

          <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            SEARCH GENERATED {new Date(summary.generatedAt).toISOString().slice(0, 16).replace('T', ' ')}Z · FILTERS EXCLUDE ON FACTS,
            KEYWORDS ONLY RANK · MISSING METRICS ARE EXCLUDED FROM SCORING, NEVER ZEROED
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
