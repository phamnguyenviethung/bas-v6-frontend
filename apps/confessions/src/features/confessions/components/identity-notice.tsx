import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
import type { VisitorIdentity } from '../types';

export function IdentityNotice({ identity }: { identity: VisitorIdentity }) {
  if (identity.status === 'error')
    return (
      <Alert variant='destructive' className='identity-notice'>
        <AlertDescription>
          Chưa tải được thông tin của bạn. Vui lòng thử lại nhé.
          <Button variant='outline' className='mt-2 h-11 rounded-full px-4' type='button' onClick={identity.retry}>
            Thử lại
          </Button>
        </AlertDescription>
      </Alert>
    );
  if (identity.status === 'pending')
    return (
      <p className='identity-pending sr-only' role='status'>
        Đang chuẩn bị…
      </p>
    );
  return null;
}
