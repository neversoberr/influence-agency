import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { BreadcrumbTrail } from '@/components/site/breadcrumb';
import { SampleNotice } from '@/components/discovery/sample-notice';
import { ScoreSummary } from '@/components/discovery/score';
import {
  ConfidenceNote,
  FreshnessBadge,
  StrengthBar,
  VerificationBadge,
  VERIFICATION_LABELS,
} from '@/components/discovery/labels';
import { pageMetadata } from '@/lib/seo';
import { sampleCreators, SAMPLE_SOURCE } from '@/lib/discovery/providers/sample';
import { buildPeerGroups, scoreCreator, bracket, percentile } from '@/lib/discovery/ranking';
import { DEFAULT_BRIEF, similarCreators } from '@/lib/discovery/search';
import { freshnessOf } from '@/lib/discovery/types';
import { formatCount, formatDate, formatMoney } from '@/lib/utils';

type Params = { params: { id: string } };

export function generateStaticParams() {
  return sampleCreators.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const creator = sampleCreators.find((c) => c.id === params.id);
  if (!creator) return pageMetadata({ title: 'Creator not found', description: '', path: '/discovery', noIndex: true });
  return pageMetadata({
    title: `${creator.displayName} — creator intelligence`,
    description: `Discovery profile for @${creator.username}: follower history, content analysis, engagement, verification evidence and campaign score.`,
    path: `/discovery/creators/${creator.id}`,
    noIndex: true,
  });
}

