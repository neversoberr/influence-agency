import Link from 'next/link';
import type { ReactNode } from 'react';
import { BandPill } from '@/components/discovery/score';
import { FreshnessBadge, VerificationBadge, ConfidenceNote } from '@/components/discovery/labels';
import { formatCount, formatMoney } from '@/lib/utils';
import { freshnessOf } from '@/lib/discovery/types';
import type { DiscoveryResult } from '@/lib/discovery/types';

const cell = 'px-3 py-3 font-mono text-[11px] tabular-nums text-industrial';
const head = 'px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-concrete';

/**
 * Comparison table for up to ten creators. Metrics that are unavailable render as
 * "n/a" and never as zero, so an incomplete record cannot look like a bad one.
 */
export function CompareTable({ results }: { results: DiscoveryResult[] }) {
  const rows: { label: string; render: (r: DiscoveryResult) => ReactNode }[] = [
    { label: 'Followers', render: (r) => formatCount(r.latestMetric.followers) },
    {
      label: 'Engagement rate',
      render: (r) => (r.latestMetric.engagementRate === null ? <span className="text-concrete">n/a</span> : `${r.latestMetric.engagementRate}%`),
    },
    {
      label: 'Median Reel views',
      render: (r) =>
        r.latestMetric.medianReelViews === null ? <span className="text-concrete">n/a</span> : formatCount(r.latestMetric.medianReelViews),
    },
    {
      label: 'Average Reel views',
      render: (r) => (r.latestMetric.avgReelViews === null ? <span className="text-concrete">n/a</span> : formatCount(r.latestMetric.avgReelViews)),
    },
    { label: 'Qualifying Reels', render: (r) => r.qualifyingReels },
    { label: 'Keyword match', render: (r) => `${r.keywordHits.length} terms` },
    { label: 'Fashion relevance', render: (r) => `${r.creator.categoryConfidence * 100}% classifier` },
    { label: 'Posting frequency', render: (r) => `${r.creator.content.length} posts on record` },
    {
      label: 'Audience location',
      render: (r) =>
        r.creator.audienceGeography
          ? `${Math.round(r.creator.audienceGeography.countryShare * 100)}% ${r.creator.audienceGeography.country}${r.creator.audienceGeography.verified ? ' (verified)' : ' (reported)'}`
          : <span className="text-concrete">n/a</span>,
    },
    { label: 'Creator city', render: (r) => r.creator.city ?? '—' },
    {
      label: 'Rate / Reel',
      render: (r) =>
        r.creator.rate
          ? `${formatMoney(r.creator.rate.min)}–${formatMoney(r.creator.rate.max)} ${r.creator.rate.source === 'creator_submitted' ? '(creator)' : '(est.)'}`
          : <span className="text-concrete">unknown</span>,
    },
    { label: 'AI score', render: (r) => <BandPill score={r.score} /> },
    { label: 'Verification', render: (r) => <VerificationBadge level={r.creator.verification.level} /> },
    { label: 'Data freshness', render: (r) => <FreshnessBadge freshness={r.freshness} /> },
    {
      label: 'Contact',
      render: (r) => (r.creator.contact.available ? 'Available' : <span className="text-concrete">not opted in</span>),
    },
  ];

  const best = (pick: (r: DiscoveryResult) => number | null) => {
    const values = results.map(pick).filter((v): v is number => v !== null);
    return values.length ? Math.max(...values) : null;
  };
  const bestEngagement = best((r) => r.latestMetric.engagementRate);
  const bestViews = best((r) => r.latestMetric.medianReelViews);
  const bestScore = best((r) => r.score.score);

  return (
    <div className="overflow-x-auto border border-white/15">
      <table className="w-full min-w-[900px] text-left">
        <thead className="border-b border-white/15">
          <tr>
            <th className={head}>METRIC</th>
            {results.map((r) => (
              <th key={r.creator.id} className={`${head} border-l border-white/10`}>
                <Link href={`/discovery/creators/${r.creator.id}`} className="font-sans text-[12px] font-black uppercase tracking-[-0.01em] text-offwhite hover:text-acid">
                  {r.creator.displayName}
                </Link>
                <p className="mt-0.5 text-[8px] normal-case tracking-[0.08em]">@{r.creator.username}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="whitespace-nowrap bg-white/[0.02] px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.12em] text-concrete">
                {row.label}
              </th>
              {results.map((r) => {
                const emphasise =
                  (row.label === 'Engagement rate' && r.latestMetric.engagementRate !== null && r.latestMetric.engagementRate === bestEngagement) ||
                  (row.label === 'Median Reel views' && r.latestMetric.medianReelViews !== null && r.latestMetric.medianReelViews === bestViews) ||
                  (row.label === 'AI score' && r.score.score === bestScore);
                return (
                  <td key={r.creator.id} className={`${cell} border-l border-white/10 ${emphasise ? 'text-acid' : ''}`}>
                    {row.render(r)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
        ACID VALUES MARK THE STRONGEST IN THIS SET · n/a MEANS THE METRIC IS UNAVAILABLE, NOT ZERO
      </p>
    </div>
  );
}

export function CompareConfidence({ results }: { results: DiscoveryResult[] }) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((r) => (
        <div key={r.creator.id} className="border border-white/15 p-3">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[-0.01em] text-offwhite">{r.creator.displayName}</p>
          <div className="mt-2">
            <ConfidenceNote score={r.score} />
          </div>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
            LATEST SNAPSHOT {freshnessOf(r.latestMetric.capturedAt).label.toUpperCase()} · {freshnessOf(r.latestMetric.capturedAt).days}D OLD
          </p>
        </div>
      ))}
    </div>
  );
}
