'use client';

import { useShortlist } from '@/components/shortlist/shortlist-provider';
import { cn } from '@/lib/utils';
import { MAX_ITEMS } from '@/lib/shortlist';

type Props = {
  creatorId: string;
  creatorName: string;
  variant?: 'icon' | 'full';
  className?: string;
};

/**
 * Adds/removes a creator from the working shortlist. State is client-side
 * (localStorage) until a brief is sent, so no account is needed to build a list.
 */
export function ShortlistToggle({ creatorId, creatorName, variant = 'icon', className }: Props) {
  const shortlist = useShortlist();
  const added = shortlist.ready && shortlist.has(creatorId);
  const full = shortlist.ready && shortlist.count >= MAX_ITEMS && !added;

  const onClick = () => {
    shortlist.toggle(creatorId);
  };

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={added}
        aria-label={added ? `Remove ${creatorName} from shortlist` : `Add ${creatorName} to shortlist`}
        className={cn(
          'inline-flex h-12 items-center justify-between gap-3 border px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-fast',
          added
            ? 'border-acid bg-acid text-void hover:bg-void hover:text-acid'
            : 'border-white/30 text-offwhite hover:border-acid hover:text-acid',
          className
        )}
      >
        <span>{added ? 'On shortlist' : 'Add to shortlist'}</span>
        <span aria-hidden="true" className="text-[13px]">
          {added ? '✓' : '+'}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={full}
      aria-pressed={added}
      aria-label={
        full
          ? `Shortlist full — ${MAX_ITEMS} creators maximum`
          : added
            ? `Remove ${creatorName} from shortlist`
            : `Add ${creatorName} to shortlist`
      }
      title={full ? 'Shortlist is full' : added ? 'On your shortlist' : 'Add to shortlist'}
      className={cn(
        'flex h-8 w-8 items-center justify-center border font-mono text-xs transition-colors duration-fast disabled:opacity-30',
        added
          ? 'border-acid bg-acid text-void'
          : 'border-white/20 text-acid hover:border-acid hover:bg-acid hover:text-void',
        className
      )}
    >
      <span aria-hidden="true">{added ? '✓' : '+'}</span>
    </button>
  );
}
