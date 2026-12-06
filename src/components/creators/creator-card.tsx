import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatCount, formatRate } from '@/lib/utils';
import type { DemoCreator } from '@/lib/roster';

export function CreatorCard({ creator, compact }: { creator: DemoCreator; compact?: boolean }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-indigo-100 text-base font-bold text-sky-800">
          {creator.name
            .split(' ')
            .map((n) => n[0])
            .join('')}
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-900">
            <Link href={`/influencers/${creator.id}`} className="hover:text-sky-700">
              {creator.name}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-xs text-slate-500">
            {creator.niche} · {creator.location}
          </p>
        </div>
      </div>

      {!compact && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">{creator.headline}</p>}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {creator.platforms.map((p) => (
          <Badge key={p.platform} variant="outline" className="text-[11px]">
            {p.platform} {formatCount(p.followers)}
          </Badge>
        ))}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-sm">
        <div>
          <dt className="text-xs text-slate-500">Total reach</dt>
          <dd className="font-semibold text-slate-900">{formatCount(creator.followers)}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Avg engagement</dt>
          <dd className="font-semibold text-slate-900">{creator.engagement}%</dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between pt-4">
        <span className="text-sm font-semibold text-slate-900">
          {formatRate(creator.rateMin, creator.rateMax)}
          <span className="ml-1 text-xs font-normal text-slate-500">/ post</span>
        </span>
        <Link
          href={`/influencers/${creator.id}`}
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          View profile →
        </Link>
      </div>

      {!creator.availability && (
        <p className="mt-3 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-700">
          Currently booked — join the waitlist
        </p>
      )}
    </article>
  );
}
