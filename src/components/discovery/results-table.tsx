'use client';

import { Fragment, useMemo, useState } from 'react';
import Link from 'next/link';
import { ScoreBadge, FreshnessBadge, VerificationBadge, StrengthBar } from '@/components/discovery/labels';
import { formatCount } from '@/lib/utils';
import type { DiscoveryResult } from '@/lib/discovery/types';

/**
 * Results table with comparison selection. Selection is capped at 10 and is
 * carried to /discovery/compare via the query string, so no state leaks into the
 * server render.
 */
export function ResultsTable({ results }: { results: DiscoveryResult[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const compareHref = useMemo(
    () => (selected.length >= 2 ? `/discovery/compare?ids=${selected.join(',')}` : '/discovery/compare'),
    [selected]
  );

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : current.length >= 10
          ? current
          : [...current, id]
    );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border border-white/15 border-b-0 px-4 py-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">
          GZ_RESULTS / {String(results.length).padStart(2, '0')} SHOWN
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
            {selected.length}/10 SELECTED
          </span>
          <Link
            href={compareHref}
            aria-disabled={selected.length < 2}
            className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
              selected.length >= 2
                ? 'border-acid bg-acid text-void hover:bg-void hover:text-acid'
                : 'pointer-events-none border-white/20 text-concrete opacity-50'
            }`}
          >
            Compare
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto border border-white/15">
        <table className="w-full min-w-[1000px] text-left">
          <thead className="border-b border-white/15">
            <tr>
              {['', 'CREATOR', 'FOLLOWERS', 'LOCATION', 'NICHE', 'LANG', 'REELS', 'ENGAGE', 'MEDIAN VIEWS', 'SCORE', 'VERIFICATION', 'UPDATED'].map(
                (h) => (
                  <th key={h} className="px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-concrete">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {results.map((result) => {
              const c = result.creator;
              const isSelected = selected.includes(c.id);
              const isOpen = expanded === c.id;
              return (
                <Fragment key={c.id}>
                  <tr className={`transition-colors hover:bg-white/[0.03] ${isSelected ? 'bg-acid/[0.04]' : ''}`}>
                    <td className="pl-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggle(c.id)}
                        aria-label={`Select ${c.displayName} for comparison`}
                        className="h-3.5 w-3.5 appearance-none border border-white/40 bg-transparent checked:border-acid checked:bg-acid"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <button type="button" onClick={() => setExpanded(isOpen ? null : c.id)} className="text-left">
                        <p className="font-sans text-[13px] font-semibold leading-tight text-offwhite hover:text-acid">
                          {c.displayName}
                        </p>
                        <p className="font-mono text-[9px] tracking-[0.08em] text-concrete">@{c.username}</p>
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-offwhite">
                      {formatCount(result.latestMetric.followers)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <p className="font-mono text-[11px] text-industrial">{c.city ?? '—'}</p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-concrete">{c.state}</p>
                    </td>
                    <td className="px-3 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-industrial">{c.primaryNiche}</p>
                      <p className="font-mono text-[9px] text-concrete">{c.subcategories.slice(0, 2).join(' · ')}</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[10px] text-industrial">
                      {c.languages.slice(0, 2).join(', ')}
                    </td>
                    <td className="px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">{result.qualifyingReels}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {result.latestMetric.engagementRate === null ? (
                        <span className="text-concrete">n/a</span>
                      ) : (
                        `${result.latestMetric.engagementRate}%`
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {result.latestMetric.medianReelViews === null ? (
                        <span className="text-concrete">n/a</span>
                      ) : (
                        formatCount(result.latestMetric.medianReelViews)
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <ScoreBadge score={result.score} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <VerificationBadge level={c.verification.level} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      <FreshnessBadge freshness={result.freshness} />
                    </td>
                  </tr>
                  {isOpen && (
                    <tr className="bg-white/[0.02]">
                      <td colSpan={12} className="px-4 py-4">
                        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">WHY THIS SCORE</p>
                            <ul className="mt-2 space-y-1.5">
                              {result.score.components.map((component) => (
                                <li key={component.key} className="grid grid-cols-[130px_1fr_44px] items-center gap-2">
                                  <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-concrete">
                                    {component.label}
                                  </span>
                                  <StrengthBar strength={component.strength} />
                                  <span className="text-right font-mono text-[10px] tabular-nums text-industrial">
                                    {component.points === null ? 'n/a' : `${component.points}/${component.weight}`}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                              COVERAGE {result.score.coverage}% · {result.score.confidence.toUpperCase()} CONFIDENCE
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-acid">DISCOVERY PATH</p>
                            <ul className="mt-2 space-y-1">
                              {result.discoveryPaths.map((path) => (
                                <li key={`${path.method}-${path.detail}`} className="flex items-start gap-2 text-[11px] leading-snug text-industrial">
                                  <span className="mt-0.5 shrink-0 border border-white/20 px-1 font-mono text-[8px] uppercase tracking-[0.08em] text-concrete">
                                    {path.method}
                                  </span>
                                  {path.detail}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <Link
                                href={`/discovery/creators/${c.id}`}
                                className="border border-acid bg-acid px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-void hover:bg-void hover:text-acid"
                              >
                                Full profile ↗
                              </Link>
                              <Link
                                href={`/discovery?similar=${c.id}`}
                                className="border border-white/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-industrial hover:border-acid hover:text-acid"
                              >
                                Similar creators
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {results.slice(0, 2).map((r) => (
          <div key={`${r.creator.id}-explain`} className="border border-white/15 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-acid">
              {r.creator.displayName} · SCORE EXPLANATION
            </p>
            <ul className="mt-1.5 space-y-1">
              {r.score.explanations.map((line) => (
                <li key={line} className="text-[11px] leading-snug text-industrial">
                  <span className="mr-1 text-acid" aria-hidden="true">–</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
