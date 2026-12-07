import { IconClock, IconInbox, IconChecks, IconHourglassHigh } from '@tabler/icons-react';
import { Card, CardHeader, CardTitle, CardContent, CardAction } from '@bas/ui/components/ui/card';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { analyticsNumber, analyticsPeriodLabel, type ModerationAnalytics } from '../../analytics';
export function AnalyticsStats({
  data,
  days,
  loading
}: {
  data?: ModerationAnalytics;
  days: number;
  loading: boolean;
}) {
  const periodNote = analyticsPeriodLabel(days);
  const submittedNote =
    data && data.totals.withMedia > 0
      ? `${periodNote} · ${analyticsNumber(data.totals.withMedia)} có ảnh/video`
      : periodNote;
  const stats = [
    { label: 'Đang chờ', value: data?.snapshot.pending, note: 'Hiện tại', Icon: IconClock, tone: 'pending' },
    {
      label: 'Bài mới',
      value: data?.totals.submitted,
      note: submittedNote,
      Icon: IconInbox,
      tone: 'submitted'
    },
    {
      label: 'Đã xử lý',
      value: data?.totals.processed,
      note: analyticsPeriodLabel(days),
      Icon: IconChecks,
      tone: 'published'
    },
    {
      label: 'Chờ quá 24 giờ',
      value: data?.snapshot.overdue,
      note: 'Hiện tại',
      Icon: IconHourglassHigh,
      tone: 'rejected'
    }
  ];
  return (
    <div className='analytics-stats'>
      {stats.map(({ label, value, note, Icon, tone }) => (
        <Card className='analytics-stat' data-tone={tone} key={label}>
          <CardHeader>
            <CardTitle>{label}</CardTitle>
            <CardAction>
              <span className='analytics-stat-icon'>
                <Icon aria-hidden='true' />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent>
            {value === undefined && loading ? (
              <Skeleton className='analytics-number-skeleton' />
            ) : (
              <strong className='analytics-stat-value'>{value === undefined ? '—' : analyticsNumber(value)}</strong>
            )}
            <span className='analytics-stat-note'>{note}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
