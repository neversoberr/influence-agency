'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { baseFeeFor } from '@/lib/estimate';
import { commission } from '@/lib/site';
import { NOTE_LIMIT } from '@/lib/shortlist';
import { formatCount, formatMoney } from '@/lib/utils';
import type { DemoCreator } from '@/lib/roster';

type Row = { creator: DemoCreator; note?: string };

export function ShortlistBoard({ creators }: { creators: DemoCreator[] }) {
  const shortlist = useShortlist();
  const [editing, setEditing] = useState<string | null>(null);
  const [copied, setCopied] = useState<'none' | 'md' | 'mail'>('none');

  const lookup = useMemo(() => new Map(creators.map((c) => [c.id, c])), [creators]);
  const rows: Row[] = (shortlist.list?.items ?? []).flatMap((item) => {
    const creator = lookup.get(item.creatorId);
    return creator ? [{ creator, note: item.note }] : [];
  });

  const creatorFees = rows.reduce((s, r) => s + baseFeeFor(r.creator), 0);
  const commissionFee = Math.round(creatorFees * commission.agency);
  const total = creatorFees + commissionFee;
  const reach = rows.reduce((s, r) => s + r.creator.followers, 0);

  const briefHref = rows.length
    ? `/brief?creators=${rows.map((r) => r.creator.id).join(',')}&budget=${encodeURIComponent(
        budgetLabel(total)
      )}`
    : '/brief';

  const buildMarkdown = () =>
    [
      `# ${shortlist.list?.name ?? 'GATEZERO shortlist'}`,
      '',
      `Prepared ${new Date().toLocaleDateString('en-GB')} · GATEZERO`,
      'All figures are indicative and derived from published rate cards.',
      '',
      '| Creator | Niche | Audience | Engagement | Rate / post | Indicative fee | Note |',
      '|---|---|---|---|---|---|---|',
      ...rows.map(
        (r) =>
          `| ${r.creator.name} | ${r.creator.niche} | ${formatCount(r.creator.followers)} | ${r.creator.engagement}% | ${formatMoney(
            r.creator.rateMin
          )}–${formatMoney(r.creator.rateMax)} | ${formatMoney(baseFeeFor(r.creator))} | ${r.note ?? ''} |`
      ),
      '',
      `Creator fees: ${formatMoney(creatorFees)}`,
      `Agency commission (${commission.agency * 100}%, charged to the brand): ${formatMoney(commissionFee)}`,
      `Indicative total: ${formatMoney(total)}`,
      '',
      'Usage, whitelisting and exclusivity are quoted separately.',
    ].join('\n');

  const copy = async (mode: 'md' | 'mail') => {
    const body = mode === 'md' ? buildMarkdown() : buildMarkdown();
    try {
      await navigator.clipboard.writeText(body);
      setCopied(mode);
      window.setTimeout(() => setCopied('none'), 2200);
    } catch {
      setCopied('none');
    }
  };

  const download = () => {
    const blob = new Blob([buildMarkdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(shortlist.list?.name ?? 'gatezero-shortlist').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!shortlist.ready) {
    return (
      <p className="border border-white/15 p-10 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-concrete">
        Loading shortlist…
      </p>
    );
  }

  return (
    <div>
      {/* List manager */}
      <div className="border border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_LISTS</span>
          <div className="flex items-center gap-2">
            {shortlist.state.lists.length < 8 && (
              <button
                type="button"
                onClick={() => shortlist.create()}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-industrial underline decoration-white/30 underline-offset-4 hover:text-acid"
              >
                + New list
              </button>
            )}
            {shortlist.state.lists.length > 1 && (
              <button
                type="button"
                onClick={() => shortlist.list && shortlist.removeList(shortlist.list.id)}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete hover:text-red-400"
              >
                Delete list
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 p-4">
          {shortlist.state.lists.map((list) => {
            const active = list.id === shortlist.list?.id;
            return (
              <button
                key={list.id}
                type="button"
                onClick={() => shortlist.select(list.id)}
                aria-pressed={active}
                className={`border px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-fast ${
                  active ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                }`}
              >
                {list.name}
                <span className={`ml-2 ${active ? 'text-void/60' : 'text-concrete'}`}>{list.items.length}</span>
              </button>
            );
          })}
        </div>
        {shortlist.list && (
          <div className="border-t border-white/15 p-4">
            <label htmlFor="list-name" className="gz-label mb-2 block">
              List name
            </label>
            <input
              id="list-name"
              value={shortlist.list.name}
              maxLength={60}
              onChange={(e) => shortlist.rename(e.target.value)}
              className="h-10 w-full border border-white/25 bg-transparent px-3 font-mono text-xs uppercase tracking-[0.1em] text-offwhite placeholder:text-concrete/70 hover:border-white/40 focus-visible:border-acid focus-visible:outline-none"
              placeholder="SUMMER SPF LAUNCH"
            />
          </div>
        )}
      </div>

      {rows.length === 0 ? (
        <div className="mt-6 border border-dashed border-white/25 p-10 text-center">
          <p className="font-sans text-lg font-bold uppercase text-offwhite">Nothing on this list</p>
          <p className="mt-2 text-sm text-industrial">
            Add creators from the roster with the <span className="text-acid">+</span> button, then come back to
            estimate and export.
          </p>
          <Link
            href="/creators"
            className="mt-5 inline-flex h-10 items-center border border-acid bg-acid px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-void hover:bg-void hover:text-acid"
          >
            Browse the roster ↗
          </Link>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="mt-6 overflow-x-auto border border-white/15">
            <table className="w-full min-w-[820px] text-left">
              <thead className="border-b border-white/15">
                <tr>
                  {['CREATOR', 'NICHE', 'AUDIENCE', 'ENGAGE', 'RATE / POST', 'INDICATIVE', 'NOTE', ''].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-2.5 font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-concrete"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map(({ creator, note }) => (
                  <tr key={creator.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-3 py-3">
                      <Link
                        href={`/creators/${creator.id}`}
                        className="font-sans text-[13px] font-semibold uppercase tracking-[-0.01em] text-offwhite hover:text-acid"
                      >
                        {creator.name}
                      </Link>
                      <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                        {creator.city} · {creator.code}
                      </p>
                    </td>
                    <td className="px-3 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">
                      {creator.niche}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {formatCount(creator.followers)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {creator.engagement}%
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-industrial">
                      {formatMoney(creator.rateMin)}–{formatMoney(creator.rateMax)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] tabular-nums text-offwhite">
                      {formatMoney(baseFeeFor(creator))}
                    </td>
                    <td className="px-3 py-3">
                      {editing === creator.id ? (
                        <input
                          autoFocus
                          defaultValue={note ?? ''}
                          maxLength={NOTE_LIMIT}
                          onBlur={(e) => {
                            shortlist.note(creator.id, e.target.value);
                            setEditing(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              shortlist.note(creator.id, (e.target as HTMLInputElement).value);
                              setEditing(null);
                            }
                            if (e.key === 'Escape') setEditing(null);
                          }}
                          className="h-8 w-full min-w-[140px] border border-acid bg-transparent px-2 font-mono text-[10px] text-offwhite focus-visible:outline-none"
                          aria-label={`Note for ${creator.name}`}
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditing(creator.id)}
                          className="text-left font-mono text-[10px] leading-snug text-industrial hover:text-acid"
                        >
                          {note ? note : '+ Add note'}
                        </button>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => shortlist.remove(creator.id)}
                        aria-label={`Remove ${creator.name}`}
                        className="font-mono text-[11px] text-concrete hover:text-red-400"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Estimate */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="border border-white/15">
              <div className="border-b border-white/15 px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                  GZ_INDICATIVE_COST
                </span>
              </div>
              <dl className="divide-y divide-white/10">
                {[
                  ['Creators', `${rows.length}`],
                  ['Combined reach', formatCount(reach)],
                  ['Creator fees (mid-point rate)', formatMoney(creatorFees)],
                  [`Agency commission (${commission.agency * 100}%, charged to brand)`, formatMoney(commissionFee)],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between px-4 py-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-industrial">{label}</dt>
                    <dd className="font-mono text-[11px] tabular-nums text-offwhite">{value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between bg-acid px-4 py-3 text-void">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em]">Indicative total</dt>
                  <dd className="font-sans text-xl font-black tracking-[-0.02em]">{formatMoney(total)}</dd>
                </div>
              </dl>
              <p className="border-t border-white/15 px-4 py-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
                ONE DELIVERABLE PER CREATOR AT THE MID-POINT OF THEIR RANGE · USAGE, WHITELISTING AND EXCLUSIVITY
                QUOTED SEPARATELY
              </p>
            </div>

            <div className="border border-white/15 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_NEXT</p>
              <p className="mt-2 text-[13px] leading-relaxed text-industrial">
                Turn this list into a brief. We open it prefilled with every creator, the budget band and the
                indicative total, and reply with confirmed rates within two working days.
              </p>
              <Link
                href={briefHref}
                className="mt-4 flex h-12 items-center justify-between border border-acid bg-acid px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
              >
                Convert to brief
                <span aria-hidden="true">↗</span>
              </Link>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => copy('md')}
                  className="h-9 border border-white/25 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial transition-colors hover:border-acid hover:text-acid"
                >
                  {copied === 'md' ? 'Copied ✓' : 'Copy table'}
                </button>
                <button
                  type="button"
                  onClick={download}
                  className="h-9 border border-white/25 font-mono text-[10px] uppercase tracking-[0.12em] text-industrial transition-colors hover:border-acid hover:text-acid"
                >
                  Export .md
                </button>
              </div>
              <button
                type="button"
                onClick={() => shortlist.clear()}
                className="mt-2 w-full font-mono text-[9px] uppercase tracking-[0.12em] text-concrete underline decoration-white/20 underline-offset-4 hover:text-red-400"
              >
                Clear this list
              </button>
              <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
                SAVED IN THIS BROWSER ONLY · NOTHING IS SENT UNTIL YOU SEND THE BRIEF
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function budgetLabel(total: number) {
  if (total < 2000) return 'Under £2,000';
  if (total < 5000) return '£2,000 – £5,000';
  if (total < 10000) return '£5,000 – £10,000';
  if (total < 25000) return '£10,000 – £25,000';
  return '£25,000+';
}
