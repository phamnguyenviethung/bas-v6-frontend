import { IconCheck, IconCopy, IconLoader2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import type { ApprovalDialogModel } from '../types';

export function ApprovalDialog(model: ApprovalDialogModel) {
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent
        className='approval-review-dialog'
        showCloseButton={false}
        onPointerDownOutside={(event) => event.preventDefault()}
      >
        <DialogClose asChild>
          <Button
            variant='ghost'
            size='icon'
            className='approval-review-close'
            disabled={model.approving}
            aria-label='Đóng duyệt confession'
          >
            <IconX aria-hidden='true' />
          </Button>
        </DialogClose>
        <DialogHeader className='approval-review-header'>
          <DialogTitle>Duyệt confession</DialogTitle>
          <DialogDescription>
            Kiểm tra template của {model.count} bài trước khi xác nhận duyệt và đăng.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field data-invalid={Boolean(model.validationError)}>
            <FieldLabel htmlFor='approval-start-number'>Số bắt đầu</FieldLabel>
            <Input
              id='approval-start-number'
              type='text'
              inputMode='numeric'
              autoComplete='off'
              value={model.startNumber}
              onChange={(event) => model.setStartNumber(event.target.value)}
              disabled={model.approving}
              aria-invalid={Boolean(model.validationError)}
              aria-describedby={model.validationError ? 'approval-number-error' : 'approval-number-help'}
            />
            {model.validationError ? (
              <FieldError id='approval-number-error'>{model.validationError}</FieldError>
            ) : (
              <FieldDescription id='approval-number-help'>
                Các bài được đánh số liên tiếp theo thứ tự danh sách.
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
        <div className='approval-template-preview' aria-label='Xem trước template'>
          {model.entries.map((entry, index) => (
            <section key={entry.id} className='approval-template-entry'>
              {index > 0 && (
                <div className='approval-template-divider' aria-hidden='true'>
                  =================
                </div>
              )}
              <p className='approval-template-number'>#{entry.number}</p>
              <p className='approval-template-time'>Gửi vào lúc: {entry.timeString}</p>
              <p className='approval-template-content'>{entry.content}</p>
            </section>
          ))}
        </div>
        {model.copyError && (
          <p className='inline-error' role='alert'>
            {model.copyError}
          </p>
        )}
        {model.error && (
          <p className='inline-error' role='alert'>
            {model.error}
          </p>
        )}
        <span className='sr-only' role='status'>
          {model.copied ? 'Đã copy template.' : ''}
        </span>
        <div className='approval-review-footer'>
          <Button variant='outline' onClick={model.copy} disabled={Boolean(model.validationError) || model.approving}>
            {model.copied ? <IconCheck aria-hidden='true' /> : <IconCopy aria-hidden='true' />}
            {model.copied ? 'Đã copy' : 'Copy template'}
          </Button>
          <div>
            <Button variant='ghost' onClick={model.close} disabled={model.approving}>
              Hủy
            </Button>
            <Button
              onClick={model.confirm}
              disabled={Boolean(model.validationError) || model.approving || !model.count}
            >
              {model.approving ? <IconLoader2 className='spin' aria-hidden='true' /> : <IconCheck aria-hidden='true' />}
              {model.approving ? 'Đang duyệt…' : `Xác nhận duyệt (${model.count})`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
