import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { Label } from './ui/label';

function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='field-group' className={cn('flex w-full flex-col gap-5', className)} {...props} />;
}

const fieldVariants = cva('group/field flex w-full gap-2', {
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row items-center'
    }
  },
  defaultVariants: { orientation: 'vertical' }
});

function Field({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof fieldVariants>) {
  return <div role='group' data-slot='field' className={cn(fieldVariants({ orientation }), className)} {...props} />;
}

function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return <Label data-slot='field-label' className={cn('font-medium', className)} {...props} />;
}

function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot='field-description'
      className={cn('text-muted-foreground text-sm leading-relaxed', className)}
      {...props}
    />
  );
}

function FieldError({ className, ...props }: React.ComponentProps<'p'>) {
  return <p role='alert' data-slot='field-error' className={cn('text-destructive text-sm', className)} {...props} />;
}

function FieldSet({ className, ...props }: React.ComponentProps<'fieldset'>) {
  return <fieldset data-slot='field-set' className={cn('flex min-w-0 flex-col gap-4', className)} {...props} />;
}
function FieldLegend({ className, ...props }: React.ComponentProps<'legend'>) {
  return <legend data-slot='field-legend' className={cn('mb-3 font-medium', className)} {...props} />;
}
export { FieldSet, FieldLegend, Field, FieldDescription, FieldError, FieldGroup, FieldLabel };
