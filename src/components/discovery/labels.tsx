import { Badge } from '@/components/ui/badge';
import type { Freshness, ScoreBreakdown } from '@/lib/discovery/types';
import { cn } from '@/lib/utils';

export const VERIFICATION_LABELS = [
  'Discovered',
  'Profile checked',
  'Performance verified',
  'Campaign ready',
] as const;

export function VerificationBadge({ level }: { level: 1 | 2 | 3 | 4 }) {
  const variant = level >= 3 ? 'success' : level === 2 ? 'default' : 'muted';
  return (
    <Badge variant={variant} className="whitespace-nowrap">
      L{level} · {VERIFICATION_LABELS[level - 1]}
    </Badge>
  );
}

export function FreshnessBadge({ freshness }: { freshness: Freshness }) {
  const variant =
    freshness.tier === 'fresh' ? 'success' : freshness.tier === 'recent' ? 'default' : freshness.tier === 'stale' ? 'warning' : 'danger';
  return (
    <Badge variant={variant} className="whitespace-nowrap">
      {freshness.label} · {freshness.days}d
    </Badge>
  );
}

export function ScoreBadge({ score }: { score: ScoreBreakdown }) {
  const tone =
    score.band.tone === 'excellent'
      ? 'border-acid bg-acid text-void'
      : score.band.tone === 'strong'
        ? 'border-acid/70 text-acid'
        : score.band.tone === 'good'
          ? 'border-white/40 text-offwhite'
          : score.band.tone === 'moderate'
            ? 'border-amber-400/50 text-amber-300'
            : 'border-red-500/40 text-red-400';
  return (
    <span className={cn('inline-flex items-baseline gap-1 border px-2 py-1 font-mono text-[11px] tabular-nums tracking-[0.06em]', tone)}>
      <span className="text-[13px] font-semibold">{score.score}</span>
      <span className="text-[9px] uppercase tracking-[0.12em] opacity-70">/100</span>
    </span>
  );
}

export function ConfidenceNote({ score }: { score: ScoreBreakdown }) {
  return (
    <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
      SCORE COVERAGE {score.coverage}% · {score.confidence.toUpperCase()} CONFIDENCE ·{' '}
      {score.coverage < 100 ? 'MISSING DATA EXCLUDED, NOT SCORED AS ZERO' : 'ALL COMPONENTS HAD DATA'}
    </p>
  );
}

/** Horizontal strength bar — flat fill, square ends, per the design language. */
export function StrengthBar({ strength, muted }: { strength: number | null; muted?: boolean }) {
  if (strength === null) {
    return (
      <span className="flex h-1.5 w-full items-center border border-dashed border-white/25" aria-hidden="true">
        <span className="sr-only">No data</span>
      </span>
    );
  }
  return (
    <span className="block h-1.5 w-full bg-white/10" aria-hidden="true">
      <span
        className={cn('block h-full', muted ? 'bg-industrial' : 'bg-acid')}
        style={{ width: `${Math.max(2, Math.round(strength * 100))}%` }}
      />
    </span>
  );
}
