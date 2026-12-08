import { IconCheck, IconLoader2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import { BULK_APPROVAL_LIMIT } from '../types';

type Props = {
  count: number;
  eligibleCount: number;
  canSelect: boolean;
  approving: boolean;
  onSelectAll: (checked: boolean) => void;
  onClear: () => void;
  onApprove: () => void;
};

export function ApprovalToolbar({
  count,
  eligibleCount,
  canSelect,
  approving,
  onSelectAll,
  onClear,
  onApprove
}: Props) {
  const selectCount = Math.min(eligibleCount, BULK_APPROVAL_LIMIT);
  const limited = eligibleCount > BULK_APPROVAL_LIMIT;
  const checked = count > 0 && (count === selectCount ? true : 'indeterminate');
  const Icon = approving ? IconLoader2 : IconCheck;
  return (
    <div className='approval-toolbar' aria-label='Chọn và duyệt confession'>
      <div className='approval-selection'>
        <label htmlFor='approval-select-loaded'>
          <Checkbox
            id='approval-select-loaded'
            aria-label={
              limited ? `Chọn ${selectCount} bài đầu trong ${eligibleCount} bài đã tải` : 'Chọn tất cả bài đã tải'
            }
            checked={checked}
            onCheckedChange={(value) => onSelectAll(value === true)}
            disabled={!canSelect || eligibleCount === 0}
          />
          <span aria-hidden='true'>{limited ? `${selectCount} bài đầu` : 'Tất cả'}</span>
        </label>
        <span role='status' className='approval-selected-count'>
          Đã chọn <strong>{count}</strong>/{eligibleCount} bài đã tải
          {limited && <span className='approval-selected-limit'> · tối đa {BULK_APPROVAL_LIMIT}</span>}
        </span>
      </div>
      <div className='approval-actions'>
        {count > 0 && (
          <Button
            variant='ghost'
            size='icon'
            className='approval-clear'
            aria-label='Bỏ chọn'
            title='Bỏ chọn'
            disabled={!canSelect}
            onClick={onClear}
          >
            <IconX aria-hidden='true' />
          </Button>
        )}
        <Button disabled={!canSelect || count === 0} onClick={onApprove}>
          <Icon aria-hidden='true' className={approving ? 'spin' : undefined} />
          {approving ? 'Đang duyệt…' : count ? `Duyệt bài (${count})` : 'Duyệt bài'}
        </Button>
      </div>
    </div>
  );
}
