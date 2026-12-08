import { useId, useState } from 'react';
import {
  IconArrowBackUp,
  IconArrowUpRight,
  IconBan,
  IconChevronDown,
  IconChevronUp,
  IconRefresh,
  IconSend,
  IconClockCheck,
  IconUser,
  IconTag,
  IconMessageReport
} from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@bas/ui/components/ui/alert-dialog';
import { MediaLightbox } from '@bas/ui/components/media-lightbox';
import { useApprovalCard } from '../hooks/use-approval-card';
import { AiHighlightButton, AiHighlightNotice } from './ai-highlight-controls';
import { HighlightedContent } from './highlighted-content';
import { ReactionPicker } from './reaction-picker';
import { StatusBadge } from './status-badge';
import { ApprovalCardMedia } from './approval-card-media';
import type { ModerationItemView, ReactionActions } from '../types';

type Props = {
  item: ModerationItemView;
  selected: boolean;
  selectionDisabled: boolean;
  detailDisabled: boolean;
  onSelect: (checked: boolean) => void;
  onOpen: () => void;
  reaction: ReactionActions;
  canRevert?: boolean;
  onRevert?: (id: string) => Promise<void> | void;
  canReject?: boolean;
  onReject?: () => void;
};

export function ApprovalCard({
  item,
  selected,
  selectionDisabled,
  detailDisabled,
  onSelect,
  onOpen,
  reaction,
  canRevert,
  onRevert,
  canReject,
  onReject
}: Props) {
  const { preview, viewer, ai } = useApprovalCard(item);
  const [revertOpen, setRevertOpen] = useState(false);
  const [isReverting, setIsReverting] = useState(false);
  const contentId = useId();
  const checkboxId = useId();
  const shortId = item.id.slice(0, 8);
  const selectable = item.status === 'pending' && !selectionDisabled;
  return (
    <>
      <article
        className='approval-card'
        data-selected={selected || undefined}
        data-selectable={selectable || undefined}
        aria-label={`Confession ${shortId}`}
        onClick={
          selectable
            ? (event) => {
                if (event.target instanceof Element && event.target.closest('button, a, input, label, video, audio'))
                  return;
                if (event.currentTarget.ownerDocument.getSelection()?.isCollapsed === false) return;
                onSelect(!selected);
              }
            : undefined
        }
      >
        <header className='approval-card-meta'>
          <div className='approval-card-heading'>
            <div className='approval-card-identity'>
              <h3 title={item.id}># {shortId}</h3>
            </div>
            {ai.canRun && item.status === 'pending' && (
              <label htmlFor={checkboxId} className='approval-card-select'>
                <Checkbox
                  id={checkboxId}
                  aria-label={`Chọn confession ${shortId}`}
                  checked={selected}
                  disabled={selectionDisabled}
                  onCheckedChange={(checked) => onSelect(checked === true)}
                />
                <span className='sr-only'>Chọn bài</span>
              </label>
            )}
          </div>
          <ul className='approval-card-badges' aria-label='Trạng thái, người duyệt và danh mục confession'>
            <li>
              <StatusBadge status={item.status} />
            </li>
            {item.statusAppliedBy.kind === 'staff' && (
              <li>
                <Badge variant='secondary'>
                  <IconUser aria-hidden='true' />
                  <span>{item.actorLabel}</span>
                </Badge>
              </li>
            )}
            {item.categories.map((category) => (
              <li key={category.id}>
                <Badge variant='secondary'>
                  <IconTag aria-hidden='true' />
                  <span>
                    {category.name}
                    {category.isActive ? '' : ' (ngừng hoạt động)'}
                  </span>
                </Badge>
              </li>
            ))}
          </ul>
          <div className='approval-card-timestamps' aria-label='Thời gian confession'>
            <span>
              <IconSend aria-hidden='true' />
              <time dateTime={item.createdAt}>Gửi {item.submittedTimestamp}</time>
            </span>
            {item.statusAppliedAt && (
              <span>
                <IconClockCheck aria-hidden='true' />
                <time dateTime={item.statusAppliedAt}>Cập nhật {item.appliedTimestamp}</time>
              </span>
            )}
          </div>
          {item.statusReason && (item.status === 'rejected' || item.status === 'hidden') && (
            <p className='approval-card-reason' data-status={item.status}>
              <IconMessageReport aria-hidden='true' />
              <span>
                <strong>{item.status === 'rejected' ? 'Lý do từ chối' : 'Lý do ẩn'}:</strong> {item.statusReason}
              </span>
            </p>
          )}
        </header>
        <div className='approval-card-main'>
          <AiHighlightNotice model={ai} />
          <div id={contentId} className='approval-card-preview' style={{ maxHeight: preview.maxHeight }}>
            <HighlightedContent
              content={item.content}
              highlights={ai.visible ? ai.result?.highlights : undefined}
              className='approval-card-content'
              contentRef={preview.contentRef}
            />
          </div>
          {preview.overflows && (
            <Button
              variant='link'
              className='approval-read-more'
              onClick={preview.toggle}
              aria-expanded={preview.expanded}
              aria-controls={contentId}
            >
              {preview.expanded ? 'Thu gọn' : 'Đọc thêm'}
              {preview.expanded ? <IconChevronUp aria-hidden='true' /> : <IconChevronDown aria-hidden='true' />}
            </Button>
          )}
          <ApprovalCardMedia items={item.mediaPreviews} viewer={viewer} />
        </div>
        <footer className='approval-card-footer'>
          <ReactionPicker summary={item.reactions} onReact={(code) => reaction.react(item.id, item.reactions, code)} />
          <div className='approval-card-actions'>
            {canRevert && item.status === 'published' && (
              <Button
                variant='ghost'
                size='icon-sm'
                className='approval-revert-btn'
                disabled={detailDisabled || isReverting}
                onClick={(event) => {
                  event.stopPropagation();
                  setRevertOpen(true);
                }}
                title='Chuyển về chờ duyệt'
                aria-label={`Chuyển confession ${shortId} về chờ duyệt`}
              >
                <IconArrowBackUp aria-hidden='true' />
              </Button>
            )}
            <AiHighlightButton model={ai} />
            {canReject && item.status === 'pending' && onReject && (
              <Button
                variant='ghost'
                size='sm'
                className='approval-reject-btn'
                disabled={detailDisabled}
                onClick={(event) => {
                  event.stopPropagation();
                  onReject();
                }}
                aria-label={`Từ chối confession ${shortId}`}
              >
                <IconBan data-icon='inline-start' aria-hidden='true' />
                Từ chối
              </Button>
            )}
            <Button
              variant='ghost'
              size='sm'
              disabled={detailDisabled}
              onClick={onOpen}
              aria-label={`Xem chi tiết ${shortId}`}
            >
              Chi tiết
              <IconArrowUpRight data-icon='inline-end' aria-hidden='true' />
            </Button>
          </div>
        </footer>
        {reaction.error && reaction.errorId === item.id && (
          <p role='alert' className='inline-error approval-card-error'>
            {reaction.error}
          </p>
        )}
      </article>
      <AlertDialog open={revertOpen} onOpenChange={(open) => !isReverting && setRevertOpen(open)}>
        <AlertDialogContent onClick={(event) => event.stopPropagation()}>
          <AlertDialogHeader>
            <AlertDialogTitle>Chuyển về chờ duyệt?</AlertDialogTitle>
            <AlertDialogDescription>
              Confession #{shortId} sẽ được chuyển từ trạng thái Đã đăng về Chờ duyệt để kiểm duyệt lại.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isReverting}>Hủy</AlertDialogCancel>
            <AlertDialogAction
              disabled={isReverting}
              onClick={async (event) => {
                event.preventDefault();
                setIsReverting(true);
                try {
                  await onRevert?.(item.id);
                  setRevertOpen(false);
                } finally {
                  setIsReverting(false);
                }
              }}
            >
              {isReverting ? (
                <>
                  <IconRefresh className='spin' aria-hidden='true' />
                  <span>Đang chuyển...</span>
                </>
              ) : (
                <span>Xác nhận chuyển</span>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <MediaLightbox viewer={viewer} />
    </>
  );
}
