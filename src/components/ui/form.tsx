import * as React from 'react';

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {}

const Form = React.forwardRef<HTMLFormElement, FormProps>(({ className, ...props }, ref) => {
  return (
    <form ref={ref} className={['', className].join(' ')} {...props} />
  );
});
Form.displayName = 'Form';

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {}

const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(({ className, ...props }, ref) => {
  return (
    <div ref={ref} className={['mb-6', className].join(' ')} {...props} />
  );
});
FormField.displayName = 'FormField';

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(({ className, ...props }, ref) => {
  return (
    <label ref={ref} className={['block text-sm font-medium text-slate-700 mb-1', className].join(' ')} {...props} />
  );
});
FormLabel.displayName = 'FormLabel';

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={[
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      ].join(' ')}
      {...props}
    />
  );
});
FormInput.displayName = 'FormInput';

export interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={[
        'flex h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      ].join(' ')}
      {...props}
    />
  );
});
FormTextarea.displayName = 'FormTextarea';

export interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(({ className, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={[
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      ].join(' ')}
      {...props}
    />
  );
});
FormSelect.displayName = 'FormSelect';

export interface FormMessageProps extends React.HTMLAttributes<HTMLSpanElement> {}

const FormMessage = React.forwardRef<HTMLSpanElement, FormMessageProps>(({ className, ...props }, ref) => {
  return (
    <span ref={ref} className={['text-sm text-destructive', className].join(' ')} {...props} />
  );
});
FormMessage.displayName = 'FormMessage';

export { Form, FormField, FormLabel, FormInput, FormTextarea, FormSelect, FormMessage };