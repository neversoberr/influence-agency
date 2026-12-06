import Link from 'next/link';
import { cn } from '@/lib/utils';

/** GATEZERO wordmark: acid block mark + oversized tracked wordmark. */
export function Logo({ className, invert = true }: { className?: string; invert?: boolean }) {
  return (
    <Link
      href="/"
      className={cn('group flex items-baseline gap-2', className)}
      aria-label="GATEZERO home"
    >
      <span className="flex h-8 items-center bg-acid px-1.5 font-mono text-[13px] font-bold leading-none tracking-[-0.04em] text-void">
        GZ
      </span>
      <span
        className={cn(
          'font-sans text-[17px] font-black uppercase leading-none tracking-[-0.02em]',
          invert ? 'text-offwhite' : 'text-void'
        )}
      >
        GATEZERO<span className="align-super text-[9px] font-normal">®</span>
      </span>
    </Link>
  );
}
