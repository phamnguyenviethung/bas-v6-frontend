import { IconMessage, IconStar, IconStarFilled } from '@tabler/icons-react';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import type { FeedbackRatingFilter, FeedbackSummary } from '../types';
import { FeedbackStars } from './feedback-stars';

const DEFAULT_DISTRIBUTION = [5, 4, 3, 2, 1].map((rating) => ({ rating, count: 0 }));

function formatAverage(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return value.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function sharePercent(count: number, total: number): number {
  if (total <= 0 || count <= 0) return 0;
  return Math.round((count / total) * 100);
}

export function FeedbackSummaryCards({
  summary,
  loading,
  activeRating,
  onToggleRating
}: {
  summary?: FeedbackSummary;
  loading: boolean;
  activeRating: FeedbackRatingFilter;
  onToggleRating: (rating: number) => void;
}) {
  const total = summary?.total ?? 0;
  const withMessage = summary?.withMessage ?? 0;
  const messageShare = sharePercent(withMessage, total);
  const distribution = summary?.distribution ?? DEFAULT_DISTRIBUTION;

  return (
    <div className='feedback-summary-grid'>
      <Card className='feedback-stat-card' data-tone='rating'>
        <CardHeader>
          <CardTitle>Điểm trung bình</CardTitle>
          <CardAction>
            <span className='feedback-stat-icon'>
              <IconStarFilled aria-hidden='true' />
            </span>
          </CardAction>
        </CardHeader>
        <CardContent>
          {summary === undefined && loading ? (
            <Skeleton className='feedback-number-skeleton' />
          ) : (
            <div className='feedback-average-row'>
              <strong className='feedback-stat-value'>{formatAverage(summary?.averageRating)}</strong>
              {summary?.averageRating !== null && summary?.averageRating !== undefined && (
                <span className='feedback-stat-scale'>/ 5</span>
              )}
            </div>
          )}
          <div className='feedback-average-meta'>
            {summary?.averageRating !== null && summary?.averageRating !== undefined && (
              <FeedbackStars rating={summary.averageRating} size={15} />
            )}
            <span className='feedback-stat-note'>
              {total > 0 ? `Trên ${total.toLocaleString('vi-VN')} lượt đánh giá` : 'Chưa có đánh giá'}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className='feedback-stat-card' data-tone='messages'>
        <CardHeader>
          <CardTitle>Tổng góp ý</CardTitle>
          <CardAction>
            <span className='feedback-stat-icon'>
              <IconMessage aria-hidden='true' />
            </span>
          </CardAction>
        </CardHeader>
        <CardContent>
          {summary === undefined && loading ? (
            <Skeleton className='feedback-number-skeleton' />
          ) : (
            <strong className='feedback-stat-value'>{total.toLocaleString('vi-VN')}</strong>
          )}
          <span className='feedback-stat-note'>
            {total > 0
              ? `${withMessage.toLocaleString('vi-VN')} có lời nhắn (${messageShare}%)`
              : 'Chưa ghi nhận phản hồi'}
          </span>
        </CardContent>
      </Card>

      <Card className='feedback-distribution-card'>
        <CardHeader>
          <CardTitle>Phân bố số sao</CardTitle>
          {activeRating !== 'all' && <span className='feedback-dist-hint'>Đang lọc {activeRating} sao</span>}
        </CardHeader>
        <CardContent>
          {summary === undefined && loading ? (
            <div className='feedback-dist-skeletons'>
              {Array.from({ length: 5 }, (_, index) => (
                <Skeleton key={index} className='h-4 w-full' />
              ))}
            </div>
          ) : (
            <div className='feedback-dist-list' role='group' aria-label='Lọc theo số sao'>
              {distribution.map((bucket) => {
                const percent = sharePercent(bucket.count, total);
                const active = activeRating === String(bucket.rating);
                return (
                  <button
                    key={bucket.rating}
                    type='button'
                    className='feedback-dist-row'
                    data-active={active}
                    aria-pressed={active}
                    onClick={() => onToggleRating(bucket.rating)}
                    title={active ? `Bỏ lọc ${bucket.rating} sao` : `Lọc góp ý ${bucket.rating} sao`}
                  >
                    <span className='feedback-dist-label'>
                      <span>{bucket.rating}</span>
                      <IconStar size={13} className='feedback-dist-star' aria-hidden='true' />
                    </span>
                    <span className='feedback-dist-track' aria-hidden='true'>
                      <span className='feedback-dist-fill' style={{ width: `${percent}%` }} />
                    </span>
                    <span className='feedback-dist-count'>
                      {bucket.count.toLocaleString('vi-VN')}
                      <small> ({percent}%)</small>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
