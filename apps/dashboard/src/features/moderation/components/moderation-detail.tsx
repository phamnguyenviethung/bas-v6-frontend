import { useState } from 'react';
import {
  IconCheck,
  IconClock,
  IconCopy,
  IconHistory,
  IconPlayerPlay,
  IconRefresh,
  IconUser,
  IconX
} from '@tabler/icons-react';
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
import { MediaLightbox } from '@bas/ui/components/media-lightbox';
import { QueryError } from '@/shared/components/query-feedback';
import { formatDateTime } from '@bas/utils';
import { statusLabels, type ConfessionStatus, type ModerationDetailModel } from '../types';
import { DetailContent } from './detail-content';
import { ClassificationBadges } from './classification-badges';
import { ClassificationEditor } from './classification-editor';
import { ReactionPicker } from './reaction-picker';
import { StatusBadge } from './status-badge';

const STATUS_KEYS: ConfessionStatus[] = ['pending', 'published', 'hidden', 'rejected'];

export function ModerationDetail(props: ModerationDetailModel) {
  const editor = props.editor;
  const item = props.item;
  const shortId = item ? item.id.slice(0, 8) : '';
  const [copiedId, setCopiedId] = useState(false);

  const copyId = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(item.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {}
  };

  return (
    <>
      <Dialog
        open={props.open}
        onOpenChange={(open) => {
          if (!open && !editor?.saving && !props.classificationEditor?.saving) props.onClose();
        }}
      >
        <DialogContent className='moderation-dialog' showCloseButton={false}>
          <DialogHeader className='detail-dialog-header'>
            <div className='detail-header-left'>
              <div className='detail-header-title-row'>
                <DialogTitle className='detail-header-title'>Confession #{shortId}</DialogTitle>
                {item && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon-xs'
                    className='detail-copy-id-btn'
                    onClick={copyId}
                    title={copiedId ? 'Đã sao chép ID đầy đủ' : 'Sao chép ID đầy đủ'}
                    aria-label='Sao chép ID đầy đủ'
                  >
                    {copiedId ? (
                      <IconCheck className='text-emerald-500' aria-hidden='true' />
                    ) : (
                      <IconCopy aria-hidden='true' />
                    )}
                  </Button>
                )}
              </div>
              <DialogDescription className='detail-header-meta'>
                {item ? `Gửi lúc ${formatDateTime(item.createdAt)}` : 'Đang mở nội dung…'}
              </DialogDescription>
            </div>
            <div className='detail-header-right'>
              {item && <StatusBadge status={item.status} />}
              <DialogClose asChild>
                <Button
                  variant='ghost'
                  size='icon-sm'
                  aria-label='Đóng chi tiết'
                  className='detail-close-btn'
                  disabled={editor?.saving || props.classificationEditor?.saving}
                >
                  <IconX aria-hidden='true' />
                </Button>
              </DialogClose>
            </div>
          </DialogHeader>

          {props.error ? (
            <div className='p-6'>
              <QueryError message={props.error} onRetry={props.retry} />
            </div>
          ) : props.loading ? (
            <div className='detail-loading' role='status'>
              <IconRefresh className='spin' aria-hidden='true' />
              <span>Đang tải nội dung confession…</span>
            </div>
          ) : (
            item && (
              <div className='moderation-detail-body'>
                {/* Left Column: Reader Surface */}
                <div className='detail-reading-pane'>
                  {/* Category chips & metadata */}
                  <div className='detail-meta-strip'>
                    <ClassificationBadges item={item} />
                    <div className='detail-actor-info'>
                      <span>
                        <IconUser aria-hidden='true' />
                        {item.actorLabel}
                      </span>
                      {item.statusAppliedAt && (
                        <span>
                          <IconClock aria-hidden='true' />
                          {item.appliedTimestamp}
                        </span>
                      )}
                    </div>
                  </div>

                  {item.classification?.error && (
                    <p role='status' className='classification-info'>
                      {item.classification.error}
                    </p>
                  )}

                  {/* Confession reading surface */}
                  <DetailContent id={item.id} content={item.content} saved={item.aiHighlight} />

                  {/* Media attachments */}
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

                  {/* Reactions */}
                  <div className='detail-reactions-section'>
                    <ReactionPicker summary={item.reactions} onReact={props.reaction.react} />
                    {props.reaction.error && (
                      <p role='alert' className='inline-error mt-2'>
                        {props.reaction.error}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Column: Moderation & History */}
                <div className='detail-sidebar-pane'>
                  {editor && (
                    <div className='detail-action-card'>
                      <div className='detail-card-header'>
                        <h3>Cập nhật trạng thái</h3>
                        <span className='detail-card-desc'>Lựa chọn trạng thái và lưu lý do kiểm duyệt.</span>
                      </div>

                      {/* Status Selector Pills */}
                      <div className='detail-status-grid' role='radiogroup' aria-label='Chọn trạng thái'>
                        {STATUS_KEYS.map((statusKey) => {
                          const isSelected = editor.status === statusKey;
                          const isCurrent = item.status === statusKey;
                          return (
                            <button
                              key={statusKey}
                              type='button'
                              onClick={() => editor.setStatus(statusKey)}
                              disabled={editor.saving}
                              className={`detail-status-btn status-${statusKey} ${isSelected ? 'active' : ''}`}
                              aria-checked={isSelected}
                              role='radio'
                            >
                              <span className='detail-status-dot' aria-hidden='true' />
                              <span className='detail-status-text'>{statusLabels[statusKey]}</span>
                              {isCurrent && <span className='detail-status-current-tag'>Hiện tại</span>}
                            </button>
                          );
                        })}
                      </div>

                      {/* Note textarea */}
                      <div className='detail-field'>
                        <label htmlFor='moderation-reason' className='detail-field-label'>
                          Ghi chú kiểm duyệt <span className='text-muted-foreground font-normal'>(tùy chọn)</span>
                        </label>
                        <Textarea
                          id='moderation-reason'
                          value={editor.reason}
                          onChange={(event) => editor.setReason(event.target.value)}
                          maxLength={500}
                          placeholder='Nhập lý do thay đổi trạng thái…'
                          disabled={editor.saving}
                          className='detail-reason-textarea'
                        />
                      </div>

                      {/* Feedback notices */}
                      {editor.saveError && (
                        <p role='alert' className='inline-error'>
                          {editor.saveError}
                        </p>
                      )}
                      {editor.notice && (
                        <p role='status' className='inline-success'>
                          {editor.notice}
                        </p>
                      )}

                      {/* Save Button */}
                      <Button
                        type='button'
                        className='detail-save-btn'
                        disabled={editor.saving || (editor.status === item.status && !editor.reason.trim())}
                        onClick={editor.save}
                      >
                        {editor.saving ? (
                          <>
                            <IconRefresh className='spin' aria-hidden='true' />
                            <span>Đang lưu…</span>
                          </>
                        ) : (
                          'Lưu trạng thái'
                        )}
                      </Button>
                    </div>
                  )}

                  {props.classificationEditor && (
                    <div className='detail-classification-card'>
                      <ClassificationEditor model={props.classificationEditor} />
                    </div>
                  )}

                  {/* History Section */}
                  <div className='detail-history-card'>
                    <div className='detail-history-header'>
                      <div className='flex items-center gap-2'>
                        <IconHistory className='size-4 text-muted-foreground' aria-hidden='true' />
                        <h4>Lịch sử trạng thái</h4>
                      </div>
                      <span className='detail-history-count'>{props.history.length}</span>
                    </div>

                    {props.historyLoading ? (
                      <p className='detail-history-empty'>Đang tải lịch sử…</p>
                    ) : props.historyError ? (
                      <QueryError message={props.historyError} onRetry={props.retryHistory} />
                    ) : props.history.length === 0 ? (
                      <p className='detail-history-empty'>Chưa có thay đổi trạng thái nào.</p>
                    ) : (
                      <ol className='detail-history-timeline'>
                        {props.history.map((entry) => (
                          <li key={entry.id} className='detail-timeline-item'>
                            <span className='detail-timeline-dot' aria-hidden='true' />
                            <div className='detail-timeline-content'>
                              <div className='detail-timeline-title'>
                                {entry.fromStatus ? `${statusLabels[entry.fromStatus]} → ` : ''}
                                <strong>{statusLabels[entry.toStatus]}</strong>
                              </div>
                              <span className='detail-timeline-meta'>
                                {formatDateTime(entry.createdAt)} · {entry.actorLabel}
                              </span>
                              {entry.reason && <p className='detail-timeline-reason'>"{entry.reason}"</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              </div>
            )
          )}
        </DialogContent>
      </Dialog>
      <MediaLightbox viewer={props.viewer} />
    </>
  );
}
