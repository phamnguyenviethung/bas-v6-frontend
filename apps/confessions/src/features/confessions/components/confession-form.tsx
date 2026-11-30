import type { ConfessionFormViewModel } from '../types';
import { Link } from '@tanstack/react-router';
import { useConfessionForm } from '../hooks/use-confession-form';
import { IconCheck, IconLoader2, IconPencil, IconSend } from '@tabler/icons-react';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
import { Switch } from '@bas/ui/components/ui/switch';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { AttachmentPicker } from './attachment-picker';
import { IdentityNotice } from './identity-notice';
import { TrackingHelpPopover } from './tracking-help-popover';
import { ThemeDecoration } from '@/shared/theme/theme-decoration';

export function ConfessionForm() {
  const form = useConfessionForm();
  return <ConfessionFormView form={form} />;
}

export function ConfessionFormView({ form, preview = false }: { form: ConfessionFormViewModel; preview?: boolean }) {
  return (
    <div className='confession-card'>
      {form.sent ? (
        <div className='success-state'>
          <span className='success-icon'>
            <IconCheck size={28} stroke={1.8} aria-hidden='true' />
          </span>
          <h2 ref={form.successHeading} tabIndex={-1}>
            Đã gửi confession.
          </h2>
          <p>
            {form.savedToMine
              ? 'Bài sẽ được đăng sau khi được duyệt.'
              : 'Bài sẽ được đăng sau khi được duyệt (không lưu trong “Của tôi”).'}
          </p>
          <div className='success-actions'>
            {form.savedToMine && (
              <Button asChild className='h-12 rounded-full px-6'>
                <Link to='/mine'>Xem confession của tôi</Link>
              </Button>
            )}
            <Button
              variant={form.savedToMine ? 'outline' : 'default'}
              onClick={form.writeAnother}
              className='h-12 rounded-full px-6'
            >
              Viết bài khác
              <IconPencil data-icon='inline-end' aria-hidden='true' />
            </Button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            form.submit();
          }}
          aria-label='Gửi confession'
          aria-busy={form.isPending}
        >
          <FieldGroup>
            <Field className='confession-field' data-invalid={form.tooShort || undefined}>
              <FieldLabel htmlFor='confession-content' className='sr-only'>
                Nội dung confession
              </FieldLabel>
              <Textarea
                ref={form.contentInput}
                id='confession-content'
                name='content'
                readOnly={preview}
                autoComplete='off'
                placeholder='Viết confession của bạn…'
                value={form.content}
                onChange={(event) => form.changeContent(event.target.value)}
                onBlur={form.blurContent}
                minLength={form.minLength}
                rows={10}
                className='min-h-72 resize-y rounded-2xl p-5'
                aria-invalid={form.tooShort}
                aria-describedby={`confession-help confession-count${form.tooShort ? ' confession-validation' : ''}`}
                disabled={form.isPending}
                required
              />
              <div className='editor-meta'>
                <FieldDescription id='confession-help'>Tối thiểu 100 ký tự.</FieldDescription>
                <span id='confession-count' className='character-count'>
                  {form.length.toLocaleString('vi-VN')} ký tự
                </span>
              </div>
              {form.tooShort && (
                <FieldError id='confession-validation'>Nội dung cần thêm {form.remainingCharacters} ký tự.</FieldError>
              )}
            </Field>
          </FieldGroup>
          <AttachmentPicker attachments={form.attachments} disabled={preview || form.isPending} />
          {form.saveToMine && <IdentityNotice identity={form.identity} />}
          {form.errorMessage && (
            <Alert variant='destructive' className='mt-4'>
              <AlertDescription>{form.errorMessage}</AlertDescription>
            </Alert>
          )}
          <div className='composer-actions'>
            <div className='composer-save-toggle'>
              <Switch
                id='save-to-mine'
                checked={form.saveToMine}
                disabled={preview || form.isPending}
                onCheckedChange={form.changeSaveToMine}
              />
              <FieldLabel htmlFor='save-to-mine' className='composer-save-label'>
                Theo dõi trạng thái
              </FieldLabel>
              <TrackingHelpPopover />
            </div>
            <Button type='submit' className='composer-submit-btn h-12 rounded-full px-6' disabled={!form.canSubmit}>
              <ThemeDecoration slot='submit' />
              {form.isPending ? (
                <>
                  <IconLoader2 className='loading-icon' data-icon='inline-start' aria-hidden='true' />
                  Đang gửi…
                </>
              ) : (
                <>
                  <IconSend data-icon='inline-start' aria-hidden='true' />
                  Gửi confession
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
