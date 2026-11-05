import { useId } from 'react';
import { IconArrowUpRight, IconChevronDown, IconChevronUp, IconPhoto } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { formatDateTime } from '@bas/utils';
import { useApprovalPreview } from '../hooks/use-approval-preview';
import { ClassificationBadges } from './classification-badges';
import { StatusBadge } from './status-badge';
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
  const preview = useApprovalPreview();
  const contentId = useId();
  const shortId = item.id.slice(0, 8);
  const selectable = item.status === 'pending' && !selectionDisabled;

  return (
    <article
      className='approval-card'
      data-selected={selected || undefined}
      data-selectable={selectable || undefined}
      aria-label={`Confession ${shortId}`}
      onClick={
        selectable
          ? (event) => {
              if (event.target instanceof Element && event.target.closest('button, a, input, label')) return;
              if (event.currentTarget.ownerDocument.getSelection()?.isCollapsed === false) return;
              onSelect(!selected);
            }
          : undefined
      }
    >
      <div className='approval-card-header'>
        <div>
          <h3>#{shortId}</h3>
          <time dateTime={item.createdAt}>{formatDateTime(item.createdAt)}</time>
        </div>
        <StatusBadge status={item.status} />
        {item.status === 'pending' && (
          <Checkbox
            aria-label={`Chọn confession ${shortId}`}
            checked={selected}
            disabled={selectionDisabled}
            onCheckedChange={(checked) => onSelect(checked === true)}
          />
        )}
      </div>
      <ClassificationBadges item={item} />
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
      <div className='status-application approval-card-status'>
        <small>
          Áp dụng lúc {item.appliedTimestamp} · Bởi {item.actorLabel}
        </small>
      </div>
      <div className='approval-card-footer'>
        <span>
          <IconPhoto aria-hidden='true' />
          {item.mediaCount ? `${item.mediaCount} tệp` : 'Không có tệp'}
        </span>
        <Button variant='ghost' disabled={detailDisabled} onClick={onOpen} aria-label={`Xem chi tiết ${shortId}`}>
          Chi tiết <IconArrowUpRight aria-hidden='true' />
        </Button>
      </div>
    </article>
  );
}
