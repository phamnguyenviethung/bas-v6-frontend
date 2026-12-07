import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@bas/ui/components/ui/chart';
import { Badge } from '@bas/ui/components/ui/badge';
import { EmptyState } from '@bas/ui/components/empty-state';
import {
  analyticsDaypartBreakdown,
  analyticsFormatPeakSummary,
  analyticsHourLabel,
  analyticsHourRange,
  analyticsNumber,
  analyticsPeakHours,
  analyticsPeriodLabel,
  type ModerationAnalytics
} from '../../analytics';

const hourChartConfig = {
  count: { label: 'Bài gửi', color: 'var(--status-submitted)' }
} satisfies ChartConfig;

const hourTicks = [0, 3, 6, 9, 12, 15, 18, 21];

export function HourlySubmissionsCard({ data }: { data: ModerationAnalytics }) {
  const peak = analyticsPeakHours(data.hourlySubmissions);
  const peakSet = new Set(peak.hours);
  const dayparts = analyticsDaypartBreakdown(data.hourlySubmissions);

  return (
    <Card className='analytics-panel analytics-hours'>
      <CardHeader>
        <CardTitle>
          <h2>Khung giờ gửi bài</h2>
        </CardTitle>
        <CardAction>
          <Badge variant='secondary'>{analyticsPeriodLabel(data.period.days)}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        {peak.total > 0 ? (
          <>
            <div className='analytics-peak-callout'>
              <span className='analytics-peak-label'>Giờ cao điểm</span>
              <div className='analytics-peak-value'>
                <strong>{analyticsFormatPeakSummary(peak.hours)}</strong>
                <span>
                  {analyticsNumber(peak.maxCount)} bài ({peak.share}%)
                </span>
              </div>
            </div>
            <ChartContainer
              config={hourChartConfig}
              className='analytics-hours-chart'
              aria-label='Số lượng confession gửi theo 24 khung giờ Việt Nam'
            >
              <BarChart
                accessibilityLayer
                data={data.hourlySubmissions}
                margin={{ left: -20, right: 6, top: 8, bottom: 0 }}
              >
                <CartesianGrid vertical={false} stroke='var(--border)' strokeDasharray='3 5' />
                <XAxis
                  dataKey='hour'
                  ticks={hourTicks}
                  tickFormatter={(value) => analyticsHourLabel(Number(value))}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tickMargin={6} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(_value, payload) => {
                        const rawHour = (payload?.[0]?.payload as { hour?: number } | undefined)?.hour;
                        return rawHour === undefined ? '' : `${analyticsHourRange(rawHour)} (giờ VN)`;
                      }}
                    />
                  }
                />
                <Bar dataKey='count' radius={[4, 4, 0, 0]} maxBarSize={18} isAnimationActive={false}>
                  {data.hourlySubmissions.map((entry) => (
                    <Cell
                      key={entry.hour}
                      fill={
                        peakSet.has(entry.hour)
                          ? 'var(--primary)'
                          : 'color-mix(in srgb, var(--status-submitted) 50%, transparent)'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
            <div className='analytics-dayparts'>
              {dayparts.map((band) => (
                <div className='analytics-daypart' data-peak={band.isPeak || undefined} key={band.key}>
                  <div className='analytics-daypart-head'>
                    <span>{band.label}</span>
                    <small>{band.range}</small>
                  </div>
                  <div className='analytics-daypart-metric'>
                    <strong>{analyticsNumber(band.count)}</strong>
                    <span>{band.share}%</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <EmptyState className='analytics-empty'>Chưa có dữ liệu</EmptyState>
        )}
      </CardContent>
    </Card>
  );
}
