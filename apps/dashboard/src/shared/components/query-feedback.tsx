import { IconInbox, IconRefresh } from '@tabler/icons-react';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
export function QueryError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Alert variant='destructive' className='query-error'>
      <AlertDescription>
        {message}
        <Button variant='outline' onClick={onRetry}>
          <IconRefresh data-icon='inline-start' aria-hidden='true' />
          Thử lại
        </Button>
      </AlertDescription>
    </Alert>
  );
}
export function EmptyRows({ label }: { label: string }) {
  return (
    <div className='table-empty'>
      <IconInbox aria-hidden='true' />
      <strong>{label}</strong>
      <p>Thử thay đổi bộ lọc hoặc tìm kiếm.</p>
    </div>
  );
}
