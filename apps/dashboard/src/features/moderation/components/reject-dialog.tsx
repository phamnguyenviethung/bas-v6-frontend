import { IconBan, IconLoader2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import { Textarea } from '@bas/ui/components/ui/textarea';
import type { RejectDialogModel } from '../types';

export function RejectDialog(model: RejectDialogModel) {
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent className='reject-confirm-dialog' showCloseButton={false}>
        <DialogClose asChild>
          <Button
            variant='ghost'
            size='icon-sm'
            className='reject-dialog-close'
            disabled={model.rejecting}
            aria-label='Đóng xác nhận từ chối'
          >
            <IconX aria-hidden='true' />
          </Button>
        </DialogClose>
        <DialogHeader className='reject-dialog-header'>
          <DialogTitle>Từ chối confession #{model.shortId}?</DialogTitle>
          <DialogDescription>
            Bài viết sẽ chuyển sang trạng thái Từ chối và rời khỏi danh sách chờ duyệt.
          </DialogDescription>
        </DialogHeader>
        {model.excerpt && <p className='reject-dialog-excerpt'>{model.excerpt}</p>}
        <div className='reject-dialog-field'>
          <label htmlFor='quick-reject-reason' className='reject-dialog-label'>
            Lý do từ chối <span>(tùy chọn)</span>
          </label>
          <Textarea
            id='quick-reject-reason'
            value={model.reason}
            onChange={(event) => model.setReason(event.target.value)}
            maxLength={500}
            rows={3}
            placeholder='Nhập lý do để lưu vào lịch sử kiểm duyệt…'
            disabled={model.rejecting}
            className='reject-dialog-textarea'
          />
        </div>
        {model.error && (
          <p className='inline-error reject-dialog-error' role='alert'>
            {model.error}
          </p>
        )}
        <div className='reject-dialog-footer'>
          <Button type='button' variant='outline' onClick={model.close} disabled={model.rejecting}>
            Hủy
          </Button>
          <Button type='button' variant='destructive' onClick={model.confirm} disabled={model.rejecting}>
            {model.rejecting ? (
              <IconLoader2 className='spin' aria-hidden='true' />
            ) : (
              <IconBan aria-hidden='true' />
            )}
            {model.rejecting ? 'Đang từ chối…' : 'Xác nhận từ chối'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
