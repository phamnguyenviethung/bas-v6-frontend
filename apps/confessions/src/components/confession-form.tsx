import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useMutation, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { postApiConfessions, postApiConfessionsUploadSignature, type ConfessionPage } from '@bas/api/confessions';
import { IconCheck, IconLoader2, IconPencil, IconSend } from '@tabler/icons-react';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { useVisitorIdentity } from '../hooks/use-visitor-identity';
import { useAttachments } from '../hooks/use-attachments';
import { uploadMedia } from '../lib/upload-media';
import { apiErrorMessage, apiStatus } from '../lib/api-error';
import { mineQueryKey } from '../lib/mine-query';
import type { UploadedAsset } from '../lib/media';
import { AttachmentPicker } from './attachment-picker';
import { IdentityNotice } from './identity-notice';

export function ConfessionForm() {
  const [content, setContent] = useState('');
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const contentInput = useRef<HTMLTextAreaElement>(null);
  const controller = useRef<AbortController | null>(null);
  const submitting = useRef(false);
  const identity = useVisitorIdentity();
  const attachments = useAttachments();
  const queryClient = useQueryClient();

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (sent) successHeading.current?.focus();
  }, [sent]);

  const submission = useMutation({
    retry: false,
    mutationFn: async () => {
      if (!identity.data) throw new Error('Chưa nhận diện được trình duyệt. Bạn thử lại nhé.');
      controller.current = new AbortController();
      const signal = controller.current.signal;
      const snapshot = attachments.items;
      const uploaded: (UploadedAsset | undefined)[] = snapshot.map((item) => item.asset);
      let next = 0;
      let uploadFailed = false;
      // Two uploads at a time, keeping the user's original attachment order.
      await Promise.all(
        Array.from({ length: Math.min(2, snapshot.length) }, async () => {
          while (next < snapshot.length && !signal.aborted) {
            const index = next++;
            const item = snapshot[index];
            if (uploaded[index]) continue;
            attachments.update(item.id, { status: 'uploading', error: undefined, progress: 0 });
            try {
              const signature = await postApiConfessionsUploadSignature(signal);
              const asset = await uploadMedia(
                item.file,
                item.type,
                signature,
                (progress) => attachments.update(item.id, { progress }),
                signal
              );
              uploaded[index] = asset;
              attachments.update(item.id, { status: 'uploaded', asset, progress: 100 });
            } catch (error) {
              uploadFailed = true;
              attachments.update(item.id, { status: 'error', error: apiErrorMessage(error) });
            }
          }
        })
      );
      if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      if (uploadFailed)
        throw new Error('Một số tệp chưa tải lên được. Bấm gửi lại để thử các tệp bị lỗi, hoặc bỏ tệp đó.');
      try {
        return await postApiConfessions(
          {
            content: content.trim(),
            visitorId: identity.data,
            media: uploaded
              .filter((item): item is UploadedAsset => Boolean(item))
              .map((asset, position) => ({ ...asset, position }))
          },
          signal
        );
      } catch (error) {
        // The backend cleans Cloudinary assets after verification/persistence failures.
        if (apiStatus(error) !== 429) attachments.invalidateUploads();
        throw error;
      }
    },
    onSuccess: (confession) => {
      if (identity.data) {
        queryClient.setQueriesData<InfiniteData<ConfessionPage>>({ queryKey: mineQueryKey(identity.data) }, (old) => {
          if (!old?.pages.length) return old;
          return {
            ...old,
            pages: old.pages.map((page, index) =>
              index === 0
                ? { ...page, items: [confession, ...page.items.filter((item) => item.id !== confession.id)] }
                : page
            )
          };
        });
        void queryClient.invalidateQueries({ queryKey: mineQueryKey(identity.data) });
      }
      setContent('');
      setTouched(false);
      attachments.clear();
      setSent(true);
    },
    onSettled: () => {
      submitting.current = false;
    }
  });

  const length = content.trim().length;
  const validLength = length >= 100;
  const tooShort = touched && content.length > 0 && length < 100;
  const checkingFiles = attachments.items.some((item) => item.status === 'checking');
  const invalidFiles = attachments.items.some((item) => item.status === 'invalid');
  const canSubmit = validLength && Boolean(identity.data) && !submission.isPending && !checkingFiles && !invalidFiles;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || submitting.current) return;
    submitting.current = true;
    submission.mutate();
  }
  function writeAnother() {
    setSent(false);
    submission.reset();
    requestAnimationFrame(() => contentInput.current?.focus());
  }

  return (
    <div className='confession-card'>
      {sent ? (
        <div className='success-state'>
          <span className='success-icon'>
            <IconCheck size={28} stroke={1.8} aria-hidden='true' />
          </span>
          <h2 ref={successHeading} tabIndex={-1}>
            Đã gửi confession.
          </h2>
          <div className='success-actions'>
            <Button asChild className='h-12 rounded-full px-6'>
              <Link to='/mine'>Xem confession của tôi</Link>
            </Button>
            <Button variant='outline' onClick={writeAnother} className='h-12 rounded-full px-6'>
              Viết bài khác
              <IconPencil data-icon='inline-end' aria-hidden='true' />
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} aria-label='Gửi confession' aria-busy={submission.isPending}>
          <FieldGroup>
            <Field className='confession-field' data-invalid={tooShort || undefined}>
              <FieldLabel htmlFor='confession-content' className='sr-only'>
                Nội dung confession
              </FieldLabel>
              <Textarea
                ref={contentInput}
                id='confession-content'
                name='content'
                autoComplete='off'
                placeholder='Viết confession của bạn…'
                value={content}
                onChange={(event) => {
                  setContent(event.target.value);
                  if (submission.isError) submission.reset();
                }}
                onBlur={() => setTouched(true)}
                minLength={100}
                rows={10}
                className='min-h-72 resize-y rounded-2xl p-5'
                aria-invalid={tooShort}
                aria-describedby={`confession-help confession-count${tooShort ? ' confession-validation' : ''}`}
                disabled={submission.isPending}
                required
              />
              <div className='editor-meta'>
                <FieldDescription id='confession-help'>Tối thiểu 100 ký tự.</FieldDescription>
                <span id='confession-count' className='character-count'>
                  {length.toLocaleString('vi-VN')} ký tự
                </span>
              </div>
              {tooShort && <FieldError id='confession-validation'>Nội dung cần thêm {100 - length} ký tự.</FieldError>}
            </Field>
          </FieldGroup>
          <AttachmentPicker attachments={attachments} disabled={submission.isPending} />
          <IdentityNotice identity={identity} />
          {submission.isError && (
            <Alert variant='destructive' className='mt-4'>
              <AlertDescription>{apiErrorMessage(submission.error)}</AlertDescription>
            </Alert>
          )}
          <div className='composer-actions'>
            <p>Nội dung được chia sẻ với cộng đồng.</p>
            <Button type='submit' className='h-12 rounded-full px-6' disabled={!canSubmit}>
              {submission.isPending ? (
                <>
                  <IconLoader2 className='loading-icon' data-icon='inline-start' aria-hidden='true' />
                  Đang gửi…
                </>
              ) : (
                <>
                  Gửi confession
                  <IconSend data-icon='inline-end' aria-hidden='true' />
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
