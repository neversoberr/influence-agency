'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { CreatorCard } from '@/components/creators/creator-card';
import { Input, Select } from '@/components/ui/input';
import type { DemoCreator } from '@/lib/roster';
import { formatCount } from '@/lib/utils';

type Sort = 'reach' | 'engagement' | 'rate-low' | 'rate-high';

export function RosterFilters({
  creators,
  niches,
  platforms,
}: {
  creators: DemoCreator[];
  niches: string[];
  platforms: string[];
}) {
  const [query, setQuery] = useState('');
  const [niche, setNiche] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [minReach, setMinReach] = useState('0');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('reach');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = creators.filter((c) => {
      if (niche !== 'all' && c.niche !== niche) return false;
      if (platform !== 'all' && !c.platforms.some((p) => p.platform === platform)) return false;
      if (availableOnly && !c.availability) return false;
      if (Number(minReach) > 0 && c.followers < Number(minReach)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.platforms.some((p) => p.handle.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'engagement') return b.engagement - a.engagement;
      if (sort === 'rate-low') return a.rateMin - b.rateMin;
      if (sort === 'rate-high') return b.rateMax - a.rateMax;
      return b.followers - a.followers;
    });
  }, [creators, query, niche, platform, minReach, availableOnly, sort]);

  const reset = () => {
    setQuery('');
    setNiche('all');
    setPlatform('all');
    setMinReach('0');
    setAvailableOnly(false);
    setSort('reach');
  };

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <label htmlFor="roster-search" className="sr-only">
              Search creators
            </label>
            <Input
              id="roster-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, niche, handle or city"
              className="pl-9"
            />
          </div>
          <div>
            <label htmlFor="roster-niche" className="sr-only">
              Niche
            </label>
            <Select id="roster-niche" value={niche} onChange={(e) => setNiche(e.target.value)}>
              <option value="all">All niches</option>
              {niches.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="roster-platform" className="sr-only">
              Platform
            </label>
            <Select id="roster-platform" value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option value="all">All platforms</option>
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="roster-reach" className="sr-only">
              Minimum reach
            </label>
            <Select id="roster-reach" value={minReach} onChange={(e) => setMinReach(e.target.value)}>
              <option value="0">Any reach</option>
              <option value="50000">50K+</option>
              <option value="100000">100K+</option>
              <option value="250000">250K+</option>
              <option value="500000">500K+</option>
            </Select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              Available now
            </label>
            <label htmlFor="roster-sort" className="sr-only">
              Sort by
            </label>
            <Select
              id="roster-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 w-auto"
            >
              <option value="reach">Sort: reach</option>
              <option value="engagement">Sort: engagement</option>
              <option value="rate-low">Sort: lowest rate</option>
              <option value="rate-high">Sort: highest rate</option>
            </Select>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-500">
              {filtered.length} of {creators.length} creators
            </span>
            <button type="button" onClick={reset} className="font-medium text-sky-700 hover:text-sky-800">
              Reset
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-semibold text-slate-900">No creators match those filters</p>
          <p className="mt-1 text-sm text-slate-600">
            Send a brief instead — we will source outside the public roster.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Clear filters
            </button>
            <Link
              href="/brief"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Send a brief
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-slate-500">
        Showing {formatCount(filtered.reduce((s, c) => s + c.followers, 0))} combined reach across{' '}
        {filtered.length} creators. Rates are per-post starting points; usage rights and
        amplification are quoted separately.
      </p>
    </div>
  );
}
