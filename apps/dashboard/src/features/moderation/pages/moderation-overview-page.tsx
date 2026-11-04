import { IconRefresh, IconSearch } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { FilterSelect } from '@/shared/components/filter-select';
import { QueryError } from '@/shared/components/query-feedback';
import { statusOptions } from '../types';
import { useModeration } from '../hooks/use-moderation';
import { ModerationSummaryCards } from '../components/moderation-summary';
import { ModerationTable } from '../components/moderation-table';
import { ModerationLoadMore } from '../components/moderation-load-more';
import { ModerationDetail } from '../components/moderation-detail';
function Workspace({ session }: { session: DashboardSession }) {
  const model = useModeration(session.user.id);
  return (
    <DashboardLayout session={session} section='confessions'>
      <div className='page-heading'>
        <div>
          <h1>Quản lý confession</h1>
          <p>Xem tất cả bài gửi và theo dõi trạng thái.</p>
        </div>
        <Button variant='outline' onClick={model.refresh} disabled={model.refreshing}>
          <IconRefresh data-icon='inline-start' className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
          Làm mới
        </Button>
      </div>
      <ModerationSummaryCards data={model.summary} />
      {model.summaryError && <QueryError message={model.summaryError} onRetry={model.refresh} />}
      <section className='data-panel' aria-label='Danh sách confession'>
        <div className='panel-heading'>
          <h2>Danh sách confession</h2>
        </div>
        <div className='table-toolbar'>
          <div className='search-field'>
            <IconSearch aria-hidden='true' />
            <Input
              aria-label='Tìm confession'
              placeholder='Tìm nội dung hoặc mã confession…'
              value={model.search}
              onChange={(event) => model.setSearch(event.target.value)}
            />
          </div>
          <FilterSelect
            label='Lọc trạng thái'
            value={model.status}
            onChange={model.setStatus}
            options={statusOptions}
          />
        </div>
        {model.refreshError && <QueryError message={model.refreshError} onRetry={model.refresh} />}
        {model.error ? (
          <QueryError message={model.error} onRetry={model.refresh} />
        ) : (
          <ModerationTable items={model.items} loading={model.loading} onOpen={model.openDetail} />
        )}
        {model.listReady && model.items.length > 0 && (
          <ModerationLoadMore
            count={model.items.length}
            hasMore={model.hasMore}
            loading={model.loadingMore}
            disabled={model.refreshing}
            error={model.loadMoreError}
            onLoadMore={model.loadMore}
          />
        )}
      </section>
      <ModerationDetail {...model.detail} />
    </DashboardLayout>
  );
}
export function ModerationOverviewPage() {
  return <AuthBoundary>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
