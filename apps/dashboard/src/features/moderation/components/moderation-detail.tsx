import { useEffect, useState } from 'react';
import {
  IconAdjustmentsHorizontal,
  IconBan,
  IconCheck,
  IconCopy,
  IconHistory,
  IconLoader2,
  IconPlayerPlay,
  IconTag,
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
import { Skeleton } from '@bas/ui/components/ui/skeleton';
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

type MobileTab = 'content' | 'moderate' | 'history';
type DesktopSubTab = 'categories' | 'history';

export function ModerationDetail(props: ModerationDetailModel) {
  const editor = props.editor;
  const item = props.item;
  const shortId = item ? item.id.slice(0, 8) : '';
  const [copiedId, setCopiedId] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('content');
  const [desktopSubTab, setDesktopSubTab] = useState<DesktopSubTab>('categories');

  const canModerate = Boolean(editor || props.classificationEditor);
  const busy = Boolean(editor?.saving || props.classificationEditor?.saving);
  const statusChanged = Boolean(editor && item && editor.status !== item.status);
  const canSaveStatus = Boolean(editor && statusChanged && !editor.saving);

  useEffect(() => {
    setCopiedId(false);
    setMobileTab('content');
    setDesktopSubTab('categories');
  }, [props.open, item?.id]);

  const copyId = async () => {
    if (!item) return;
    try {
      await navigator.clipboard.writeText(item.id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {}
  };

  const openRejectInTab = () => {
    if (!editor) return;
    editor.setStatus('rejected');
    setMobileTab('moderate');
  };

  const saveLabel = editor?.saving
    ? 'Đang lưu…'
    : statusChanged && editor
      ? `Chuyển sang ${statusLabels[editor.status]}`
      : 'Chọn trạng thái mới';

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
                  {item ? `#${shortId}` : 'Chi tiết confession'}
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
                {item && <StatusBadge status={item.status} />}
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
              <div className='detail-skeleton-reading'>
                <div className='detail-skeleton-badges'>
                  <Skeleton className='h-5 w-24 rounded-full' />
                  <Skeleton className='h-5 w-20 rounded-full' />
                </div>
                <Skeleton className='h-4 w-full' />
                <Skeleton className='h-4 w-11/12' />
                <Skeleton className='h-4 w-10/12' />
                <Skeleton className='h-4 w-3/4' />
                <Skeleton className='mt-2 h-24 w-full rounded-xl' />
              </div>
              <div className='detail-skeleton-sidebar'>
                <Skeleton className='h-4 w-28' />
                <div className='detail-status-grid'>
                  <Skeleton className='h-10 rounded-lg' />
                  <Skeleton className='h-10 rounded-lg' />
                  <Skeleton className='h-10 rounded-lg' />
                  <Skeleton className='h-10 rounded-lg' />
                </div>
                <Skeleton className='h-20 w-full rounded-lg' />
                <Skeleton className='h-10 w-full rounded-lg' />
              </div>
            </div>
          ) : (
            item && (
              <>
                {/* Mobile navigation tabs (visible <= 860px) */}
                <div className='detail-mobile-tabs' role='tablist' aria-label='Mục chi tiết confession'>
                  <button
                    type='button'
                    role='tab'
                    aria-selected={mobileTab === 'content'}
                    className='detail-tab-btn'
                    data-active={mobileTab === 'content' || undefined}
                    onClick={() => setMobileTab('content')}
                  >
                    Nội dung
                  </button>
                  {canModerate && (
                    <button
                      type='button'
                      role='tab'
                      aria-selected={mobileTab === 'moderate'}
                      className='detail-tab-btn'
                      data-active={mobileTab === 'moderate' || undefined}
                      onClick={() => setMobileTab('moderate')}
                    >
                      Kiểm duyệt
                    </button>
                  )}
                  <button
                    type='button'
                    role='tab'
                    aria-selected={mobileTab === 'history'}
                    className='detail-tab-btn'
                    data-active={mobileTab === 'history' || undefined}
                    onClick={() => setMobileTab('history')}
                  >
                    Lịch sử
                    <span className='detail-tab-count'>{props.history.length}</span>
                  </button>
                </div>

                <div className='moderation-detail-body' data-mobile-tab={mobileTab}>
                  {/* Left Pane: Focused Reading Surface */}
                  <div className='detail-reading-pane'>
                    <DetailContent
                      id={item.id}
                      content={item.content}
                      saved={item.aiHighlight}
                      leading={<ClassificationBadges item={item} />}
                      notice={
                        item.classification?.error ? (
                          <p role='status' className='classification-info'>
                            {item.classification.error}
                          </p>
                        ) : undefined
                      }
                    />

                    {item.media.length > 0 && (
                      <section className='detail-media-section' aria-label='Tệp đính kèm'>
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
                      </section>
                    )}

                    <div className='detail-reactions-section'>
                      <ReactionPicker summary={item.reactions} onReact={props.reaction.react} />
                      {props.reaction.error && (
                        <p role='alert' className='inline-error detail-reaction-error'>
                          {props.reaction.error}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Pane: Inspector (Status, Categories, History) */}
                  <div className='detail-sidebar-pane'>
                    {editor && (
                      <section className='detail-section detail-status-section' aria-label='Cập nhật trạng thái'>
                        <div className='detail-section-header'>
                          <h3>Trạng thái</h3>
                          <span className='detail-section-meta'>Hiện tại: {statusLabels[item.status]}</span>
                        </div>

                        <div className='detail-status-grid' role='radiogroup' aria-label='Chọn trạng thái mới'>
                          {STATUS_KEYS.map((statusKey) => {
                            const isSelected = editor.status === statusKey;
                            const isCurrent = item.status === statusKey;
                            return (
                              <button
                                key={statusKey}
                                type='button'
                                onClick={() => editor.setStatus(statusKey)}
                                disabled={editor.saving}
                                className={`detail-status-btn status-${statusKey}`}
                                data-selected={isSelected || undefined}
                                data-current={isCurrent || undefined}
                                aria-checked={isSelected}
                                role='radio'
                              >
                                <span className='detail-status-dot' aria-hidden='true' />
                                <span className='detail-status-text'>{statusLabels[statusKey]}</span>
                                {isCurrent && (
                                  <IconCheck
                                    className='detail-status-current-icon'
                                    aria-label='Trạng thái hiện tại'
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className='detail-field'>
                          <label htmlFor='moderation-reason' className='detail-field-label'>
                            Ghi chú kiểm duyệt <span>(tùy chọn)</span>
                          </label>
                          <Textarea
                            id='moderation-reason'
                            value={editor.reason}
                            onChange={(event) => editor.setReason(event.target.value)}
                            maxLength={500}
                            rows={2}
                            placeholder='Nhập lý do thay đổi trạng thái…'
                            disabled={editor.saving}
                            className='detail-reason-textarea'
                          />
                        </div>

                        {editor.saveError && (
                          <p role='alert' className='inline-error detail-inline-feedback'>
                            {editor.saveError}
                          </p>
                        )}
                        {editor.notice && (
                          <p role='status' className='inline-success detail-inline-feedback'>
                            {editor.notice}
                          </p>
                        )}

                        <Button
                          type='button'
                          variant={statusChanged && editor.status === 'rejected' ? 'destructive' : 'default'}
                          className='detail-save-btn detail-desktop-save-btn'
                          disabled={!canSaveStatus}
                          onClick={editor.save}
                        >
                          {editor.saving && <IconLoader2 className='spin' aria-hidden='true' />}
                          <span>{saveLabel}</span>
                        </Button>
                      </section>
                    )}

                    {/* Desktop sub-tabs between Categories and History */}
                    {props.classificationEditor && (
                      <div className='detail-desktop-subtabs' role='tablist' aria-label='Danh mục và lịch sử'>
                        <button
                          type='button'
                          role='tab'
                          aria-selected={desktopSubTab === 'categories'}
                          className='detail-subtab-btn'
                          data-active={desktopSubTab === 'categories' || undefined}
                          onClick={() => setDesktopSubTab('categories')}
                        >
                          <IconTag aria-hidden='true' />
                          <span>Danh mục</span>
                          {props.classificationEditor.selected.length > 0 && (
                            <span className='detail-tab-count'>{props.classificationEditor.selected.length}</span>
                          )}
                        </button>
                        <button
                          type='button'
                          role='tab'
                          aria-selected={desktopSubTab === 'history'}
                          className='detail-subtab-btn'
                          data-active={desktopSubTab === 'history' || undefined}
                          onClick={() => setDesktopSubTab('history')}
                        >
                          <IconHistory aria-hidden='true' />
                          <span>Lịch sử</span>
                          <span className='detail-tab-count'>{props.history.length}</span>
                        </button>
                      </div>
                    )}

                    {props.classificationEditor && (
                      <div
                        className='detail-section detail-categories-section'
                        data-desktop-visible={desktopSubTab === 'categories' || undefined}
                      >
                        <h3 className='detail-mobile-section-heading'>Danh mục</h3>
                        <ClassificationEditor model={props.classificationEditor} showHeading={false} />
                      </div>
                    )}

                    <section
                      className='detail-section detail-history-section'
                      data-desktop-visible={!props.classificationEditor || desktopSubTab === 'history' || undefined}
                      aria-label='Lịch sử trạng thái'
                    >
                      {!props.classificationEditor && (
                        <div className='detail-section-header detail-history-only-header'>
                          <h3>Lịch sử trạng thái</h3>
                          <span className='detail-tab-count'>{props.history.length}</span>
                        </div>
                      )}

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
                    </section>
                  </div>
                </div>

                {/* Mobile sticky bottom action bar (visible <= 860px) */}
                {editor && mobileTab !== 'history' && (
                  <div className='detail-mobile-footer'>
                    {mobileTab === 'content' ? (
                      <>
                        {item.status !== 'rejected' && (
                          <Button
                            type='button'
                            variant='destructive'
                            className='detail-mobile-action-btn'
                            onClick={openRejectInTab}
                            disabled={editor.saving}
                          >
                            <IconBan aria-hidden='true' />
                            <span>Từ chối</span>
                          </Button>
                        )}
                        <Button
                          type='button'
                          variant={item.status === 'rejected' ? 'default' : 'outline'}
                          className='detail-mobile-action-btn'
                          onClick={() => setMobileTab('moderate')}
                          disabled={editor.saving}
                        >
                          <IconAdjustmentsHorizontal aria-hidden='true' />
                          <span>Đổi trạng thái</span>
                        </Button>
                      </>
                    ) : (
                      <Button
                        type='button'
                        variant={statusChanged && editor.status === 'rejected' ? 'destructive' : 'default'}
                        className='detail-mobile-save-btn'
                        disabled={!canSaveStatus}
                        onClick={editor.save}
                      >
                        {editor.saving && <IconLoader2 className='spin' aria-hidden='true' />}
                        <span>{saveLabel}</span>
                      </Button>
                    )}
                  </div>
                )}
              </>
            )
          )}
        </DialogContent>
      </Dialog>
      <MediaLightbox viewer={props.viewer} />
    </>
  );
}
