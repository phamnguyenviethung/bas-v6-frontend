import { lazy, Suspense } from 'react';
import { IconRefresh } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { FilterSelect } from '@/shared/components/filter-select';
import { AuthBoundary } from '@/features/auth';
import type { DashboardSession } from '@/shared/types';
import { DashboardLayout } from '@/shared/layouts/dashboard-layout';
import { QueryError } from '@/shared/components/query-feedback';
import { useModerationAnalytics } from '../hooks/use-moderation-analytics';
import { WelcomeBanner } from '../components/welcome-banner';
import { useWelcomeBanner } from '../hooks/use-welcome-banner';
import { AnalyticsStats } from '../components/analytics/analytics-stats';
import { analyticsPeriodOptions } from '../analytics';
const AnalyticsCharts = lazy(() => import('../components/analytics/analytics-charts'));
function ChartSkeletons() {
  return (
    <div className='analytics-charts' aria-label='Đang tải biểu đồ' aria-busy='true'>
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton className='analytics-panel-skeleton' key={index} />
      ))}
    </div>
  );
}
function Workspace({ session }: { session: DashboardSession }) {
  const model = useModerationAnalytics(session.user.id);
  const welcome = useWelcomeBanner(session.user);
  return (
    <DashboardLayout session={session} section='confessions'>
      <h1 className='sr-only'>Trang chủ</h1>
      <WelcomeBanner {...welcome} pending={model.data?.snapshot.pending} />
      <div className='analytics-toolbar'>
        <div className='analytics-toolbar-controls'>
          <FilterSelect
            label='Khoảng thời gian thống kê'
            value={String(model.days)}
            onChange={model.setDays}
            options={analyticsPeriodOptions}
          />
          <Button
            type='button'
            variant='outline'
            size='icon'
            onClick={model.refresh}
            disabled={model.refreshing}
            aria-label='Làm mới thống kê'
            title='Làm mới thống kê'
          >
            <IconRefresh className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
          </Button>
        </div>
      </div>
      {model.error && <QueryError message={model.error} onRetry={model.refresh} />}
      <AnalyticsStats data={model.data} days={model.days} loading={model.loading} />
      {model.data ? (
        <Suspense fallback={<ChartSkeletons />}>
          <AnalyticsCharts data={model.data} />
        </Suspense>
      ) : model.loading ? (
        <ChartSkeletons />
      ) : null}
    </DashboardLayout>
  );
}
export function ModerationOverviewPage() {
  return <AuthBoundary section='confessions'>{(session) => <Workspace session={session} />}</AuthBoundary>;
}
