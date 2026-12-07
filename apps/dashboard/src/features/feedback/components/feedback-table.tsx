import { IconEye } from '@tabler/icons-react';
import { formatDateTime } from '@bas/utils';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@bas/ui/components/ui/table';
import { EmptyRows } from '@/shared/components/query-feedback';
import type { AdminFeedbackItem } from '../types';
import { FeedbackStars } from './feedback-stars';

function isLongMessage(message: string) {
  return message.length > 180 || message.split('\n').length > 3;
}

function RatingCell({ rating }: { rating: number }) {
  return (
    <div className='feedback-rating-cell'>
      <FeedbackStars rating={rating} size={15} />
      <Badge variant='outline' className='font-mono'>
        {rating}/5
      </Badge>
    </div>
  );
}

function MessageCell({
  item,
  onOpenDetail
}: {
  item: AdminFeedbackItem;
  onOpenDetail: (item: AdminFeedbackItem) => void;
}) {
  if (!item.message) {
    return <span className='feedback-message-empty'>Không có lời nhắn</span>;
  }

  const expandable = isLongMessage(item.message);
  return (
    <div className='feedback-message-cell'>
      <p className='feedback-message-text' data-clamped={expandable}>
        {item.message}
      </p>
      {expandable && (
        <Button
          type='button'
          variant='ghost'
          size='sm'
          className='feedback-expand-btn'
          onClick={() => onOpenDetail(item)}
        >
          <IconEye data-icon='inline-start' aria-hidden='true' />
          Xem đầy đủ
        </Button>
      )}
    </div>
  );
}

export function FeedbackTable({
  items,
  loading,
  hasActiveFilters,
  onOpenDetail
}: {
  items: AdminFeedbackItem[];
  loading: boolean;
  hasActiveFilters: boolean;
  onOpenDetail: (item: AdminFeedbackItem) => void;
}) {
  return (
    <>
      <div className='feedback-desktop-list'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='feedback-rating-column'>Đánh giá</TableHead>
              <TableHead>Lời nhắn</TableHead>
              <TableHead className='feedback-date-column'>Thời gian</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton className='h-4 w-32' />
                    </TableCell>
                    <TableCell>
                      <Skeleton className='h-4 w-full' />
                    </TableCell>
                    <TableCell>
                      <Skeleton className='h-4 w-28' />
                    </TableCell>
                  </TableRow>
                ))
              : items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <RatingCell rating={item.rating} />
                    </TableCell>
                    <TableCell>
                      <MessageCell item={item} onOpenDetail={onOpenDetail} />
                    </TableCell>
                    <TableCell className='table-date feedback-date-cell'>
                      <time dateTime={item.createdAt}>{formatDateTime(item.createdAt)}</time>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>

      <ul className='feedback-card-list' aria-label='Danh sách góp ý'>
        {loading
          ? Array.from({ length: 3 }, (_, index) => (
              <li key={index} className='feedback-card'>
                <Skeleton className='h-16 w-full' />
              </li>
            ))
          : items.map((item) => (
              <li key={item.id} className='feedback-card'>
                <div className='feedback-card-top'>
                  <RatingCell rating={item.rating} />
                  <time className='table-date' dateTime={item.createdAt}>
                    {formatDateTime(item.createdAt)}
                  </time>
                </div>
                <MessageCell item={item} onOpenDetail={onOpenDetail} />
              </li>
            ))}
      </ul>

      {!loading && !items.length && (
        <EmptyRows label={hasActiveFilters ? 'Không tìm thấy góp ý phù hợp' : 'Chưa có góp ý nào'} />
      )}
    </>
  );
}
