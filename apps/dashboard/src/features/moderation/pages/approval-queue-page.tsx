import { IconCalendar, IconRefresh, IconSearch } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { AuthBoundary } from '@/features/auth';
import { FilterSelect } from '@/shared/components/filter-select';
import { EmptyRows, QueryError } from '@/shared/components/query-feedback';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import type { DashboardSession } from '@/shared/types';
import { ApprovalCard } from '../components/approval-card';
import { ApprovalDialog } from '../components/approval-dialog';
import { ApprovalToolbar } from '../components/approval-toolbar';
import { ModerationLoadMore } from '../components/moderation-load-more';
import { ModerationDetail } from '../components/moderation-detail';
import { PendingInsights } from '../components/pending-insights';
import { RejectDialog } from '../components/reject-dialog';
import { usePendingInsights } from '../hooks/use-pending-insights';
import { useApprovalQueue } from '../hooks/use-approval-queue';
import { statusOptions } from '../types';

function ApprovalWorkspace({ session }: { session: DashboardSession }) {
  const queue = useApprovalQueue(session.user.id);
  const insights = usePendingInsights(session.user.id);
  return (
    <DashboardLayout session={session} section='moderation'>
      <h1 className='sr-only'>{queue.canManageCfs ? 'Duyệt confession' : 'Danh sách confession'}</h1>
      <div className='approval-filters'>
        <div className='search-field'>
          <IconSearch aria-hidden='true' />
          <Input
            type='search'
            aria-label='Tìm nội dung hoặc mã confession'
            placeholder='Tìm bài'
            value={queue.search}
            onChange={(event) => queue.setSearch(event.target.value)}
            disabled={queue.locked}
          />
        </div>
        <FilterSelect
          label='Lọc trạng thái'
          value={queue.status}
          onChange={queue.setStatus}
          options={statusOptions}
          disabled={queue.locked}
        />
        <Button
          variant='outline'
          size='icon'
          className='approval-refresh'
          aria-label='Làm mới danh sách'
          title='Làm mới danh sách'
          onClick={queue.refresh}
          disabled={queue.locked || queue.refreshing}
        >
          <IconRefresh className={queue.refreshing ? 'spin' : undefined} aria-hidden='true' />
        </Button>
        {queue.summary && <span className='approval-pending-count'>{queue.summary.pending} bài chờ duyệt</span>}
      </div>
      <PendingInsights {...insights} />
      <section className='approval-queue' aria-label='Danh sách duyệt confession'>
        {queue.canManageCfs && (
          <ApprovalToolbar
            count={queue.selectedIds.size}
            eligibleCount={queue.eligibleCount}
            canSelect={queue.canSelect}
            approving={queue.approving}
            onSelectAll={queue.selectAll}
            onClear={queue.clearSelection}
            onApprove={queue.approve}
          />
        )}
        {queue.approvedCount > 0 && (
          <p className='approval-feedback inline-success' role='status'>
            Đã duyệt và đăng {queue.approvedCount} confession.
          </p>
        )}
        {queue.rejectedShortId && (
          <p className='approval-feedback inline-success' role='status'>
            Đã từ chối confession #{queue.rejectedShortId}.
          </p>
        )}
        {queue.approvalError && (
          <p className='approval-feedback inline-error' role='alert'>
            {queue.approvalError}
          </p>
        )}
        {queue.refreshError && <QueryError message={queue.refreshError} onRetry={queue.refresh} />}
        {queue.error ? (
          <QueryError message={queue.error} onRetry={queue.refresh} />
        ) : !queue.listReady ? (
          <div className='approval-list' aria-busy='true' aria-label='Đang tải confession'>
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className='approval-skeleton' />
            ))}
          </div>
        ) : queue.items.length ? (
          <div className='approval-days'>
            {queue.days.map(({ day, items }) => (
              <section key={day} className='approval-day' aria-label={day}>
                <h2 className='approval-day-heading'>
                  <IconCalendar aria-hidden='true' />
                  {day}
                </h2>
                <div className='approval-list'>
                  {items.map((item) => (
                    <ApprovalCard
                      key={item.id}
                      item={item}
                      selected={queue.selectedIds.has(item.id)}
                      selectionDisabled={!queue.canSelect || (queue.selectionFull && !queue.selectedIds.has(item.id))}
                      detailDisabled={queue.locked}
                      onSelect={(checked) => queue.toggle(item.id, checked)}
                      onOpen={() => queue.openDetail(item.id)}
                      reaction={queue.reactions}
                      canRevert={queue.canManageCfs}
                      onRevert={queue.revert}
                      canReject={queue.canManageCfs}
                      onReject={() => queue.openReject(item)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className='approval-empty'>
            <EmptyRows
              label={
                queue.status === 'pending' && !queue.search.trim()
                  ? 'Không còn confession chờ duyệt'
                  : 'Không tìm thấy confession nào'
              }
            />
          </div>
        )}
        {queue.listReady && queue.items.length > 0 && (
          <ModerationLoadMore
            count={queue.items.length}
            hasMore={queue.hasMore}
            loading={queue.loadingMore}
            disabled={queue.locked || queue.refreshing}
            error={queue.loadMoreError}
            onLoadMore={queue.loadMore}
          />
        )}
      </section>
      <ModerationDetail {...queue.detail} />
      {queue.canManageCfs && <ApprovalDialog {...queue.approvalDialog} />}
      {queue.canManageCfs && <RejectDialog {...queue.rejectDialog} />}
    </DashboardLayout>
  );
}

export function ApprovalQueuePage() {
  return <AuthBoundary section='moderation'>{(session) => <ApprovalWorkspace session={session} />}</AuthBoundary>;
}
