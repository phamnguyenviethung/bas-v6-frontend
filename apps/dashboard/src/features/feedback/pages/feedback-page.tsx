import { IconChevronLeft, IconChevronRight, IconRefresh, IconSearch, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { AuthBoundary } from '@/features/auth';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import type { DashboardSession } from '@/shared/types';
import { FeedbackDetailDialog } from '../components/feedback-detail-dialog';
import { FeedbackSummaryCards } from '../components/feedback-summary-cards';
import { FeedbackTable } from '../components/feedback-table';
import { useFeedback } from '../hooks/use-feedback';
import type { FeedbackMessageFilter, FeedbackRatingFilter } from '../types';

const ratingOptions = [
  { value: 'all', label: 'Tất cả số sao' },
  { value: '5', label: '5 sao' },
  { value: '4', label: '4 sao' },
  { value: '3', label: '3 sao' },
  { value: '2', label: '2 sao' },
  { value: '1', label: '1 sao' }
] as const;

const messageOptions = [
  { value: 'all', label: 'Tất cả góp ý' },
  { value: 'true', label: 'Có lời nhắn' },
  { value: 'false', label: 'Chỉ đánh giá sao' }
] as const;

function Workspace({ session }: { session: DashboardSession }) {
  const model = useFeedback(session.user.id);
  const { filters } = model;

  return (
    <DashboardLayout session={session} section='feedback'>
      <div className='page-heading'>
        <div>
          <h1>Góp ý người dùng</h1>
          <p>Đánh giá sao và lời nhắn tự nguyện sau khi gửi confession.</p>
        </div>
        <Button
          type='button'
          variant='outline'
          size='icon'
          aria-label='Làm mới góp ý'
          title='Làm mới góp ý'
          onClick={model.refresh}
          disabled={model.refreshing}
        >
          <IconRefresh className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
        </Button>
      </div>

      {model.summaryError && <QueryError message={model.summaryError} onRetry={model.refresh} />}

      <FeedbackSummaryCards
        summary={model.summary}
        loading={model.summaryLoading}
        activeRating={filters.rating}
        onToggleRating={model.toggleRatingFilter}
      />

      <section className='data-panel' aria-label='Danh sách góp ý'>
        <div className='panel-heading'>
          <h2>Tất cả góp ý</h2>
          <span>{model.total.toLocaleString('vi-VN')} góp ý</span>
        </div>

        <div className='table-toolbar feedback-toolbar'>
          <div className='search-field'>
            <IconSearch aria-hidden='true' />
            <Input
              aria-label='Tìm trong lời nhắn góp ý'
              placeholder='Tìm trong lời nhắn…'
              value={filters.search}
              onChange={(event) => model.setFilter({ search: event.target.value })}
            />
          </div>
          <FilterSelect
            label='Lọc theo số sao'
            value={filters.rating}
            onChange={(value) => model.setFilter({ rating: value as FeedbackRatingFilter })}
            options={ratingOptions}
          />
          <FilterSelect
            label='Lọc theo lời nhắn'
            value={filters.hasMessage}
            onChange={(value) => model.setFilter({ hasMessage: value as FeedbackMessageFilter })}
            options={messageOptions}
          />
          {model.hasActiveFilters && (
            <Button type='button' variant='ghost' onClick={model.clearFilters}>
              <IconX data-icon='inline-start' aria-hidden='true' />
              Xoá bộ lọc
            </Button>
          )}
        </div>

        {model.error ? (
          <QueryError message={model.error} onRetry={model.refresh} />
        ) : (
          <FeedbackTable
            items={model.items}
            loading={model.loading}
            hasActiveFilters={model.hasActiveFilters}
            onOpenDetail={model.openDetail}
          />
        )}

        <div className='table-pagination'>
          <span>
            {model.total
              ? `${((filters.page - 1) * model.pageSize + 1).toLocaleString('vi-VN')}–${Math.min(filters.page * model.pageSize, model.total).toLocaleString('vi-VN')} / ${model.total.toLocaleString('vi-VN')}`
              : '0 góp ý'}
          </span>
          <div>
            <Button variant='outline' onClick={model.previous} disabled={!model.hasPrevious || model.refreshing}>
              <IconChevronLeft data-icon='inline-start' aria-hidden='true' />
              Trước
            </Button>
            <Button variant='outline' onClick={model.next} disabled={!model.hasNext || model.refreshing}>
              Sau
              <IconChevronRight data-icon='inline-end' aria-hidden='true' />
            </Button>
          </div>
        </div>
      </section>

      <FeedbackDetailDialog item={model.selectedItem} onClose={model.closeDetail} />
    </DashboardLayout>
  );
}

export function FeedbackPage() {
  return <AuthBoundary section='feedback'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
