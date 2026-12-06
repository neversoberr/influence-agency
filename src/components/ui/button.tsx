import * as React from 'react';
import { cn } from '@/lib/utils';

type Variant = 'acid' | 'outline' | 'ghost' | 'light' | 'danger';
type Size = 'default' | 'sm' | 'lg' | 'icon';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap border font-mono uppercase tracking-[0.14em] transition-colors duration-fast disabled:pointer-events-none disabled:opacity-40';

const variants: Record<Variant, string> = {
  acid: 'border-acid bg-acid text-void hover:bg-void hover:text-acid',
  outline: 'border-white/30 bg-transparent text-offwhite hover:border-acid hover:bg-acid hover:text-void',
  ghost: 'border-transparent bg-transparent text-industrial hover:text-acid',
  light: 'border-offwhite bg-offwhite text-void hover:border-acid hover:bg-acid',
  danger: 'border-red-500 bg-red-500 text-white hover:bg-void hover:text-red-400',
};

const sizes: Record<Size, string> = {
  default: 'h-11 px-5 text-[11px]',
  sm: 'h-9 px-3.5 text-[10px]',
  lg: 'h-14 px-7 text-xs',
  icon: 'h-11 w-11',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'acid', size = 'default', asChild, children, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(child, { className: cn(classes, child.props.className) });
    }
    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export const buttonVariants = (variant: Variant = 'acid', size: Size = 'default', className?: string) =>
  cn(base, variants[variant], sizes[size], className);
