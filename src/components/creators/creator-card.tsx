import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ShortlistToggle } from '@/components/shortlist/shortlist-toggle';
import { formatCount, formatMoney } from '@/lib/utils';
import { baseFeeFor } from '@/lib/estimate';
import type { DemoCreator } from '@/lib/roster';

export function CreatorCard({ creator, shortlist = false }: { creator: DemoCreator; shortlist?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col border border-white/15 bg-void transition-colors duration-fast hover:border-acid/60">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-concrete">{creator.code}</span>
        <Badge variant={creator.availability ? 'success' : 'muted'}>
          {creator.availability ? 'Available' : 'On hold'}
        </Badge>
      </div>

      <Link href={`/creators/${creator.id}`} className="relative block aspect-[4/5] overflow-hidden border-b border-white/15 bg-white/[0.02]">
        <span className="pointer-events-none absolute inset-0 gz-grid-lines opacity-60" aria-hidden="true" />
        <span
          className="pointer-events-none absolute inset-0 bg-grain opacity-[0.1] mix-blend-screen"
          aria-hidden="true"
        />
        <span className="absolute inset-0 flex items-center justify-center font-sans text-6xl font-black tracking-[-0.06em] text-white/[0.15] transition-transform duration-300 group-hover:scale-105">
          {creator.name.slice(0, 2)}
        </span>
        <span className="absolute bottom-0 left-0 border-r border-t border-white/15 bg-void px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-industrial">
          {creator.niche}
        </span>
        <span className="absolute right-2 top-2 border border-white/15 bg-void/80 px-1.5 py-0.5 font-mono text-[10px] tabular-nums tracking-[0.1em] text-industrial">
          {formatCount(creator.followers)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-sans text-lg font-black uppercase leading-none tracking-[-0.02em] text-offwhite">
          <Link href={`/creators/${creator.id}`} className="transition-colors duration-fast hover:text-acid">
            {creator.name}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-concrete">{creator.city}</p>
        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-industrial">{creator.headline}</p>

        <div className="mt-4 flex flex-wrap gap-1">
          {creator.platforms.slice(0, 3).map((p) => (
            <span
              key={p.platform}
              className="border border-white/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-industrial"
            >
              {p.platform} {formatCount(p.followers)}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/15 pt-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">RATE / POST</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-offwhite">
              {formatMoney(creator.rateMin)}–{formatMoney(creator.rateMax)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {shortlist && (
              <ShortlistToggle creatorId={creator.id} creatorName={creator.name} />
            )}
            <Link
              href={`/creators/${creator.id}`}
              aria-label={`View ${creator.name}`}
              className="flex h-8 w-8 items-center justify-center border border-white/20 font-mono text-xs text-acid transition-colors duration-fast hover:border-acid hover:bg-acid hover:text-void"
            >
              ↗
            </Link>
          </div>
        </div>

        {shortlist && (
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">
            INDICATIVE FROM {formatMoney(baseFeeFor(creator))} · USAGE EXTRA
          </p>
        )}
      </div>
    </article>
  );
}
