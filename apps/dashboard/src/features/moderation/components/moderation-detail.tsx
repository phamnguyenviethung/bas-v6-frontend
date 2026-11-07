import { IconHistory, IconPlayerPlay, IconX } from '@tabler/icons-react';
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
import { Field, FieldGroup, FieldLabel } from '@bas/ui/components/field';
import { MediaLightbox } from '@bas/ui/components/media-lightbox';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { formatDateTime } from '@bas/utils';
import { statusLabels, statusOptions, type ModerationDetailModel } from '../types';
import { DetailContent } from './detail-content';
import { ClassificationBadges } from './classification-badges';
import { ClassificationEditor } from './classification-editor';
import { ReactionBar } from './reaction-bar';
import { StatusBadge } from './status-badge';
export function ModerationDetail(props: ModerationDetailModel) {
  const editor = props.editor;
  const item = props.item;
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
            <div>
              <DialogTitle>Chi tiết confession</DialogTitle>
              <DialogDescription>
                {item ? `#${item.id.slice(0, 8)} · ${formatDateTime(item.createdAt)}` : 'Đang mở nội dung…'}
              </DialogDescription>
            </div>
            <DialogClose asChild>
              <Button
                variant='ghost'
                size='icon'
                aria-label='Đóng chi tiết'
                disabled={editor?.saving || props.classificationEditor?.saving}
              >
                <IconX aria-hidden='true' />
              </Button>
            </DialogClose>
          </DialogHeader>
          {props.error ? (
            <QueryError message={props.error} onRetry={props.retry} />
          ) : props.loading ? (
            <p className='detail-loading' role='status'>
              Đang tải confession…
            </p>
          ) : (
            item && (
              <div className={editor ? 'moderation-detail-grid' : undefined}>
                <div className='detail-reading'>
                  <StatusBadge status={item.status} />
                  <ClassificationBadges item={item} />
                  {item.classification?.error && (
                    <p role='status' className='classification-info'>
                      {item.classification.error}
                    </p>
                  )}
                  <div className='status-application detail-status-application'>
                    <small>Áp dụng trạng thái lúc {item.appliedTimestamp}</small>
                    <p>Bởi {item.actorLabel}</p>
                  </div>
                  <DetailContent id={item.id} content={item.content} saved={item.aiHighlight} />
                  <ReactionBar
                    summary={item.reactions}
                    onReact={props.reaction.react}
                    disabled={props.reaction.pending}
                  />
                  {props.reaction.error && (
                    <p role='alert' className='inline-error'>
                      {props.reaction.error}
                    </p>
                  )}
                  {item.media.length > 0 && (
                    <div className='detail-media-grid'>
                      {props.media.map((media, index) => (
                        <button
                          key={media.id}
                          className='detail-media-preview'
                          onClick={(event) => props.viewer.openItem(media.id, event.currentTarget)}
                          aria-label={`Xem ${media.type === 'video' ? 'video' : 'ảnh'} ${index + 1}`}
                        >
                          {media.type === 'image' ? (
                            <img src={media.src} alt={`Ảnh ${index + 1}`} />
                          ) : (
                            <>
                              <video src={media.src} muted preload='metadata' playsInline />
                              <IconPlayerPlay aria-hidden='true' />
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                  <section className='history-section'>
                    <h3>
                      <IconHistory aria-hidden='true' />
                      Lịch sử trạng thái
                    </h3>
                    {props.historyLoading ? (
                      <p>Đang tải lịch sử…</p>
                    ) : props.historyError ? (
                      <QueryError message={props.historyError} onRetry={props.retryHistory} />
                    ) : props.history.length === 0 ? (
                      <p>Chưa có thay đổi trạng thái.</p>
                    ) : (
                      <ol>
                        {props.history.map((entry) => (
                          <li key={entry.id}>
                            <span className='history-dot' aria-hidden='true' />
                            <div>
                              <strong>
                                {entry.fromStatus ? `${statusLabels[entry.fromStatus]} → ` : ''}
                                {statusLabels[entry.toStatus]}
                              </strong>
                              <small>
                                {formatDateTime(entry.createdAt)} · {entry.actorLabel}
                              </small>
                              {entry.reason && <p>{entry.reason}</p>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </section>
                </div>
                {editor && (
                  <aside className='detail-actions'>
                    <h3>Kiểm duyệt nội dung</h3>
                    <p>Trạng thái mới sẽ được lưu vào lịch sử.</p>
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        editor.save();
                      }}
                    >
                      <FieldGroup>
                        <Field>
                          <FieldLabel>Trạng thái</FieldLabel>
                          <FilterSelect
                            label='Trạng thái mới'
                            value={editor.status}
                            onChange={editor.setStatus}
                            options={statusOptions.filter((option) => option.value !== 'all')}
                            disabled={editor.saving}
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor='moderation-reason'>
                            Ghi chú <span className='table-muted'>(tùy chọn)</span>
                          </FieldLabel>
                          <Textarea
                            id='moderation-reason'
                            value={editor.reason}
                            onChange={(event) => editor.setReason(event.target.value)}
                            maxLength={500}
                            placeholder='Lý do thay đổi trạng thái…'
                            disabled={editor.saving}
                          />
                        </Field>
                      </FieldGroup>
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
                      <Button
                        type='submit'
                        className='detail-save'
                        disabled={editor.saving || editor.status === item.status}
                      >
                        {editor.saving ? 'Đang lưu…' : 'Lưu trạng thái'}
                      </Button>
                    </form>
                    {props.classificationEditor && <ClassificationEditor model={props.classificationEditor} />}
                  </aside>
                )}
              </div>
            )
          )}
        </DialogContent>
      </Dialog>
      <MediaLightbox viewer={props.viewer} />
    </>
  );
}
