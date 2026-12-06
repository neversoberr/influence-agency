'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { parseBrief } from '@/lib/discovery/brief';
import { DEFAULT_BRIEF } from '@/lib/discovery/search';

const EXAMPLES = [
  'Find Indian fashion influencers with 50K–100K followers who regularly create affordable outfit styling Reels. Prioritise budget-friendly fashion content in Hindi or English.',
  'Fashion creators in Mumbai and Pune posting outfit ideas Reels in the last 90 days, engagement above 4%, any language.',
  'Affordable ethnic wear creators across India, 50k to 100k followers, Reels, last 6 months.',
];

/**
 * Natural-language brief → structured filters.
 *
 * The parse is deterministic and shown in full before a search runs, including
 * anything it could not use, so the user can correct the engine instead of
 * guessing what it decided.
 */
export function BriefComposer() {
  const [text, setText] = useState(EXAMPLES[0]);
  const parsed = useMemo(() => parseBrief(text), [text]);
  const href = useMemo(() => {
    const params = new URLSearchParams();
    if (parsed.brief.cities.length) params.set('city', parsed.brief.cities[0]);
    if (parsed.brief.languages.length) params.set('lang', parsed.brief.languages[0]);
    params.set('min', String(parsed.brief.followers.min));
    params.set('max', String(parsed.brief.followers.max));
    return `/discovery?${params.toString()}`;
  }, [parsed]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <div className="border border-white/15">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_NL_BRIEF</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">Deterministic parse</span>
        </div>
        <div className="p-4">
          <label htmlFor="nl-brief" className="gz-label mb-2 block">
            Describe the campaign
          </label>
          <textarea
            id="nl-brief"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="w-full border border-white/25 bg-transparent px-3 py-2.5 font-mono text-[12px] leading-relaxed text-offwhite placeholder:text-concrete/70 hover:border-white/40 focus-visible:border-acid focus-visible:outline-none"
            placeholder="FIND INDIAN FASHION CREATORS WITH 50K–100K FOLLOWERS…"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((example, index) => (
              <button
                key={example}
                type="button"
                onClick={() => setText(example)}
                className="border border-white/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-industrial hover:border-acid hover:text-acid"
              >
                Example {index + 1}
              </button>
            ))}
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
            Keywords are expanded from the brief and only affect ranking. Filters only exclude on facts — follower
            range, country, city, language, format and lookback window.
          </p>
        </div>
      </div>

      <div className="border border-white/15">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_PARSED_FILTERS</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">
            {parsed.extractions.filter((e) => e.assumed).length} assumed
          </span>
        </div>
        <ul className="divide-y divide-white/10">
          {parsed.extractions.map((extraction) => (
            <li key={`${extraction.field}-${extraction.value}`} className="px-4 py-2.5">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">{extraction.field}</span>
                <span className={`text-right font-mono text-[10px] ${extraction.assumed ? 'text-amber-300' : 'text-offwhite'}`}>
                  {extraction.assumed ? 'ASSUMED · ' : ''}
                  {extraction.value}
                </span>
              </div>
              <p className="mt-0.5 text-right font-mono text-[8px] uppercase tracking-[0.08em] text-concrete">
                from “{extraction.evidence}”
              </p>
            </li>
          ))}
        </ul>
        {parsed.unmatched.length > 0 && (
          <div className="border-t border-white/15 px-4 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">IGNORED WORDS</p>
            <p className="mt-1 font-mono text-[10px] text-industrial">{parsed.unmatched.join(' · ')}</p>
          </div>
        )}
        <div className="border-t border-white/15 p-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={href}
              className="flex h-11 items-center justify-center border border-acid bg-acid px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-void hover:bg-void hover:text-acid"
            >
              Run search ↗
            </Link>
            <Link
              href="/discovery"
              className="flex h-11 items-center justify-center border border-white/25 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial hover:border-acid hover:text-acid"
            >
              Full filters
            </Link>
          </div>
          <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-concrete">
            Search opens with these filters applied. Default brief: {DEFAULT_BRIEF.followers.min.toLocaleString('en-IN')}–
            {DEFAULT_BRIEF.followers.max.toLocaleString('en-IN')} followers, Reels, {DEFAULT_BRIEF.lookbackDays}-day lookback.
          </p>
        </div>
      </div>
    </div>
  );
}
