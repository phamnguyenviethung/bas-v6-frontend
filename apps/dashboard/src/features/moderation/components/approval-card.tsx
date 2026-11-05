import { useId } from 'react';
import {
  IconArrowUpRight,
  IconChevronDown,
  IconChevronUp,
  IconHash,
  IconSend,
  IconClockCheck,
  IconUser,
  IconSparkles
} from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { MediaLightbox } from '@bas/ui/components/media-lightbox';
import { useApprovalCard } from '../hooks/use-approval-card';
import { ClassificationBadges } from './classification-badges';
import { StatusBadge } from './status-badge';
import { ApprovalCardMedia } from './approval-card-media';
import { classificationLabels } from '../classification.constants';
import type { ModerationItemView } from '../types';

type Props = {
  item: ModerationItemView;
  selected: boolean;
  selectionDisabled: boolean;
  detailDisabled: boolean;
  onSelect: (checked: boolean) => void;
  onOpen: () => void;
};

export function ApprovalCard({ item, selected, selectionDisabled, detailDisabled, onSelect, onOpen }: Props) {
  const { preview, viewer } = useApprovalCard(item);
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
          <div className='approval-card-badges' aria-label='Thông tin confession'>
            <h3>
              <Badge variant='secondary' title={item.id}>
                <IconHash aria-hidden='true' />
                {shortId}
              </Badge>
            </h3>
            <StatusBadge status={item.status} />
            <Badge variant='info'>
              <IconSend aria-hidden='true' />
              <time dateTime={item.createdAt}>Gửi {item.submittedTimestamp}</time>
            </Badge>
            <ClassificationBadges item={item} showClassification={false} />
          </div>
          {item.status === 'pending' && (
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
        </header>
        <div className='approval-card-main'>
          <div id={contentId} className='approval-card-preview' style={{ maxHeight: preview.maxHeight }}>
            <p ref={preview.contentRef} className='approval-card-content'>
              {item.content}
            </p>
          </div>
          {preview.overflows && (
            <Button
              variant='ghost'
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
          <div className='approval-card-secondary'>
            <span data-failed={item.classification?.status === 'failed' || undefined}>
              <IconSparkles aria-hidden='true' />
              {classificationLabels[item.classification?.status ?? 'unclassified']}
            </span>
            {item.statusAppliedAt && (
              <span>
                <IconClockCheck aria-hidden='true' />
                <time dateTime={item.statusAppliedAt}>Cập nhật {item.appliedTimestamp}</time>
              </span>
            )}
            {item.statusAppliedBy.kind !== 'unknown' && (
              <span>
                <IconUser aria-hidden='true' />
                {item.actorLabel}
              </span>
            )}
          </div>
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
        </footer>
      </article>
      <MediaLightbox viewer={viewer} />
    </>
  );
}
