import * as React from 'react';
import { cn } from '@/lib/utils';

/** Minimal industrial form primitives. */
export const Form = React.forwardRef<HTMLFormElement, React.FormHTMLAttributes<HTMLFormElement>>(
  ({ className, ...props }, ref) => <form ref={ref} className={cn('space-y-6', className)} {...props} />
);
Form.displayName = 'Form';

export const FormField = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('space-y-2', className)} {...props} />
);

export const FormLabel = ({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label
    className={cn('block font-mono text-[11px] uppercase tracking-[0.18em] text-concrete', className)}
    {...props}
  />
);

const field =
  'w-full border border-white/25 bg-transparent px-3 py-2.5 font-mono text-sm text-offwhite placeholder:text-concrete/70 focus-visible:border-acid focus-visible:outline-none';

export const FormInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(field, 'h-12', className)} {...props} />
);
FormInput.displayName = 'FormInput';

export const FormTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(field, 'min-h-[120px]', className)} {...props} />
));
FormTextarea.displayName = 'FormTextarea';

export const FormSelect = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select ref={ref} className={cn(field, 'h-12 appearance-none [&>option]:bg-void', className)} {...props}>
    {children}
  </select>
));
FormSelect.displayName = 'FormSelect';

export const FormMessage = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('font-mono text-[11px] uppercase tracking-[0.14em] text-red-400', className)} {...props} />
);
