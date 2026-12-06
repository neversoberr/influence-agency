'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CreatorCard } from '@/components/creators/creator-card';
import { Input, Select } from '@/components/ui/input';
import type { DemoCreator } from '@/lib/roster';
import { formatCount } from '@/lib/utils';

type Sort = 'reach' | 'engagement' | 'rate-low' | 'rate-high';

const chip =
  'border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-fast';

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
  const [minAudience, setMinAudience] = useState('0');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('reach');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = creators.filter((c) => {
      if (niche !== 'all' && c.niche !== niche) return false;
      if (platform !== 'all' && !c.platforms.some((p) => p.platform === platform)) return false;
      if (availableOnly && !c.availability) return false;
      if (Number(minAudience) > 0 && c.followers < Number(minAudience)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.platforms.some((p) => p.handle.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'engagement') return b.engagement - a.engagement;
      if (sort === 'rate-low') return a.rateMin - b.rateMin;
      if (sort === 'rate-high') return b.rateMax - a.rateMax;
      return b.followers - a.followers;
    });
  }, [creators, query, niche, platform, minAudience, availableOnly, sort]);

  const reset = () => {
    setQuery('');
    setNiche('all');
    setPlatform('all');
    setMinAudience('0');
    setAvailableOnly(false);
    setSort('reach');
  };

  return (
    <div>
      <div className="border border-white/15">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FILTER</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
            {String(filtered.length).padStart(2, '0')} / {String(creators.length).padStart(2, '0')} CREATORS
          </span>
        </div>

        <div className="grid gap-3 p-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <label htmlFor="creator-search" className="gz-label mb-2 block">
              Search
            </label>
            <Input
              id="creator-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="NAME, NICHE, CITY, HANDLE"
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
            {(['reach', 'engagement', 'rate-low', 'rate-high'] as Sort[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={sort === option}
                onClick={() => setSort(option)}
                className={`${chip} ${
                  sort === option ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                }`}
              >
                {option === 'reach' ? 'REACH' : option === 'engagement' ? 'ENGAGEMENT' : option === 'rate-low' ? 'RATE ↑' : 'RATE ↓'}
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
          <p className="font-sans text-lg font-bold uppercase text-offwhite">No creators match</p>
          <p className="mt-2 text-sm text-industrial">
            Send a brief instead — we source outside the public roster.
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
        <div className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((creator) => (
            <div key={creator.id} className="bg-void">
              <CreatorCard creator={creator} />
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
        {formatCount(filtered.reduce((s, c) => s + c.followers, 0))} COMBINED REACH / {filtered.length} CREATORS ·
        RATES PER DELIVERABLE, USAGE QUOTED SEPARATELY
      </p>
    </div>
  );
}
