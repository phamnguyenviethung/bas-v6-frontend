import * as React from 'react';
import { cn } from 'cn';

function EmptyState({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-state"
      className={cn('flex flex-col', className)}
      {...props}
    />
  );
}

export { EmptyState };
