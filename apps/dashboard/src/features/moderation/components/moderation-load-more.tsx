import { IconChevronDown, IconLoader2 } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';

type Props = {
  count: number;
  hasMore: boolean;
  loading: boolean;
  disabled: boolean;
  error?: string;
  onLoadMore: () => void;
};

export function ModerationLoadMore({ count, hasMore, loading, disabled, error, onLoadMore }: Props) {
  const Icon = loading ? IconLoader2 : IconChevronDown;
  return (
    <div className='moderation-load-more'>
      {hasMore && (
        <Button variant='outline' onClick={onLoadMore} disabled={disabled || loading}>
          {loading ? 'Đang tải…' : error ? 'Thử tải thêm' : 'Tải thêm'}
          <Icon data-icon='inline-end' className={loading ? 'spin' : undefined} aria-hidden='true' />
        </Button>
      )}
      <span role='status'>{count} bài đã tải</span>
      {error && (
        <p className='inline-error' role='alert'>
          {error}
        </p>
      )}
    </div>
  );
}
