import Link from 'next/link';
import { allProviders } from '@/lib/discovery/providers/sample';
import { Badge } from '@/components/ui/badge';

/**
 * Honest provenance banner. Every discovery screen carries this so a viewer can
 * never mistake the sample records for live Instagram measurement.
 */
export function SampleNotice({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2 border border-amber-400/40 bg-amber-400/[0.06] px-3 py-2">
        <Badge variant="warning">Illustrative sample data</Badge>
        <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-amber-200/90">
          Not live Instagram measurement · the only operational source is the bundled sample dataset
        </p>
      </div>
    );
  }

  return (
    <div className="border border-amber-400/40 bg-amber-400/[0.05]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/30 px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
          GZ_PROVENANCE / ILLUSTRATIVE SAMPLE DATA
        </span>
        <Link href="/discovery/sources" className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-200 underline underline-offset-4 hover:text-amber-100">
          Source register →
        </Link>
      </div>
      <p className="px-4 py-3 text-[12px] leading-relaxed text-amber-100/90">
        These records are bundled with the product to demonstrate discovery, scoring and
        verification. They are <strong className="font-semibold">not</strong> live Instagram
        measurements and are not real creator claims. {allProviders.filter((p) => p.status() === 'ready').length} of{' '}
        {allProviders.length} provider adapters are operational in this build; the rest require
        credentials, contracts or platform approval that are not present here.
      </p>
    </div>
  );
}
