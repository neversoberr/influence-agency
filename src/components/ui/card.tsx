import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={['rounded-xl border border-input bg-background shadow-sm', className].join(' ')}
      {...props}
    />
  );
});
Card.displayName = 'Card';

export { Card };