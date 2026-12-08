import { useState } from 'react';
import {
  IconAlertTriangle,
  IconArrowsSort,
  IconCheck,
  IconCopy,
  IconEye,
  IconListNumbers,
  IconLoader2,
  IconRefresh,
  IconX
} from '@tabler/icons-react';
import { Alert, AlertDescription, AlertTitle } from '@bas/ui/components/ui/alert';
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
import { ToggleGroup, ToggleGroupItem } from '@bas/ui/components/ui/toggle-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@bas/ui/components/ui/select';
import type { ApprovalDialogModel } from '../types';
import { ApprovalOrderList } from './approval-order-list';

type ApprovalPanel = 'order' | 'preview';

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
        <ApprovalDialogBody {...model} />
      </DialogContent>
    </Dialog>
  );
}

/** Mounted only while the dialog is open, so the panel resets to the preview each time. */
function ApprovalDialogBody(model: ApprovalDialogModel) {
  const [panel, setPanel] = useState<ApprovalPanel>('preview');
  return (
    <>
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
        <DialogDescription>Kiểm tra template của {model.count} bài trước khi xác nhận duyệt và đăng.</DialogDescription>
      </DialogHeader>
      <div className='approval-review-toolbar'>
        <div className='approval-toolbar-field' data-invalid={Boolean(model.validationError) || undefined}>
          <label htmlFor='approval-start-number'>Bắt đầu từ #</label>
          <Input
            id='approval-start-number'
            className='approval-start-input'
            type='text'
            inputMode='numeric'
            autoComplete='off'
            value={model.startNumber}
            onChange={(event) => model.setStartNumber(event.target.value)}
            disabled={model.approving}
            aria-invalid={Boolean(model.validationError)}
            aria-describedby={model.validationError ? 'approval-number-error' : undefined}
          />
        </div>
        <div className='approval-toolbar-field'>
          <span id='approval-sort-label' className='sr-only'>
            Sắp xếp
          </span>
          <Select
            value={model.sortMode}
            onValueChange={(value) => {
              if (value === 'oldest' || value === 'newest') model.setSortMode(value);
            }}
            disabled={model.approving}
          >
            <SelectTrigger className='approval-sort-trigger' aria-labelledby='approval-sort-label'>
              <IconArrowsSort aria-hidden='true' />
              <SelectValue />
            </SelectTrigger>
            <SelectContent position='popper' align='end'>
              <SelectItem value='oldest'>Cũ → mới</SelectItem>
              <SelectItem value='newest'>Mới → cũ</SelectItem>
              {model.sortMode === 'custom' && (
                <SelectItem value='custom' disabled>
                  Tuỳ chỉnh
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>
      {model.validationError && (
        <p id='approval-number-error' className='inline-error' role='alert'>
          {model.validationError}
        </p>
      )}
      <ToggleGroup
        type='single'
        variant='outline'
        spacing={0}
        className='approval-panel-switch'
        value={panel}
        onValueChange={(value) => {
          if (value === 'order' || value === 'preview') setPanel(value);
        }}
        aria-label='Chế độ hiển thị'
      >
        <ToggleGroupItem value='preview'>
          <IconEye aria-hidden='true' />
          Xem trước
        </ToggleGroupItem>
        <ToggleGroupItem value='order'>
          <IconListNumbers aria-hidden='true' />
          Thứ tự ({model.count})
        </ToggleGroupItem>
      </ToggleGroup>
      <div className='approval-review-panels' data-panel={panel}>
        <section className='approval-order-panel' aria-label='Thứ tự đăng'>
          <ApprovalOrderList entries={model.entries} disabled={model.approving} move={model.move} />
        </section>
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
        {model.copied ? 'Đã copy nội dung.' : ''}
      </span>
      {model.copyReminder && (
        <Alert className='approval-copy-reminder'>
          <IconAlertTriangle aria-hidden='true' />
          <AlertTitle>
            {model.copyState === 'stale' ? 'Nội dung đã copy là bản cũ' : 'Bạn chưa copy nội dung'}
          </AlertTitle>
          <AlertDescription>
            {model.copyState === 'stale'
              ? 'Thứ tự hoặc số bắt đầu đã đổi sau lần copy trước. Copy lại để đăng đúng nội dung.'
              : 'Copy nội dung trước khi duyệt để đăng lên page.'}
          </AlertDescription>
          <div className='approval-copy-reminder-actions'>
            <Button size='sm' onClick={model.copyAndConfirm} disabled={model.approving} autoFocus>
              <IconCopy aria-hidden='true' />
              {model.copyState === 'stale' ? 'Copy lại & duyệt' : 'Copy & duyệt'}
            </Button>
            <Button size='sm' variant='ghost' onClick={model.confirmWithoutCopy} disabled={model.approving}>
              Vẫn duyệt
            </Button>
            <Button size='sm' variant='ghost' onClick={model.dismissCopyReminder} disabled={model.approving}>
              Để sau
            </Button>
          </div>
        </Alert>
      )}
      <div className='approval-review-footer'>
        <Button
          variant='outline'
          onClick={model.copy}
          disabled={Boolean(model.validationError) || model.approving}
          data-copy-state={model.copyState}
        >
          {model.copyState === 'current' ? (
            <IconCheck aria-hidden='true' />
          ) : model.copyState === 'stale' ? (
            <IconRefresh aria-hidden='true' />
          ) : (
            <IconCopy aria-hidden='true' />
          )}
          {model.copyState === 'current' ? 'Đã copy' : model.copyState === 'stale' ? 'Copy lại' : 'Copy'}
        </Button>
        <div>
          <Button variant='ghost' onClick={model.close} disabled={model.approving}>
            Hủy
          </Button>
          <Button onClick={model.confirm} disabled={Boolean(model.validationError) || model.approving || !model.count}>
            {model.approving ? <IconLoader2 className='spin' aria-hidden='true' /> : <IconCheck aria-hidden='true' />}
            {model.approving ? 'Đang duyệt…' : `Xác nhận duyệt (${model.count})`}
          </Button>
        </div>
      </div>
    </>
  );
}
