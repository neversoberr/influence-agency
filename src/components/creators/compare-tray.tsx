'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { baseFeeFor } from '@/lib/estimate';
import { formatCount, formatMoney } from '@/lib/utils';
import type { DemoCreator } from '@/lib/roster';

/**
 * Sticky comparison tray. Collapsed it shows a count; expanded it renders a
 * dense side-by-side table for up to four creators from the current shortlist.
 */
export function CompareTray({ creators }: { creators: DemoCreator[] }) {
  const shortlist = useShortlist();
  const [open, setOpen] = useState(false);

  if (!shortlist.ready) return null;

  const lookup = new Map(creators.map((c) => [c.id, c]));
  const picked = shortlist.ids.map((id) => lookup.get(id)).filter(Boolean) as DemoCreator[];

  if (picked.length === 0) return null;

  const rows: { label: string; render: (c: DemoCreator) => string }[] = [
    { label: 'NICHE', render: (c) => c.niche },
    { label: 'BASE', render: (c) => c.city.split(',')[1]?.trim() ?? c.city },
    { label: 'AUDIENCE', render: (c) => formatCount(c.followers) },
    { label: 'ENGAGEMENT', render: (c) => `${c.engagement}%` },
    { label: 'RATE / POST', render: (c) => `${formatMoney(c.rateMin)}–${formatMoney(c.rateMax)}` },
    { label: 'INDICATIVE FEE', render: (c) => formatMoney(baseFeeFor(c)) },
    { label: 'PLATFORMS', render: (c) => c.platforms.map((p) => p.platform).join(' · ') },
    { label: 'AVAILABILITY', render: (c) => (c.availability ? 'Available' : 'On hold') },
    { label: 'BEST FIT', render: (c) => c.highlights[0] ?? '—' },
  ];

  return (
    <div className="sticky bottom-0 z-40 -mx-4 border-t border-white/15 bg-void sm:-mx-6 lg:mx-0" data-compare-tray>
      <div className="gz-container flex flex-wrap items-center justify-between gap-3 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acid">
          GZ_COMPARE / {String(picked.length).padStart(2, '0')} SELECTED
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="h-9 border border-white/30 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-offwhite transition-colors hover:border-acid hover:text-acid"
          >
            {open ? 'Hide comparison' : 'Compare'}
          </button>
          <Link
            href="/shortlist"
            className="flex h-9 items-center border border-acid bg-acid px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-void transition-colors hover:bg-void hover:text-acid"
          >
            Open shortlist ↗
          </Link>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/15 bg-void">
          <div className="gz-container overflow-x-auto py-4">
            <table className="w-full min-w-[640px] border border-white/15 text-left">
              <thead>
                <tr className="border-b border-white/15">
                  <th className="w-40 px-3 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete">
                    METRIC
                  </th>
                  {picked.map((c) => (
                    <th key={c.id} className="border-l border-white/10 px-3 py-2">
                      <Link
                        href={`/creators/${c.id}`}
                        className="font-sans text-[12px] font-black uppercase tracking-[-0.01em] text-offwhite hover:text-acid"
                      >
                        {c.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => shortlist.remove(c.id)}
                        className="ml-2 font-mono text-[10px] text-concrete hover:text-red-400"
                        aria-label={`Remove ${c.name}`}
                      >
                        ✕
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="px-3 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-concrete">
                      {row.label}
                    </th>
                    {picked.map((c) => (
                      <td
                        key={c.id}
                        className="border-l border-white/10 px-3 py-2 font-mono text-[11px] tabular-nums text-industrial"
                      >
                        {row.render(c)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="px-3 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-concrete">
                    ACTION
                  </th>
                  {picked.map((c) => (
                    <td key={c.id} className="border-l border-white/10 px-3 py-3">
                      <Link
                        href={`/brief?creator=${c.id}`}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-acid hover:text-offwhite"
                      >
                        Brief ↗
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
              INDICATIVE FIGURES FROM RATE CARDS · EVERY RATE IS NEGOTIATED PER DELIVERABLE
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
