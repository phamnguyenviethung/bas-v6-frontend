import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { Link } from '@tanstack/react-router';
import {
  IconCheck,
  IconCopy,
  IconHash,
  IconLoader2,
  IconPencil,
  IconSend,
  IconStack2,
  IconStar,
  IconStarFilled
} from '@tabler/icons-react';
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Textarea } from '@bas/ui/components/ui/textarea';
import type { ConfessionFormViewModel } from '../types';

const STARS = [1, 2, 3, 4, 5] as const;

const STAR_LABELS: Record<number, string> = {
  1: 'Chưa ổn lắm',
  2: 'Tạm được',
  3: 'Ổn',
  4: 'Khá mượt',
  5: 'Rất thích!'
};

export function ConfessionSentState({ form, preview = false }: { form: ConfessionFormViewModel; preview?: boolean }) {
  const { feedback } = form;
  const starRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeStar = feedback.hoveredRating ?? feedback.rating ?? 0;
  const drawerOpen = feedback.rating !== null && !feedback.submitted;
  const focusedStar = feedback.rating ?? 1;

  function handleStarKeyDown(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    if (preview || feedback.isPending) return;
    let next: number | undefined;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(5, current + 1);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(1, current - 1);
    else if (event.key === 'Home') next = 1;
    else if (event.key === 'End') next = 5;
    if (next === undefined) return;
    event.preventDefault();
    feedback.selectRating(next);
    starRefs.current[next - 1]?.focus();
  }

  return (
    <div className='success-state'>
      <div className='success-header'>
        <span className='success-badge' aria-hidden='true'>
          <span className='success-ring' />
          <span className='success-sparks'>
            <span className='success-spark' />
            <span className='success-spark' />
            <span className='success-spark' />
            <span className='success-spark' />
          </span>
          <span className='success-icon'>
            <svg className='success-check-svg' width='28' height='28' viewBox='0 0 28 28' fill='none' aria-hidden='true'>
              <path
                className='success-check-path'
                d='M7.5 14.5 12 19 20.5 9.5'
                pathLength={1}
                stroke='currentColor'
                strokeWidth='2.4'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </span>
        </span>
        <h2 ref={form.successHeading} tabIndex={-1} className='success-title'>
          Confession đã được gửi đi
        </h2>
        <p className='success-subtitle'>
          {form.savedToMine
            ? 'Cảm ơn bạn đã chia sẻ. Bài viết đang chờ duyệt và bạn có thể theo dõi trạng thái trong mục “Của tôi” bất cứ lúc nào.'
            : 'Cảm ơn bạn đã chia sẻ. Bài viết đang chờ duyệt và sẽ được đăng sau khi xem qua (không lưu trong “Của tôi”).'}
        </p>
        <div className='success-meta'>
          <Badge variant='outline' className='mine-status success-status-badge'>
            <span className='mine-status-dot' aria-hidden='true' />
            Đang chờ duyệt
          </Badge>
          {form.sentReceipt && (
            <>
              <button
                type='button'
                className='success-id-chip'
                data-copied={form.sentReceipt.copied || undefined}
                disabled={preview}
                onClick={form.sentReceipt.copy}
                aria-label={
                  form.sentReceipt.copied
                    ? 'Đã sao chép mã confession'
                    : `Sao chép mã confession ${form.sentReceipt.shortId}`
                }
              >
                <IconHash size={13} aria-hidden='true' />
                <span className='success-id-code'>{form.sentReceipt.shortId}</span>
                <span className='success-id-action' aria-hidden='true'>
                  {form.sentReceipt.copied ? (
                    <>
                      <IconCheck size={13} stroke={2.2} />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <IconCopy size={13} stroke={1.8} />
                  )}
                </span>
              </button>
              <span className='sr-only' role='status'>
                {form.sentReceipt.copied ? 'Đã sao chép mã confession.' : ''}
              </span>
            </>
          )}
        </div>
        {form.sentReceipt?.copyError && (
          <p className='success-copy-error' role='alert'>
            {form.sentReceipt.copyError}
          </p>
        )}
        <div className='success-actions'>
          {form.savedToMine && (
            <Button asChild className='h-11 rounded-full px-5'>
              <Link to='/mine'>
                <IconStack2 data-icon='inline-start' aria-hidden='true' />
                Xem confession của tôi
              </Link>
            </Button>
          )}
          <Button
            type='button'
            variant={form.savedToMine ? 'outline' : 'default'}
            onClick={form.writeAnother}
            className='h-11 rounded-full px-5'
          >
            <IconPencil data-icon='inline-start' aria-hidden='true' />
            Viết bài khác
          </Button>
        </div>
      </div>

      <section className='feedback-panel' aria-label='Góp ý trải nghiệm'>
        {feedback.submitted ? (
          <div className='feedback-thanks' role='status' aria-live='polite'>
            <div className='feedback-thanks-head'>
              <span className='feedback-thanks-badge' aria-hidden='true'>
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none' aria-hidden='true'>
                  <path
                    className='feedback-thanks-check'
                    d='M3.5 8.5 6.5 11.5 12.5 5'
                    pathLength={1}
                    stroke='currentColor'
                    strokeWidth='2.1'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </span>
              <div className='feedback-thanks-copy'>
                <strong>Cảm ơn bạn đã góp ý!</strong>
                <span
                  className='feedback-thanks-stars'
                  aria-label={`Đã đánh giá ${feedback.submittedRating ?? 0} trên 5 sao`}
                >
                  {STARS.map((star) =>
                    star <= (feedback.submittedRating ?? 0) ? (
                      <IconStarFilled
                        key={star}
                        size={15}
                        className='feedback-star-filled'
                        style={{ '--star-index': star - 1 } as CSSProperties}
                        aria-hidden='true'
                      />
                    ) : (
                      <IconStar key={star} size={15} className='feedback-star-empty' aria-hidden='true' />
                    )
                  )}
                </span>
              </div>
            </div>
            <p className='feedback-thanks-note'>Chia sẻ của bạn giúp BAS Confession ngày càng tốt hơn.</p>
          </div>
        ) : (
          <>
            <div className='feedback-header'>
              <h3>Trải nghiệm gửi bài hôm nay thế nào?</h3>
            </div>

            <div className='feedback-rating-group'>
              <div
                className='feedback-stars'
                role='radiogroup'
                aria-label='Đánh giá trải nghiệm gửi confession'
                onMouseLeave={() => feedback.hoverRating(null)}
              >
                {STARS.map((star, index) => {
                  const filled = star <= activeStar;
                  const selected = feedback.rating === star;
                  return (
                    <button
                      key={star}
                      ref={(node) => {
                        starRefs.current[index] = node;
                      }}
                      type='button'
                      role='radio'
                      aria-checked={selected}
                      aria-label={`${star} trên 5 sao — ${STAR_LABELS[star]}`}
                      tabIndex={focusedStar === star ? 0 : -1}
                      className='feedback-star'
                      data-filled={filled}
                      data-selected={selected}
                      disabled={preview || feedback.isPending}
                      onMouseEnter={() => {
                        if (!preview && !feedback.isPending) feedback.hoverRating(star);
                      }}
                      onClick={() => {
                        if (!preview && !feedback.isPending) feedback.selectRating(star);
                      }}
                      onKeyDown={(event) => handleStarKeyDown(event, star)}
                    >
                      {filled ? (
                        <IconStarFilled size={24} aria-hidden='true' />
                      ) : (
                        <IconStar size={24} stroke={1.7} aria-hidden='true' />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className='feedback-rating-caption' data-active={activeStar > 0} aria-live='polite'>
                <span key={activeStar} className='feedback-caption-text'>
                  {activeStar > 0 ? STAR_LABELS[activeStar] : 'Chạm chọn số sao để đánh giá nhanh'}
                </span>
              </p>
            </div>

            <div className='feedback-drawer' data-open={drawerOpen} aria-hidden={!drawerOpen}>
              <div className='feedback-drawer-inner' inert={!drawerOpen || undefined}>
                <form
                  className='feedback-form'
                  onSubmit={(event) => {
                    event.preventDefault();
                    feedback.submit();
                  }}
                  aria-label='Gửi góp ý'
                >
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor='confession-feedback-message' className='sr-only'>
                        Lời nhắn góp ý
                      </FieldLabel>
                      <Textarea
                        id='confession-feedback-message'
                        name='feedbackMessage'
                        rows={3}
                        maxLength={feedback.maxLength}
                        placeholder='Chia sẻ điều bạn thích hoặc điểm cần cải thiện…'
                        value={feedback.message}
                        onChange={(event) => feedback.changeMessage(event.target.value)}
                        disabled={preview || feedback.isPending || !drawerOpen}
                        className='feedback-textarea resize-none rounded-xl p-3.5'
                      />
                    </Field>
                  </FieldGroup>

                  {feedback.errorMessage && (
                    <Alert variant='destructive'>
                      <AlertDescription>{feedback.errorMessage}</AlertDescription>
                    </Alert>
                  )}

                  <div className='feedback-footer'>
                    <span className='feedback-count'>
                      {feedback.message.length.toLocaleString('vi-VN')} / {feedback.maxLength.toLocaleString('vi-VN')}
                    </span>
                    <Button
                      type='submit'
                      className='h-10 rounded-full px-5'
                      disabled={preview || !feedback.canSubmit || !drawerOpen}
                    >
                      {feedback.isPending ? (
                        <>
                          <IconLoader2 className='loading-icon' data-icon='inline-start' aria-hidden='true' />
                          Đang gửi…
                        </>
                      ) : (
                        <>
                          <IconSend data-icon='inline-start' aria-hidden='true' />
                          Gửi góp ý
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
