'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CreatorCard } from '@/components/creators/creator-card';
import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { CreatorQuickView } from '@/components/creators/creator-quick-view';
import { Input, Select } from '@/components/ui/input';
import type { DemoCreator } from '@/lib/roster';
import { formatCount, formatMoney } from '@/lib/utils';

type Sort = 'reach' | 'engagement' | 'rate-low' | 'rate-high' | 'value';

const chip =
  'border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-fast';

const SORTS: { id: Sort; label: string }[] = [
  { id: 'reach', label: 'REACH' },
  { id: 'engagement', label: 'ENGAGEMENT' },
  { id: 'value', label: 'BEST VALUE' },
  { id: 'rate-low', label: 'RATE ↑' },
  { id: 'rate-high', label: 'RATE ↓' },
];

/** Cost per 1,000 followers at the mid-point rate — a rough efficiency signal. */
function valueScore(c: DemoCreator) {
  const mid = (c.rateMin + c.rateMax) / 2;
  return mid / Math.max(c.followers / 1000, 1);
}

export function RosterFilters({
  creators,
  niches,
  platforms,
}: {
  creators: DemoCreator[];
  niches: string[];
  platforms: string[];
}) {
  const shortlist = useShortlist();
  const [query, setQuery] = useState('');
  const [niche, setNiche] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [minAudience, setMinAudience] = useState('0');
  const [maxRate, setMaxRate] = useState('0');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [shortlistOnly, setShortlistOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('reach');
  const [quickView, setQuickView] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = creators.filter((c) => {
      if (niche !== 'all' && c.niche !== niche) return false;
      if (platform !== 'all' && !c.platforms.some((p) => p.platform === platform)) return false;
      if (availableOnly && !c.availability) return false;
      if (shortlistOnly && !shortlist.ids.includes(c.id)) return false;
      if (Number(minAudience) > 0 && c.followers < Number(minAudience)) return false;
      if (Number(maxRate) > 0 && c.rateMin > Number(maxRate)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.highlights.some((h) => h.toLowerCase().includes(q)) ||
        c.platforms.some((p) => p.handle.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'engagement') return b.engagement - a.engagement;
      if (sort === 'rate-low') return a.rateMin - b.rateMin;
      if (sort === 'rate-high') return b.rateMax - a.rateMax;
      if (sort === 'value') return valueScore(a) - valueScore(b);
      return b.followers - a.followers;
    });
  }, [creators, query, niche, platform, minAudience, maxRate, availableOnly, shortlistOnly, sort, shortlist.ids]);

  const reset = () => {
    setQuery('');
    setNiche('all');
    setPlatform('all');
    setMinAudience('0');
    setMaxRate('0');
    setAvailableOnly(false);
    setShortlistOnly(false);
    setSort('reach');
  };

  const activeFilters =
    (query ? 1 : 0) +
    (niche !== 'all' ? 1 : 0) +
    (platform !== 'all' ? 1 : 0) +
    (minAudience !== '0' ? 1 : 0) +
    (maxRate !== '0' ? 1 : 0) +
    (availableOnly ? 1 : 0) +
    (shortlistOnly ? 1 : 0);

  const selected = quickView ? creators.find((c) => c.id === quickView) ?? null : null;

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[1fr_280px] lg:items-start">
        <div>
          <div className="border border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FILTER</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
                {String(filtered.length).padStart(2, '0')} / {String(creators.length).padStart(2, '0')} CREATORS
                {activeFilters > 0 && <span className="ml-2 text-acid">{activeFilters} ACTIVE</span>}
              </span>
            </div>

            <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="sm:col-span-2 xl:col-span-1">
                <label htmlFor="creator-search" className="gz-label mb-2 block">
                  Search
                </label>
                <Input
                  id="creator-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="NAME, NICHE, CITY, HANDLE, FORMAT"
                  className="h-10 text-xs"
                />
              </div>
              <div>
                <label htmlFor="creator-niche" className="gz-label mb-2 block">
                  Niche
                </label>
                <Select id="creator-niche" value={niche} onChange={(e) => setNiche(e.target.value)} className="h-10 text-xs">
                  <option value="all">ALL NICHES</option>
                  {niches.map((n) => (
                    <option key={n} value={n}>
                      {n.toUpperCase()}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label htmlFor="creator-platform" className="gz-label mb-2 block">
                  Platform
                </label>
                <Select
                  id="creator-platform"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="h-10 text-xs"
                >
                  <option value="all">ALL PLATFORMS</option>
                  {platforms.map((p) => (
                    <option key={p} value={p}>
                      {p.toUpperCase()}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label htmlFor="creator-audience" className="gz-label mb-2 block">
                  Min audience
                </label>
                <Select id="creator-audience" value={minAudience} onChange={(e) => setMinAudience(e.target.value)} className="h-10 text-xs">
                  <option value="0">ANY SIZE</option>
                  <option value="50000">50K+</option>
                  <option value="100000">100K+</option>
                  <option value="200000">200K+</option>
                  <option value="300000">300K+</option>
                </Select>
              </div>
              <div>
                <label htmlFor="creator-rate" className="gz-label mb-2 block">
                  Max rate / post
                </label>
                <Select id="creator-rate" value={maxRate} onChange={(e) => setMaxRate(e.target.value)} className="h-10 text-xs">
                  <option value="0">ANY RATE</option>
                  <option value="1000">UNDER £1,000</option>
                  <option value="1500">UNDER £1,500</option>
                  <option value="2000">UNDER £2,000</option>
                  <option value="3000">UNDER £3,000</option>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={availableOnly}
                  onClick={() => setAvailableOnly((v) => !v)}
                  className={`${chip} ${
                    availableOnly ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                  }`}
                >
                  AVAILABLE ONLY
                </button>
                <button
                  type="button"
                  aria-pressed={shortlistOnly}
                  disabled={!shortlist.ready || shortlist.count === 0}
                  onClick={() => setShortlistOnly((v) => !v)}
                  className={`${chip} disabled:opacity-30 ${
                    shortlistOnly ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                  }`}
                >
                  SHORTLIST ({shortlist.ready ? shortlist.count : 0})
                </button>
                <span className="mx-1 hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
                {SORTS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={sort === option.id}
                    onClick={() => setSort(option.id)}
                    className={`${chip} ${
                      sort === option.id ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={reset}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-concrete underline decoration-white/30 underline-offset-4 hover:text-acid"
              >
                Reset
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 border border-dashed border-white/25 p-10 text-center">
              <p className="font-sans text-lg font-bold uppercase text-offwhite">
                {shortlistOnly ? 'Your shortlist is empty' : 'No creators match'}
              </p>
              <p className="mt-2 text-sm text-industrial">
                {shortlistOnly
                  ? 'Add creators with the + button and they collect here.'
                  : 'Send a brief instead — we source outside the public roster.'}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-industrial hover:border-white/50"
                >
                  Clear filters
                </button>
                <Link
                  href="/brief"
                  className="border border-acid bg-acid px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-void hover:bg-void hover:text-acid"
                >
                  Send a brief
                </Link>
              </div>
            </div>
          ) : (
            <ul className="mt-6 grid list-none gap-px border border-white/15 bg-white/15 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((creator) => (
                <li key={creator.id} className="bg-void">
                  <CreatorCard creator={creator} shortlist />
                  <div className="flex border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => setQuickView(creator.id)}
                      className="flex-1 px-4 py-2 text-left font-mono text-[9px] uppercase tracking-[0.14em] text-concrete transition-colors hover:bg-white/[0.04] hover:text-acid"
                    >
                      Quick view +
                    </button>
                    <Link
                      href={`/brief?creator=${creator.id}`}
                      className="border-l border-white/15 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-concrete transition-colors hover:bg-white/[0.04] hover:text-acid"
                    >
                      Brief ↗
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
            {formatCount(filtered.reduce((s, c) => s + c.followers, 0))} COMBINED REACH / {filtered.length} CREATORS ·
            RATES PER DELIVERABLE, USAGE QUOTED SEPARATELY
          </p>
        </div>

        <ShortlistRail creators={creators} onQuickView={setQuickView} />
      </div>

      <CreatorQuickView
        creator={selected}
        open={Boolean(selected)}
        onClose={() => setQuickView(null)}
      />
    </div>
  );
}

function ShortlistRail({
  creators,
  onQuickView,
}: {
  creators: DemoCreator[];
  onQuickView: (id: string) => void;
}) {
  const shortlist = useShortlist();
  const lookup = useMemo(() => new Map(creators.map((c) => [c.id, c])), [creators]);

  if (!shortlist.ready) {
    return (
      <aside className="border border-white/15 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_SHORTLIST</p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">LOADING…</p>
      </aside>
    );
  }

  const items = (shortlist.list?.items ?? []).map((item) => ({
    ...item,
    creator: lookup.get(item.creatorId),
  }));
  const known = items.filter((i) => i.creator);

  return (
    <aside className="border border-white/15 lg:sticky lg:top-24">
      <div className="flex items-center justify-between border-b border-white/15 bg-acid px-4 py-2.5 text-void">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">GZ_SHORTLIST</span>
        <span className="font-mono text-[10px] tabular-nums tracking-[0.1em]">
          {String(shortlist.count).padStart(2, '0')}
        </span>
      </div>

      <div className="p-4">
        {known.length === 0 ? (
          <p className="text-[13px] leading-relaxed text-industrial">
            Nothing on the list yet. Hit <span className="text-acid">+</span> on any creator to build a
            shortlist, then turn it into a brief in one click.
          </p>
        ) : (
          <ul className="space-y-2">
            {known.map(({ creator, note }) => (
              <li key={creator!.id} className="border border-white/15">
                <div className="flex items-start justify-between gap-2 p-2.5">
                  <button
                    type="button"
                    onClick={() => onQuickView(creator!.id)}
                    className="text-left"
                  >
                    <p className="font-sans text-[12px] font-bold uppercase leading-tight tracking-[-0.01em] text-offwhite hover:text-acid">
                      {creator!.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
                      {creator!.niche} · {formatCount(creator!.followers)} · {formatMoney(creator!.rateMin)}+
                    </p>
                    {note && <p className="mt-1 text-[11px] leading-snug text-industrial">{note}</p>}
                  </button>
                  <button
                    type="button"
                    onClick={() => shortlist.remove(creator!.id)}
                    aria-label={`Remove ${creator!.name} from shortlist`}
                    className="shrink-0 px-1 font-mono text-[11px] text-concrete transition-colors hover:text-red-400"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
          {known.length > 0 && (
            <>
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
                <span>COMBINED REACH</span>
                <span className="text-offwhite">
                  {formatCount(known.reduce((s, i) => s + i.creator!.followers, 0))}
                </span>
              </p>
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-concrete">
                <span>EST. CREATOR FEES</span>
                <span className="text-offwhite">
                  {formatMoney(known.reduce((s, i) => s + Math.round((i.creator!.rateMin + i.creator!.rateMax) / 2), 0))}
                </span>
              </p>
            </>
          )}
          <Link
            href="/shortlist"
            className="flex h-10 items-center justify-between border border-acid bg-acid px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-void transition-colors duration-fast hover:bg-void hover:text-acid"
          >
            Open shortlist
            <span aria-hidden="true">↗</span>
          </Link>
          <p className="text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            SAVED IN THIS BROWSER · NO ACCOUNT NEEDED
          </p>
        </div>
      </div>
    </aside>
  );
}
