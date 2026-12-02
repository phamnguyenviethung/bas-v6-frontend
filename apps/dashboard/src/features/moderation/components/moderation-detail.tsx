import { useEffect, useState } from 'react';
import {
  IconBan,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconHistory,
  IconLoader2,
  IconPlayerPlay,
  IconX
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@bas/ui/components/ui/select';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { Textarea } from '@bas/ui/components/ui/textarea';
import { MediaLightbox } from '@bas/ui/components/media-lightbox';
import { QueryError } from '@/shared/components/query-feedback';
import { formatDateTime } from '@bas/utils';
import { statusLabels, type ConfessionStatus, type ModerationDetailModel } from '../types';
import { DetailContent } from './detail-content';
import { ClassificationEditor } from './classification-editor';
import { ReactionPicker } from './reaction-picker';
import { StatusBadge } from './status-badge';

const STATUS_KEYS: ConfessionStatus[] = ['pending', 'published', 'hidden', 'rejected'];

export function ModerationDetail(props: ModerationDetailModel) {
  const editor = props.editor;
  const item = props.item;
  const shortId = item ? item.id.slice(0, 8) : '';
  const [copiedId, setCopiedId] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const busy = Boolean(editor?.saving || props.classificationEditor?.saving);
  const statusChanged = Boolean(editor && item && editor.status !== item.status);

  useEffect(() => {
    setCopiedId(false);
    setHistoryOpen(false);
  }, [props.open, item?.id]);

  const copyId = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(item.id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {}
  };

  return (
    <>
      <Dialog
        open={props.open}
        onOpenChange={(open) => {
          if (!open && !busy) props.onClose();
        }}
      >
        <DialogContent className='moderation-dialog' showCloseButton={false}>
          <div className='detail-sheet-grabber' aria-hidden='true'>
            <span />
          </div>

          <DialogHeader className='moderation-detail-header'>
            <div className='detail-header-main'>
              <div className='detail-header-title-row'>
                <DialogTitle className='detail-header-title'>
                  {item ? `Confession #${shortId}` : 'Chi tiết confession'}
                </DialogTitle>
                {item && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon-xs'
                    className='detail-copy-id-btn'
                    onClick={copyId}
                    title={copiedId ? 'Đã sao chép mã đầy đủ' : 'Sao chép mã đầy đủ'}
                    aria-label={copiedId ? 'Đã sao chép mã đầy đủ' : 'Sao chép mã đầy đủ'}
                  >
                    {copiedId ? (
                      <IconCheck className='detail-copied-icon' aria-hidden='true' />
                    ) : (
                      <IconCopy aria-hidden='true' />
                    )}
                  </Button>
                )}
              </div>
              <DialogDescription className='detail-header-meta'>
                {item
                  ? `Gửi ${formatDateTime(item.createdAt)}${item.statusAppliedAt ? ` · ${item.actorLabel} (${item.appliedTimestamp})` : ''}`
                  : 'Đang tải thông tin confession…'}
              </DialogDescription>
            </div>
            <DialogClose asChild>
              <Button
                type='button'
                variant='ghost'
                size='icon-sm'
                aria-label='Đóng chi tiết'
                className='detail-close-btn'
                disabled={busy}
              >
                <IconX aria-hidden='true' />
              </Button>
            </DialogClose>
          </DialogHeader>

          {props.error ? (
            <div className='detail-error-state'>
              <QueryError message={props.error} onRetry={props.retry} />
            </div>
          ) : props.loading ? (
            <div className='detail-skeleton-body' role='status' aria-label='Đang tải nội dung confession'>
              <div className='detail-skeleton-props'>
                <Skeleton className='h-8 w-52 rounded-lg' />
                <Skeleton className='h-7 w-64 rounded-lg' />
              </div>
              <div className='detail-skeleton-prose'>
                <Skeleton className='h-4 w-full' />
                <Skeleton className='h-4 w-11/12' />
                <Skeleton className='h-4 w-10/12' />
                <Skeleton className='h-4 w-3/4' />
              </div>
            </div>
          ) : (
            item && (
              <div className='moderation-detail-scroll'>
                {/* Linear-style compact properties strip */}
                <section className='detail-properties' aria-label='Thuộc tính kiểm duyệt'>
                  {/* Property 1: Status */}
                  <div className='detail-property-row'>
                    <span className='detail-property-label'>Trạng thái</span>
                    <div className='detail-property-value'>
                      {editor ? (
                        <div className='detail-status-inline'>
                          <Select value={editor.status} onValueChange={editor.setStatus} disabled={editor.saving}>
                            <SelectTrigger
                              className={`detail-status-trigger status-${editor.status}`}
                              aria-label='Chọn trạng thái confession'
                            >
                              <SelectValue>
                                <span className='detail-status-option-inner'>
                                  <span
                                    className={`detail-status-dot status-${editor.status}`}
                                    aria-hidden='true'
                                  />
                                  <span>{statusLabels[editor.status]}</span>
                                </span>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent align='start' className='detail-status-menu'>
                              {STATUS_KEYS.map((statusKey) => (
                                <SelectItem key={statusKey} value={statusKey}>
                                  <span className='detail-status-option-inner'>
                                    <span className={`detail-status-dot status-${statusKey}`} aria-hidden='true' />
                                    <span>{statusLabels[statusKey]}</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          {item.status === 'pending' && !statusChanged && (
                            <Button
                              type='button'
                              variant='ghost'
                              size='sm'
                              className='approval-reject-btn detail-quick-reject-btn'
                              onClick={() => editor.setStatus('rejected')}
                              disabled={editor.saving}
                            >
                              <IconBan data-icon='inline-start' aria-hidden='true' />
                              Từ chối
                            </Button>
                          )}
                        </div>
                      ) : (
                        <StatusBadge status={item.status} />
                      )}

                      {/* Progressive disclosure: note + confirm only when status actually changes */}
                      {editor && statusChanged && (
                        <div className='detail-status-confirm'>
                          <div className='detail-status-transition'>
                            <span>{statusLabels[item.status]}</span>
                            <span className='detail-transition-arrow' aria-hidden='true'>
                              →
                            </span>
                            <span className='detail-status-option-inner'>
                              <span className={`detail-status-dot status-${editor.status}`} aria-hidden='true' />
                              <strong>{statusLabels[editor.status]}</strong>
                            </span>
                          </div>
                          <Textarea
                            id='moderation-reason'
                            value={editor.reason}
                            onChange={(event) => editor.setReason(event.target.value)}
                            maxLength={500}
                            rows={2}
                            placeholder='Thêm ghi chú kiểm duyệt (tùy chọn)…'
                            aria-label='Ghi chú kiểm duyệt'
                            disabled={editor.saving}
                            className='detail-reason-textarea'
                          />
                          {editor.saveError && (
                            <p role='alert' className='inline-error detail-inline-feedback'>
                              {editor.saveError}
                            </p>
                          )}
                          <div className='detail-status-confirm-actions'>
                            <Button
                              type='button'
                              variant='ghost'
                              size='sm'
                              onClick={editor.reset}
                              disabled={editor.saving}
                            >
                              Hủy
                            </Button>
                            <Button
                              type='button'
                              size='sm'
                              variant={editor.status === 'rejected' ? 'destructive' : 'default'}
                              onClick={editor.save}
                              disabled={editor.saving}
                            >
                              {editor.saving && <IconLoader2 className='spin' aria-hidden='true' />}
                              <span>
                                {editor.saving
                                  ? 'Đang lưu…'
                                  : editor.status === 'rejected'
                                    ? 'Xác nhận từ chối'
                                    : 'Lưu trạng thái'}
                              </span>
                            </Button>
                          </div>
                        </div>
                      )}

                      {editor && !statusChanged && editor.notice && (
                        <p role='status' className='inline-success detail-inline-feedback'>
                          {editor.notice}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Property 2: Categories */}
                  <div className='detail-property-row'>
                    <span className='detail-property-label'>Danh mục</span>
                    <div className='detail-property-value'>
                      <ClassificationEditor item={item} model={props.classificationEditor} />
                    </div>
                  </div>
                </section>

                {/* Primary Reading Surface */}
                <section className='detail-reading-section' aria-label='Nội dung confession'>
                  <DetailContent id={item.id} content={item.content} saved={item.aiHighlight} />

                  {item.media.length > 0 && (
                    <div className='detail-media-section'>
                      <h4 className='detail-subheading'>Đính kèm ({item.media.length})</h4>
                      <div className='detail-media-grid'>
                        {props.media.map((media, index) => (
                          <button
                            key={media.id}
                            type='button'
                            className='detail-media-preview'
                            onClick={(event) => props.viewer.openItem(media.id, event.currentTarget)}
                            aria-label={`Xem ${media.type === 'video' ? 'video' : 'ảnh'} ${index + 1}`}
                          >
                            {media.type === 'image' ? (
                              <img src={media.src} alt={`Đính kèm ${index + 1}`} loading='lazy' />
                            ) : (
                              <>
                                <video src={media.src} muted preload='metadata' playsInline />
                                <span className='detail-media-play-overlay'>
                                  <IconPlayerPlay aria-hidden='true' />
                                </span>
                              </>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className='detail-reactions-section'>
                    <ReactionPicker summary={item.reactions} onReact={props.reaction.react} />
                    {props.reaction.error && (
                      <p role='alert' className='inline-error detail-reaction-error'>
                        {props.reaction.error}
                      </p>
                    )}
                  </div>
                </section>

                {/* Collapsible Audit History */}
                <Collapsible open={historyOpen} onOpenChange={setHistoryOpen} className='detail-history-collapsible'>
                  <CollapsibleTrigger asChild>
                    <button type='button' className='detail-history-trigger'>
                      <span className='detail-history-trigger-label'>
                        <IconHistory aria-hidden='true' />
                        <span>Lịch sử trạng thái</span>
                        <span className='detail-tab-count'>{props.history.length}</span>
                      </span>
                      <IconChevronDown className='detail-history-chevron' aria-hidden='true' />
                    </button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className='detail-history-content'>
                    {props.historyLoading ? (
                      <div className='detail-history-skeleton' role='status' aria-label='Đang tải lịch sử'>
                        <Skeleton className='h-4 w-3/4' />
                        <Skeleton className='h-3 w-1/2' />
                      </div>
                    ) : props.historyError ? (
                      <QueryError message={props.historyError} onRetry={props.retryHistory} />
                    ) : props.history.length === 0 ? (
                      <p className='detail-history-empty'>Chưa có thay đổi trạng thái nào.</p>
                    ) : (
                      <ol className='detail-history-timeline'>
                        {props.history.map((entry) => (
                          <li key={entry.id} className='detail-timeline-item'>
                            <span className={`detail-timeline-dot status-${entry.toStatus}`} aria-hidden='true' />
                            <div className='detail-timeline-content'>
                              <div className='detail-timeline-title'>
                                {entry.fromStatus ? `${statusLabels[entry.fromStatus]} → ` : ''}
                                <strong>{statusLabels[entry.toStatus]}</strong>
                              </div>
                              <span className='detail-timeline-meta'>
                                {formatDateTime(entry.createdAt)} · {entry.actorLabel}
                              </span>
                              {entry.reason && <p className='detail-timeline-reason'>“{entry.reason}”</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </CollapsibleContent>
                </Collapsible>
              </div>
            )
          )}
        </DialogContent>
      </Dialog>
      <MediaLightbox viewer={props.viewer} />
    </>
  );
}
