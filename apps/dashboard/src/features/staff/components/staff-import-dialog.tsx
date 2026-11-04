import { IconCheck, IconLoader2, IconMailPlus } from '@tabler/icons-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@bas/ui/components/ui/dialog';
import { Button } from '@bas/ui/components/ui/button';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { Field, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import type { StaffImportModel } from '../types';
export function StaffImportDialog({ model }: { model: StaffImportModel }) {
  return (
    <Dialog
      open={model.open}
      onOpenChange={(open) => {
        if (!open) model.close();
      }}
    >
      <DialogContent className='staff-import-dialog' showCloseButton={!model.pending}>
        <DialogHeader>
          <DialogTitle>Import nhân sự bằng email</DialogTitle>
          <DialogDescription>
            Tạo tài khoản đăng nhập Google. Mỗi người sẽ tự hoàn thiện hồ sơ khi vào workspace lần đầu.
          </DialogDescription>
        </DialogHeader>
        {model.result ? (
          <div className='staff-import-result' role='status'>
            <span className='staff-import-success'>
              <IconCheck aria-hidden='true' />
            </span>
            <h3>Đã thêm {model.result.imported.length} nhân sự</h3>
            <p>
              {model.result.skipped.length
                ? `Bỏ qua ${model.result.skipped.length} email đã có tài khoản.`
                : 'Các tài khoản đã sẵn sàng đăng nhập bằng Google.'}
            </p>
            {model.result.skipped.length > 0 && (
              <details>
                <summary>Email đã tồn tại</summary>
                <ul>
                  {model.result.skipped.map((email) => (
                    <li key={email}>{email}</li>
                  ))}
                </ul>
              </details>
            )}
            <Button onClick={model.close}>Hoàn tất</Button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              model.submit();
            }}
          >
            <FieldGroup>
              <Field data-invalid={Boolean(model.error)}>
                <FieldLabel htmlFor='staff-import-emails'>Danh sách email</FieldLabel>
                <Textarea
                  id='staff-import-emails'
                  value={model.input}
                  onChange={(event) => model.setInput(event.target.value)}
                  rows={7}
                  maxLength={32768}
                  placeholder={'ban-a@gmail.com\nban-b@gmail.com'}
                  disabled={model.pending}
                  autoComplete='off'
                  autoCapitalize='none'
                  spellCheck={false}
                  aria-invalid={Boolean(model.error)}
                  aria-describedby={model.error ? 'staff-import-error' : 'staff-import-help'}
                />
                <p id='staff-import-help' className='staff-import-help'>
                  Mỗi email một dòng, hoặc cách nhau bằng dấu phẩy. Tối đa 100 email/lần.
                </p>
                {model.error && <FieldError id='staff-import-error'>{model.error}</FieldError>}
              </Field>
            </FieldGroup>
            {model.input.trim() && (
              <p className='staff-import-help'>
                {model.count} email khác nhau{model.duplicates ? ` · Gộp ${model.duplicates} email trùng` : ''}
              </p>
            )}
            {model.saveError && (
              <p role='alert' className='inline-error'>
                {model.saveError}
              </p>
            )}
            <div className='staff-import-actions'>
              <Button type='button' variant='ghost' disabled={model.pending} onClick={model.close}>
                Hủy
              </Button>
              <Button type='submit' disabled={model.pending}>
                {model.pending ? (
                  <IconLoader2 className='spin' aria-hidden='true' />
                ) : (
                  <IconMailPlus aria-hidden='true' />
                )}
                {model.pending ? 'Đang import…' : 'Import email'}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
