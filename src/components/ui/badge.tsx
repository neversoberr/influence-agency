import * as React from 'react';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'acid' | 'outline' | 'muted' | 'success' | 'warning' | 'danger';

const variants: Record<Variant, string> = {
  default: 'border-white/25 bg-white/5 text-offwhite',
  acid: 'border-acid bg-acid text-void',
  outline: 'border-white/25 bg-transparent text-industrial',
  muted: 'border-white/10 bg-white/[0.02] text-concrete',
  success: 'border-acid/60 bg-acid/10 text-acid',
  warning: 'border-amber-400/60 bg-amber-400/10 text-amber-300',
  danger: 'border-red-500/60 bg-red-500/10 text-red-400',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[10px] uppercase leading-none tracking-[0.14em]',
        variants[variant],
        className
      )}
      {...props}
    />
  )
);
Badge.displayName = 'Badge';

/** Status → badge treatment shared by dashboards. */
export function statusVariant(status: string): Variant {
  const s = status.toUpperCase();
  if (['ACTIVE', 'APPROVED', 'PAID', 'COMPLETED', 'WON', 'CONFIRMED'].includes(s)) return 'success';
  if (['DRAFT', 'PENDING', 'NEW', 'REVIEWING', 'SUBMITTED', 'HOLD'].includes(s)) return 'warning';
  if (['CANCELLED', 'REJECTED', 'FAILED', 'OVERDUE', 'LOST', 'SOLD OUT'].includes(s)) return 'danger';
  if (['SENT', 'REVISION_REQUESTED', 'INVITED'].includes(s)) return 'acid';
  return 'muted';
}
