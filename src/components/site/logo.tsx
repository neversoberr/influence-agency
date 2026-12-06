import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className, invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2.5', className)} aria-label="Influence Agency home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 text-sm font-bold text-white shadow-sm">
        IA
      </span>
      <span className={cn('text-lg font-bold tracking-tight', invert ? 'text-white' : 'text-slate-900')}>
        Influence<span className="text-sky-500">Agency</span>
      </span>
    </Link>
  );
}
