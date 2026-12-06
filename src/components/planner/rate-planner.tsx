'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Input, Select } from '@/components/ui/input';
import {
  USAGE_OPTIONS,
  UTILISATION_OPTIONS,
  bandFor,
  baseFeeFor,
  estimatePlan,
  type PlannerInput,
  type UsageId,
  type UtilisationId,
} from '@/lib/estimate';
import { commission } from '@/lib/site';
import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { formatCount, formatMoney } from '@/lib/utils';
import type { DemoCreator } from '@/lib/roster';

type Row = { creatorId: string; assets: number; utilisation: UtilisationId; usage: UsageId };

const DEFAULTS = { assets: 1, utilisation: 'full' as UtilisationId, usage: 'none' as UsageId };

export function RatePlanner({ creators }: { creators: DemoCreator[] }) {
  const shortlist = useShortlist();
  const [rows, setRows] = useState<Row[]>(() => creators.slice(0, 2).map((c) => ({ creatorId: c.id, ...DEFAULTS })));
  const [platform, setPlatform] = useState('all');

  const pool = useMemo(
    () => (platform === 'all' ? creators : creators.filter((c) => c.platforms.some((p) => p.platform === platform))),
    [creators, platform]
  );

  const total = useMemo(() => estimatePlan(creators, rows as PlannerInput[]), [creators, rows]);
  const byId = useMemo(() => new Map(creators.map((c) => [c.id, c])), [creators]);

  const update = (index: number, patch: Partial<Row>) =>
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  const addRow = () => {
    const used = new Set(rows.map((r) => r.creatorId));
    const next = pool.find((c) => !used.has(c.id)) ?? pool[0];
    if (!next || rows.length >= 8) return;
    setRows((current) => [...current, { creatorId: next.id, ...DEFAULTS }]);
  };

  const removeRow = (index: number) =>
    setRows((current) => (current.length === 1 ? current : current.filter((_, i) => i !== index)));

  const seedFromShortlist = () => {
    if (!shortlist.ready || shortlist.ids.length === 0) return;
    setRows(shortlist.ids.slice(0, 8).map((creatorId) => ({ creatorId, ...DEFAULTS })));
  };

  const estimateLabel = formatMoney(total.total);
  const briefHref = `/brief?creators=${rows.map((r) => r.creatorId).join(',')}&budget=${encodeURIComponent(
    bandFor(total.total)
  )}&estimate=${encodeURIComponent(estimateLabel)}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
      {/* Builder */}
      <div className="border border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_PLAN_BUILDER</span>
          <div className="flex items-center gap-3">
            <label htmlFor="planner-platform" className="sr-only">
              Filter creators by platform
            </label>
            <Select
              id="planner-platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="h-8 text-[10px]"
            >
              <option value="all">ALL PLATFORMS</option>
              {Array.from(new Set(creators.flatMap((c) => c.platforms.map((p) => p.platform)))).sort().map((p) => (
                <option key={p} value={p}>
                  {p.toUpperCase()}
                </option>
              ))}
            </Select>
            {shortlist.ready && shortlist.count > 0 && (
              <button
                type="button"
                onClick={seedFromShortlist}
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-industrial underline decoration-white/30 underline-offset-4 hover:text-acid"
              >
                Use shortlist ({shortlist.count})
              </button>
            )}
          </div>
        </div>

        <ul className="divide-y divide-white/10">
          {rows.map((row, index) => {
            const creator = byId.get(row.creatorId);
            const line = total.lines.find((l) => l.creatorId === row.creatorId);
            return (
              <li key={`${row.creatorId}-${index}`} className="p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <label htmlFor={`creator-${index}`} className="gz-label mb-1.5 block">
                          Creator {String(index + 1).padStart(2, '0')}
                        </label>
                        <Select
                          id={`creator-${index}`}
                          value={row.creatorId}
                          onChange={(e) => update(index, { creatorId: e.target.value })}
                          className="h-10 text-xs"
                        >
                          {pool.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} — {c.niche} — {formatCount(c.followers)} — {formatMoney(baseFeeFor(c))}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeRow(index)}
                        disabled={rows.length === 1}
                        aria-label="Remove this creator from the plan"
                        className="mt-6 shrink-0 border border-white/25 px-2 py-1.5 font-mono text-[11px] text-concrete transition-colors hover:border-red-400 hover:text-red-400 disabled:opacity-30"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`assets-${index}`} className="gz-label mb-1.5 block">
                      Deliverables
                    </label>
                    <Input
                      id={`assets-${index}`}
                      type="number"
                      min={1}
                      max={12}
                      value={row.assets}
                      onChange={(e) => update(index, { assets: Math.max(1, Math.min(12, Number(e.target.value) || 1)) })}
                      className="h-10 text-xs tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor={`usage-${index}`} className="gz-label mb-1.5 block">
                      Usage rights
                    </label>
                    <Select
                      id={`usage-${index}`}
                      value={row.usage}
                      onChange={(e) => update(index, { usage: e.target.value as UsageId })}
                      className="h-10 text-xs"
                    >
                      {USAGE_OPTIONS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label.toUpperCase()} {u.rate > 0 ? `(+${u.rate * 100}%)` : ''}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`util-${index}`} className="gz-label mb-1.5 block">
                      Format
                    </label>
                    <Select
                      id={`util-${index}`}
                      value={row.utilisation}
                      onChange={(e) => update(index, { utilisation: e.target.value as UtilisationId })}
                      className="h-10 text-xs"
                    >
                      {UTILISATION_OPTIONS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label.toUpperCase()}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                    {creator ? `${creator.engagement}% ENGAGE · ${creator.platforms.map((p) => p.platform).join(' / ')}` : '—'}
                  </p>
                  <p className="font-mono text-[11px] tabular-nums text-offwhite">
                    {line ? formatMoney(line.creatorFee) : '—'}
                    <span className="ml-2 text-[9px] uppercase tracking-[0.1em] text-concrete">CREATOR FEE</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-white/15 p-4">
          <button
            type="button"
            onClick={addRow}
            disabled={rows.length >= 8}
            className="flex w-full items-center justify-between border border-white/25 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial transition-colors hover:border-acid hover:text-acid disabled:opacity-30"
          >
            <span>Add creator ({rows.length}/8)</span>
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>

      {/* Live estimate */}
      <aside className="border border-white/15 lg:sticky lg:top-24">
        <div className="flex items-center justify-between border-b border-white/15 bg-acid px-4 py-2.5 text-void">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">GZ_ESTIMATE</span>
          <span className="font-mono text-[10px] tracking-[0.1em]">INDICATIVE</span>
        </div>

        <div className="p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">TOTAL CAMPAIGN BUDGET</p>
          <p className="mt-1 font-sans text-4xl font-black leading-none tracking-[-0.03em] text-offwhite">
            {formatMoney(total.total)}
          </p>

          <dl className="mt-4 divide-y divide-white/10 border-y border-white/15">
            {[
              ['Creator fees', total.creatorFees],
              ['Usage rights', total.usageFees],
              [`Commission (${commission.agency * 100}%)`, total.commissionTotal],
            ].map(([label, value]) => (
              <div key={String(label)} className="flex items-center justify-between py-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">{label}</dt>
                <dd className="font-mono text-[11px] tabular-nums text-offwhite">{formatMoney(Number(value))}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-3 grid grid-cols-3 gap-px border border-white/15 bg-white/15">
            {[
              ['REACH', formatCount(total.reach)],
              ['ENGAGE', `${total.averageEngagement}%`],
              ['CPM', formatMoney(total.costPerThousand)],
            ].map(([label, value]) => (
              <div key={label} className="bg-void p-2.5">
                <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-concrete">{label}</dt>
                <dd className="mt-1 font-mono text-[11px] tabular-nums text-offwhite">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-3 border border-white/15 p-2.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            BUDGET BAND FOR THE BRIEF: <span className="text-acid">{bandFor(total.total)}</span>
          </p>

          <Link
            href={briefHref}
            className="mt-3 flex h-12 items-center justify-between border border-acid bg-acid px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
          >
            Send this as a brief
            <span aria-hidden="true">↗</span>
          </Link>

          <Link
            href="/shortlist"
            className="mt-2 flex h-9 items-center justify-center border border-white/25 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial transition-colors hover:border-acid hover:text-acid"
          >
            Save to a shortlist →
          </Link>

          <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            MID-POINT RATE CARDS · EXTRA ASSETS AT 30% · COMMISSION CHARGED TO THE BRAND, NEVER THE CREATOR
          </p>
        </div>
      </aside>
    </div>
  );
}