export default function CreatorIntelligencePage({ params }: Params) {
  const creator = sampleCreators.find((c) => c.id === params.id);
  if (!creator) notFound();

  const peers = buildPeerGroups(sampleCreators);
  const scored = scoreCreator(creator, DEFAULT_BRIEF, peers);
  const latest = creator.metrics[0];
  const previous = creator.metrics[1];
  const freshness = freshnessOf(latest.capturedAt);
  const group = peers.get(`${creator.primaryNiche}|${bracket(latest.followers)}`);
  const engagementPct = percentile(latest.engagementRate, group?.engagement ?? []);
  const viewsPct = percentile(latest.medianReelViews ?? latest.avgReelViews, group?.views ?? []);
  const similar = similarCreators(creator.id, 4);
  const followerDelta = previous ? latest.followers - previous.followers : null;
  const deltaPct = previous ? (followerDelta! / previous.followers) * 100 : null;

  const subcategoryMix = Object.entries(
    creator.content.reduce<Record<string, number>>((acc, item) => {
      acc[item.subcategory] = (acc[item.subcategory] ?? 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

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
                { name: creator.displayName, path: `/discovery/creators/${creator.id}` },
              ]}
            />
          </div>
        </div>

        {/* Header */}
        <section className="border-b border-white/15">
          <div className="gz-container grid gap-8 py-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">{creator.primaryNiche}</span>
                <span className="font-mono text-[10px] text-concrete">/</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">{creator.subcategories.join(' · ')}</span>
              </div>
              <h1 className="gz-display mt-3 text-[clamp(2rem,5.5vw,3.75rem)] text-offwhite">{creator.displayName}</h1>
              <p className="mt-1 font-mono text-[12px] tracking-[0.08em] text-concrete">@{creator.username}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-industrial">{creator.bio}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <VerificationBadge level={creator.verification.level} />
                <FreshnessBadge freshness={freshness} />
                <span className="border border-white/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                  {creator.city ?? creator.state}, {creator.state}
                </span>
                <span className="border border-white/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                  {creator.languages.join(' · ')}
                </span>
                <span className="border border-white/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial">
                  {creator.availability}
                </span>
              </div>

              <div className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
                {[
                  ['FOLLOWERS', formatCount(latest.followers), followerDelta !== null ? `${followerDelta >= 0 ? '+' : ''}${formatCount(Math.abs(followerDelta))} over 45 days (${deltaPct?.toFixed(1)}%)` : 'no history'],
                  ['ENGAGEMENT', latest.engagementRate === null ? 'n/a' : `${latest.engagementRate}%`, engagementPct !== null ? `${Math.round(engagementPct * 100)}th pct of peers` : 'peer set too small'],
                  ['MEDIAN VIEWS', latest.medianReelViews === null ? 'n/a' : formatCount(latest.medianReelViews), viewsPct !== null ? `${Math.round(viewsPct * 100)}th pct of peers` : 'peer set too small'],
                  ['RATE / REEL', creator.rate ? `${formatMoney(creator.rate.min)}+` : 'unknown', creator.rate ? (creator.rate.source === 'creator_submitted' ? 'creator-provided' : 'provider estimate') : 'not provided'],
                ].map(([label, value, hint]) => (
                  <div key={label} className="bg-void p-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-concrete">{label}</p>
                    <p className="mt-1 font-sans text-xl font-black leading-none tracking-[-0.02em] text-offwhite">{value}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase leading-snug tracking-[0.08em] text-concrete">{hint}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <ScoreSummary score={scored.score} />
              <ConfidenceNote score={scored.score} />
              <div className="border border-white/15 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-acid">SCORE COMPONENTS</p>
                <ul className="mt-2 space-y-2">
                  {scored.score.components.map((c) => (
                    <li key={c.key}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-industrial">{c.label}</span>
                        <span className="font-mono text-[9px] tabular-nums text-concrete">
                          {c.points === null ? 'n/a' : `${c.points}/${c.weight}`}
                        </span>
                      </div>
                      <div className="mt-1">
                        <StrengthBar strength={c.strength} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/discovery?similar=${creator.id}`}
                  className="flex-1 border border-acid bg-acid px-3 py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-void hover:bg-void hover:text-acid"
                >
                  Similar creators
                </Link>
                <Link
                  href="/discovery/compare"
                  className="border border-white/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:border-acid hover:text-acid"
                >
                  Compare
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="gz-container py-8">
          <SampleNotice compact />

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
              {/* Content analysis */}
              <section className="border border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_RECENT_CONTENT</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{creator.content.length} analysed</span>
                </div>
                <ul className="divide-y divide-white/10">
                  {creator.content.map((item) => (
                    <li key={item.id} className="p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                          {formatDate(item.publishedAt)} · {item.format} · {Math.round(item.analysis.confidence * 100)}% CONFIDENCE
                        </p>
                        <div className="flex gap-2 font-mono text-[9px] tabular-nums text-industrial">
                          <span>{item.views === null ? 'views n/a' : `${formatCount(item.views)} views`}</span>
                          <span>{item.likes === null ? 'likes n/a' : `${formatCount(item.likes)} likes`}</span>
                          <span>{item.comments === null ? 'comments n/a' : `${formatCount(item.comments)} comments`}</span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-offwhite">{item.caption}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Tag label={`${item.subcategory}`} acid />
                        <Tag label={item.mainTopic} />
                        <Tag label={item.style} />
                        {item.priceRefs.map((p) => (
                          <Tag key={p} label={`₹${p.toLocaleString('en-IN')}`} />
                        ))}
                        {item.languages.map((l) => (
                          <Tag key={l} label={l} />
                        ))}
                        {item.hashtags.slice(0, 3).map((h) => (
                          <Tag key={h} label={h} />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Caption + hashtag analysis */}
              <section className="border border-white/15">
                <div className="border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_CONTENT_INTELLIGENCE</span>
                </div>
                <div className="grid gap-px bg-white/15 sm:grid-cols-2">
                  {[
                    ['PRICE SIGNALS', creator.content.flatMap((c) => c.priceRefs).length ? creator.content.flatMap((c) => c.priceRefs).map((p) => `₹${p.toLocaleString('en-IN')}`).join(' · ') : 'none detected'],
                    ['BRANDS MENTIONED', creator.collaborationBrands.length ? creator.collaborationBrands.join(', ') : 'none detected'],
                    ['SPONSORED SHARE', `${Math.round(creator.sponsoredShare * 100)}% of analysed content`],
                    ['COMMERCIAL RELEVANCE', `${creator.content.filter((c) => c.commercialRelevance === 'high').length}/${creator.content.length} posts rated high`],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-void p-3">
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-concrete">{label}</p>
                      <p className="mt-1 text-[12px] leading-snug text-offwhite">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/15 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">SUBCATEGORY DISTRIBUTION</p>
                  <ul className="mt-2 space-y-1.5">
                    {subcategoryMix.map(([sub, count]) => (
                      <li key={sub} className="grid grid-cols-[130px_1fr_32px] items-center gap-2">
                        <span className="font-mono text-[10px] text-industrial">{sub}</span>
                        <span className="block h-2 w-full bg-white/10">
                          <span className="block h-full bg-acid" style={{ width: `${(count / creator.content.length) * 100}%` }} />
                        </span>
                        <span className="text-right font-mono text-[9px] tabular-nums text-concrete">{count}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
                    AI INFERENCES — EACH STORED WITH MODEL VERSION, CONFIDENCE AND ANALYSIS DATE. NOT VERIFIED CREATOR FACTS.
                  </p>
                </div>
              </section>

              {/* Metric history */}
              <section className="border border-white/15">
                <div className="border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_METRIC_HISTORY</span>
                </div>
                <table className="w-full text-left">
                  <thead className="border-b border-white/15">
                    <tr>
                      {['CAPTURED', 'FOLLOWERS', 'ENGAGEMENT', 'MEDIAN VIEWS', 'SOURCE', 'STATUS'].map((h) => (
                        <th key={h} className="px-3 py-2 font-mono text-[8px] font-normal uppercase tracking-[0.14em] text-concrete">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {creator.metrics.map((m) => (
                      <tr key={m.id}>
                        <td className="px-3 py-2.5 font-mono text-[10px] tabular-nums text-industrial">{formatDate(m.capturedAt)}</td>
                        <td className="px-3 py-2.5 font-mono text-[10px] tabular-nums text-offwhite">{formatCount(m.followers)}</td>
                        <td className="px-3 py-2.5 font-mono text-[10px] tabular-nums text-industrial">{m.engagementRate === null ? 'n/a' : `${m.engagementRate}%`}</td>
                        <td className="px-3 py-2.5 font-mono text-[10px] tabular-nums text-industrial">{m.medianReelViews === null ? 'n/a' : formatCount(m.medianReelViews)}</td>
                        <td className="px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-concrete">{m.sourceId}</td>
                        <td className="px-3 py-2.5">
                          <FreshnessBadge freshness={freshnessOf(m.capturedAt)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="border-t border-white/15 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] text-concrete">
                  SNAPSHOTS ARE APPEND-ONLY · A CREATOR&apos;S FOLLOWER COUNT IS NEVER OVERWRITTEN
                </p>
              </section>
            </div>

            <div className="space-y-6">
              {/* Verification */}
              <section className="border border-white/15">
                <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_VERIFICATION</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">L{creator.verification.level} / 4</span>
                </div>
                <ol className="divide-y divide-white/10">
                  {VERIFICATION_LABELS.map((label, index) => {
                    const level = index + 1;
                    const done = creator.verification.level >= level;
                    return (
                      <li key={label} className="flex items-center gap-3 px-4 py-2">
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center border font-mono text-[9px] ${done ? 'border-acid bg-acid text-void' : 'border-white/25 text-concrete'}`}>
                          {done ? '✓' : level}
                        </span>
                        <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${done ? 'text-offwhite' : 'text-concrete'}`}>{label}</span>
                      </li>
                    );
                  })}
                </ol>
                <div className="border-t border-white/15 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">EVIDENCE</p>
                  <ul className="mt-2 space-y-1.5">
                    {creator.verification.evidence.map((e) => (
                      <li key={e.label} className="text-[11px] leading-snug text-industrial">
                        <span className="font-mono text-[9px] text-concrete">{formatDate(e.at)}</span> — {e.label}
                      </li>
                    ))}
                  </ul>
                </div>
                {creator.verification.anomalies.length > 0 && (
                  <div className="border-t border-amber-400/30 bg-amber-400/[0.05] p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-amber-300">ANOMALY FLAGS · FOR MANUAL REVIEW</p>
                    <ul className="mt-2 space-y-2">
                      {creator.verification.anomalies.map((a) => (
                        <li key={a.label}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-amber-200">
                            {a.label} · {a.severity}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-amber-100/80">{a.detail}</p>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-amber-200/70">
                      A FLAG IS NOT A CONCLUSION · NOTHING IS LABELLED FAKE ON A SINGLE ANOMALY
                    </p>
                  </div>
                )}
              </section>

              {/* Sources & freshness */}
              <section className="border border-white/15">
                <div className="border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_SOURCE_LEDGER</span>
                </div>
                <dl className="divide-y divide-white/10">
                  {[
                    ['FIRST SEEN', formatDate(creator.firstSeenAt)],
                    ['LAST CHECKED', formatDate(creator.lastCheckedAt)],
                    ['METRIC FRESHNESS', `${freshness.label} (${freshness.days} days)`],
                    ['SOURCE', SAMPLE_SOURCE.label],
                    ['PERMISSION BASIS', SAMPLE_SOURCE.permission],
                    ['VERIFICATION METHOD', latest.verification],
                    ['AUDIENCE GEOGRAPHY', creator.audienceGeography ? `${Math.round(creator.audienceGeography.countryShare * 100)}% ${creator.audienceGeography.country} · ${creator.audienceGeography.verified ? 'verified' : 'reported'}` : 'unavailable'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-start justify-between gap-3 px-4 py-2">
                      <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-concrete">{label}</dt>
                      <dd className="text-right font-mono text-[10px] text-offwhite">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-white/15 px-4 py-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
                  CREATOR LOCATION IS {creator.city ?? creator.state} · AUDIENCE LOCATION IS A SEPARATE MEASUREMENT AND IS NOT IMPLIED BY IT
                </p>
              </section>

              {/* Contact */}
              <section className="border border-white/15 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_COMMERCIAL</p>
                <dl className="mt-2 space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">Contact</dt>
                    <dd className="font-mono text-[10px] text-offwhite">{creator.contact.available ? creator.contact.email : 'not opted in'}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">Rate / Reel</dt>
                    <dd className="font-mono text-[10px] text-offwhite">
                      {creator.rate ? `${formatMoney(creator.rate.min)}–${formatMoney(creator.rate.max)}` : 'unknown'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">Rate basis</dt>
                    <dd className="font-mono text-[10px] text-offwhite">{creator.rate ? creator.rate.source.replace('_', ' ') : 'unknown'}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">Availability</dt>
                    <dd className="font-mono text-[10px] text-offwhite">{creator.availability}</dd>
                  </div>
                </dl>
                <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
                  RATES ARE CREATOR-PROVIDED OR PROVIDER-ESTIMATED, NEVER A CONFIRMED QUOTE
                </p>
              </section>

              {/* Similar */}
              <section className="border border-white/15">
                <div className="border-b border-white/15 px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_SIMILAR</span>
                </div>
                <ul className="divide-y divide-white/10">
                  {similar.map((c) => (
                    <li key={c.id}>
                      <Link href={`/discovery/creators/${c.id}`} className="flex items-center justify-between gap-2 px-4 py-2 hover:bg-white/[0.04]">
                        <span>
                          <span className="block font-sans text-[12px] font-semibold uppercase tracking-[-0.01em] text-offwhite">{c.displayName}</span>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.08em] text-concrete">{c.subcategories.join(' · ')}</span>
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-industrial">{formatCount(c.metrics[0].followers)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Tag({ label, acid }: { label: string; acid?: boolean }) {
  return (
    <span className={`border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${acid ? 'border-acid/50 text-acid' : 'border-white/20 text-concrete'}`}>
      {label}
    </span>
  );
}
