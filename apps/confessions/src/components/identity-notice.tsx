import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
import type { useVisitorIdentity } from '../hooks/use-visitor-identity';

export function IdentityNotice({ identity }: { identity: ReturnType<typeof useVisitorIdentity> }) {
  if (identity.isError)
    return (
      <Alert variant='destructive' className='identity-notice'>
        <AlertDescription>
          Chưa nhận diện được trình duyệt để lưu và xem lại lời nhắn của bạn.
          <Button
            variant='outline'
            className='mt-2 h-11 rounded-full px-4'
            type='button'
            onClick={() => void identity.refetch()}
          >
            Thử nhận diện lại
          </Button>
        </AlertDescription>
      </Alert>
    );
  if (!identity.data)
    return (
      <p className='identity-pending sr-only' role='status'>
        Đang chuẩn bị…
      </p>
    );
  return null;
}
