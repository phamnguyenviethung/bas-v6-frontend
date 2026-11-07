import { useEffect, useRef } from 'react';
import { Button } from '@bas/ui/components/ui/button';

type Props = {
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel?: string;
  destructive?: boolean;
  pending?: boolean;
  error?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function InlineConfirm({
  title,
  description,
  confirmLabel,
  pendingLabel = 'Đang xử lý…',
  destructive = false,
  pending = false,
  error,
  onConfirm,
  onCancel
}: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: false });
  }, []);
  return (
    <section className='inline-confirm' data-destructive={destructive} aria-labelledby='inline-confirm-title'>
      <h3 id='inline-confirm-title' ref={heading} tabIndex={-1}>
        {title}
      </h3>
      <p>{description}</p>
      {error && (
        <p className='inline-error' role='alert'>
          {error}
        </p>
      )}
      <div className='inline-confirm-actions'>
        <Button type='button' variant='outline' onClick={onCancel} disabled={pending}>
          Hủy
        </Button>
        <Button type='button' variant={destructive ? 'destructive' : 'default'} onClick={onConfirm} disabled={pending}>
          {pending ? pendingLabel : confirmLabel}
        </Button>
      </div>
    </section>
  );
}
