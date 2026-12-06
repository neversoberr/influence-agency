import * as React from 'react';
import { cn } from '@/lib/utils';

const field =
  'flex w-full border border-white/25 bg-transparent px-3 py-2.5 font-mono text-sm text-offwhite placeholder:text-concrete/70 transition-colors duration-fast hover:border-white/40 focus-visible:border-acid focus-visible:outline-none focus-visible:ring-0 disabled:opacity-40';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(field, 'h-12', className)} {...props} />
));
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(field, 'min-h-[120px] resize-y', className)} {...props} />
));
Textarea.displayName = 'Textarea';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => (
    <select ref={ref} className={cn(field, 'h-12 appearance-none pr-8 [&>option]:bg-void', className)} {...props}>
      {children}
    </select>
  )
);
Select.displayName = 'Select';

export const Label = ({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label
    className={cn('mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-concrete', className)}
    {...props}
  />
);
