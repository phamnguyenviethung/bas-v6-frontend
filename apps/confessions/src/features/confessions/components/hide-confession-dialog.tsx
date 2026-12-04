import { IconEyeOff, IconLoader2 } from '@tabler/icons-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@bas/ui/components/ui/alert-dialog';
import { Button } from '@bas/ui/components/ui/button';
import type { HideConfessionModel } from '../hooks/use-hide-confession';

export function HideConfessionDialog({ shortId, model }: { shortId: string; model: HideConfessionModel }) {
  return (
    <AlertDialog open={model.open} onOpenChange={model.onOpenChange}>
      <AlertDialogTrigger asChild>
        <Button variant='ghost' size='icon' className='mine-hide' aria-label={`Ẩn confession ${shortId}`}>
          <IconEyeOff aria-hidden='true' />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <IconEyeOff aria-hidden='true' />
          </AlertDialogMedia>
          <AlertDialogTitle>Ẩn confession này?</AlertDialogTitle>
          <AlertDialogDescription>
            Confession #{shortId} sẽ không còn hiển thị trong trang của bạn và không thể hoàn tác. Trạng thái duyệt
            không thay đổi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {model.errorMessage && (
          <p className='mine-hide-error' role='alert'>
            {model.errorMessage}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={model.pending}>Huỷ</AlertDialogCancel>
          <AlertDialogAction
            variant='destructive'
            disabled={model.pending}
            aria-busy={model.pending}
            onClick={(event) => {
              event.preventDefault();
              model.confirm();
            }}
          >
            {model.pending ? (
              <>
                <IconLoader2 data-icon='inline-start' className='loading-icon' aria-hidden='true' />
                Đang ẩn…
              </>
            ) : (
              'Ẩn confession'
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
