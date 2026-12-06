'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArtistCard } from '@/components/roster/artist-card';
import { Input, Select } from '@/components/ui/input';
import type { DemoArtist } from '@/lib/roster';
import { formatCount } from '@/lib/utils';

type Sort = 'draw' | 'fee-low' | 'fee-high' | 'reach';

const chip =
  'border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-fast';

export function RosterFilters({
  artists,
  genres,
  platforms,
}: {
  artists: DemoArtist[];
  genres: string[];
  platforms: string[];
}) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [minDraw, setMinDraw] = useState('0');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('draw');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = artists.filter((a) => {
      if (genre !== 'all' && a.genre !== genre) return false;
      if (platform !== 'all' && !a.platforms.some((p) => p.platform === platform)) return false;
      if (availableOnly && !a.availability) return false;
      if (Number(minDraw) > 0 && a.draw < Number(minDraw)) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.genre.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.headline.toLowerCase().includes(q) ||
        a.platforms.some((p) => p.handle.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'fee-low') return a.feeMin - b.feeMin;
      if (sort === 'fee-high') return b.feeMax - a.feeMax;
      if (sort === 'reach') return b.followers - a.followers;
      return b.draw - a.draw;
    });
  }, [artists, query, genre, platform, minDraw, availableOnly, sort]);

  const reset = () => {
    setQuery('');
    setGenre('all');
    setPlatform('all');
    setMinDraw('0');
    setAvailableOnly(false);
    setSort('draw');
  };

  return (
    <div>
      <div className="border border-white/15">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_FILTER</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
            {String(filtered.length).padStart(2, '0')} / {String(artists.length).padStart(2, '0')} ARTISTS
          </span>
        </div>

        <div className="grid gap-3 p-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <label htmlFor="roster-search" className="gz-label mb-2 block">
              Search
            </label>
            <Input
              id="roster-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="NAME, GENRE, CITY, HANDLE"
              className="h-10 text-xs"
            />
          </div>
          <div>
            <label htmlFor="roster-genre" className="gz-label mb-2 block">
              Genre
            </label>
            <Select id="roster-genre" value={genre} onChange={(e) => setGenre(e.target.value)} className="h-10 text-xs">
              <option value="all">ALL GENRES</option>
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g.toUpperCase()}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="roster-platform" className="gz-label mb-2 block">
              Platform
            </label>
            <Select
              id="roster-platform"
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
            <label htmlFor="roster-draw" className="gz-label mb-2 block">
              Min draw
            </label>
            <Select id="roster-draw" value={minDraw} onChange={(e) => setMinDraw(e.target.value)} className="h-10 text-xs">
              <option value="0">ANY DRAW</option>
              <option value="250">250+</option>
              <option value="400">400+</option>
              <option value="600">600+</option>
              <option value="800">800+</option>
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
            {(['draw', 'fee-low', 'fee-high', 'reach'] as Sort[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={sort === option}
                onClick={() => setSort(option)}
                className={`${chip} ${
                  sort === option ? 'border-acid bg-acid text-void' : 'border-white/25 text-industrial hover:border-white/50'
                }`}
              >
                {option === 'draw' ? 'DRAW' : option === 'fee-low' ? 'FEE ↑' : option === 'fee-high' ? 'FEE ↓' : 'REACH'}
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
          <p className="font-sans text-lg font-bold uppercase text-offwhite">No artists match</p>
          <p className="mt-2 text-sm text-industrial">
            Send a request instead — we source outside the public roster.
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
              href="/book"
              className="border border-acid bg-acid px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-void hover:bg-void hover:text-acid"
            >
              Request a date
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((artist) => (
            <div key={artist.id} className="bg-void">
              <ArtistCard artist={artist} />
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">
        {formatCount(filtered.reduce((s, a) => s + a.followers, 0))} COMBINED REACH / {filtered.length} ARTISTS ·
        FEES ARE PER SET, TRAVEL AND RIDER QUOTED SEPARATELY
      </p>
    </div>
  );
}
