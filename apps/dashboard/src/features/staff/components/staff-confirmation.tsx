import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@bas/ui/components/ui/alert-dialog';
import { Button } from '@bas/ui/components/ui/button';
import type { StaffConfirmation as Confirmation } from '../types';
export function StaffConfirmation({
  action,
  cancel,
  confirm,
  pending,
  error
}: {
  action?: Confirmation;
  cancel: () => void;
  confirm: () => void;
  pending: boolean;
  error?: string;
}) {
  return (
    <AlertDialog
      open={Boolean(action)}
      onOpenChange={(open) => {
        if (!open) cancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {action?.kind === 'delete' ? 'Xóa tài khoản nhân sự?' : 'Cập nhật quyền truy cập?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {action?.kind === 'delete'
              ? `Tài khoản và hồ sơ ${action.name} sẽ bị xóa vĩnh viễn. Thao tác này không thể hoàn tác.`
              : `Danh sách vai trò của ${action?.name ?? ''} sẽ được thay thế. Quyền mới có hiệu lực ngay.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && (
          <p role='alert' className='inline-error'>
            {error}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Hủy</AlertDialogCancel>
          <Button variant={action?.kind === 'delete' ? 'destructive' : 'default'} onClick={confirm} disabled={pending}>
            {pending ? 'Đang xử lý…' : 'Xác nhận'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
