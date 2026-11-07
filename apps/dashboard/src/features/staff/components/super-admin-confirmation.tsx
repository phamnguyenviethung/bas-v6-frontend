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
export function SuperAdminConfirmation({
  open,
  granting,
  name,
  cancel,
  confirm,
  pending,
  error
}: {
  open: boolean;
  granting: boolean;
  name?: string;
  cancel: () => void;
  confirm: () => void;
  pending: boolean;
  error?: string;
}) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(open) => {
        if (!open) cancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{granting ? 'Cấp quyền Super Admin?' : 'Gỡ quyền Super Admin?'}</AlertDialogTitle>
          <AlertDialogDescription>
            {granting
              ? `${name ?? 'Thành viên'} sẽ có toàn quyền hệ thống, bao gồm quản lý nhân sự và cấp quyền.`
              : `${name ?? 'Thành viên'} sẽ chỉ còn quyền từ các vai trò được gán. Thay đổi có hiệu lực ngay.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && (
          <p className='inline-error' role='alert'>
            {error}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Hủy</AlertDialogCancel>
          <Button onClick={confirm} disabled={pending}>
            {pending ? 'Đang lưu…' : 'Xác nhận thay đổi'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
