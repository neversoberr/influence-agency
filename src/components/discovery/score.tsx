import { cn } from '@/lib/utils';
import type { ScoreBreakdown } from '@/lib/discovery/types';

const tones: Record<ScoreBreakdown['band']['tone'], string> = {
  excellent: 'border-acid bg-acid text-void',
  strong: 'border-acid/70 text-acid',
  good: 'border-white/40 text-offwhite',
  moderate: 'border-amber-400/50 text-amber-300',
  low: 'border-red-500/40 text-red-400',
};

export function BandPill({ score }: { score: ScoreBreakdown }) {
  return (
    <span className={cn('inline-flex items-baseline gap-1.5 border px-2 py-1 font-mono text-[10px] tracking-[0.06em]', tones[score.band.tone])}>
      <span className="text-[12px] font-semibold tabular-nums">{score.score}</span>
      <span className="uppercase tracking-[0.1em] opacity-80">{score.band.label}</span>
    </span>
  );
}

export function ScoreSummary({ score }: { score: ScoreBreakdown }) {
  return (
    <div className="border border-white/15">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">GZ_CAMPAIGN_SCORE</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-concrete">{score.band.label}</span>
      </div>
      <div className="flex items-end gap-3 px-4 py-3">
        <p className="font-sans text-5xl font-black leading-none tracking-[-0.04em] text-offwhite">{score.score}</p>
        <div className="pb-1">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-concrete">OUT OF 100</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-acid">COVERAGE {score.coverage}%</p>
        </div>
      </div>
      <p className="border-t border-white/15 px-4 py-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-concrete">
        NORMALISED OVER THE COMPONENTS THAT HAD DATA · {score.confidence.toUpperCase()} CONFIDENCE
      </p>
    </div>
  );
}
