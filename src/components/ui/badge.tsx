import * as React from 'react';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger' | 'sky';

const variants: Record<Variant, string> = {
  default: 'bg-slate-900 text-white border-transparent',
  secondary: 'bg-slate-100 text-slate-700 border-slate-200',
  outline: 'text-slate-700 border-slate-200 bg-white',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  sky: 'bg-sky-50 text-sky-700 border-sky-200',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'secondary', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        variants[variant],
        className
      )}
      {...props}
    />
  )
);
Badge.displayName = 'Badge';

/** Status → badge colour map shared by dashboards. */
export function statusVariant(status: string): Variant {
  const s = status.toUpperCase();
  if (['ACTIVE', 'APPROVED', 'PAID', 'COMPLETED', 'WON'].includes(s)) return 'success';
  if (['DRAFT', 'PENDING', 'NEW', 'REVIEWING', 'SUBMITTED'].includes(s)) return 'warning';
  if (['CANCELLED', 'REJECTED', 'FAILED', 'OVERDUE', 'LOST'].includes(s)) return 'danger';
  if (['SENT', 'REVISION_REQUESTED'].includes(s)) return 'sky';
  return 'secondary';
}
