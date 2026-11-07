import { useId } from 'react';
import {
  IconArrowUpRight,
  IconChevronDown,
  IconChevronUp,
  IconSend,
  IconClockCheck,
  IconUser,
  IconTag
} from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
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
};

export function ApprovalCard({ item, selected, selectionDisabled, detailDisabled, onSelect, onOpen, reaction }: Props) {
  const { preview, viewer, ai } = useApprovalCard(item);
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
            <AiHighlightButton model={ai} />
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
      <MediaLightbox viewer={viewer} />
    </>
  );
}
