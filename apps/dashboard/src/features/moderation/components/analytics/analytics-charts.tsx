import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, CardAction } from '@bas/ui/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@bas/ui/components/ui/chart';
import { Badge } from '@bas/ui/components/ui/badge';
import { EmptyState } from '@bas/ui/components/empty-state';
import {
  analyticsDay,
  analyticsNumber,
  analyticsPeriodLabel,
  analyticsTimestamp,
  analyticsStatusData,
  ageLabels,
  type ModerationAnalytics
} from '../../analytics';
import { statusLabels } from '../../types';
const config = {
  submitted: { label: 'Bài gửi', color: 'var(--status-submitted)' },
  processed: { label: 'Đã xử lý', color: 'var(--status-published)' },
  pending: { label: 'Chờ duyệt', color: 'var(--status-pending)' },
  published: { label: 'Đã đăng', color: 'var(--status-published)' },
  hidden: { label: 'Đã ẩn', color: 'var(--status-hidden)' },
  rejected: { label: 'Từ chối', color: 'var(--status-rejected)' }
} satisfies ChartConfig;
function Legend({ names }: { names: (keyof typeof config)[] }) {
  return (
    <ul className='analytics-legend'>
      {names.map((name) => (
        <li key={name}>
          <span style={{ background: config[name].color }} />
          {config[name].label}
        </li>
      ))}
    </ul>
  );
}
function NoData() {
  return <EmptyState className='analytics-empty'>Chưa có dữ liệu</EmptyState>;
}
function DailyNumbers({ data }: { data: ModerationAnalytics }) {
  const unit = data.period.days === 1 ? 'giờ' : 'ngày';
  return (
    <details className='analytics-data-details'>
      <summary>Xem số liệu theo {unit}</summary>
      <div className='analytics-data-scroll'>
        <table>
          <caption className='sr-only'>Bài gửi và đã xử lý theo {unit}</caption>
          <thead>
            <tr>
              <th scope='col'>{data.period.days === 1 ? 'Giờ' : 'Ngày'}</th>
              <th scope='col'>Bài gửi</th>
              <th scope='col'>Đã xử lý</th>
            </tr>
          </thead>
          <tbody>
            {data.daily.map((day) => (
              <tr key={day.date}>
                <th scope='row'>{analyticsTimestamp(day.date)}</th>
                <td>{analyticsNumber(day.submitted)}</td>
                <td>{analyticsNumber(day.processed)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
export default function AnalyticsCharts({ data }: { data: ModerationAnalytics }) {
  const statuses = analyticsStatusData(data);
  const ages = data.pendingAge.map((item, index) => ({
    ...item,
    label: ageLabels[item.bucket] ?? item.bucket,
    fill: ['var(--status-published)', 'var(--status-submitted)', 'var(--status-pending)', 'var(--status-rejected)'][
      index
    ]
  }));
  const hasFlow = data.totals.submitted + data.totals.processed > 0;
  return (
    <div className='analytics-charts'>
      <Card className='analytics-panel analytics-flow'>
        <CardHeader>
          <CardTitle>
            <h2>Nhịp duyệt bài</h2>
          </CardTitle>
          <CardAction>
            <Badge variant='secondary'>{analyticsPeriodLabel(data.period.days)}</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Legend names={['submitted', 'processed']} />
          {hasFlow ? (
            <ChartContainer
              config={config}
              className='analytics-chart'
              aria-label={`Bài gửi và bài đã xử lý theo ${data.period.days === 1 ? 'giờ' : 'ngày'}`}
            >
              <AreaChart accessibilityLayer data={data.daily} margin={{ left: -20, right: 8, top: 12, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke='var(--border)' strokeDasharray='3 5' />
                <XAxis
                  dataKey='date'
                  tickFormatter={analyticsDay}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={30}
                  tickMargin={12}
                />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip
                  content={<ChartTooltipContent labelFormatter={(value) => analyticsTimestamp(String(value))} />}
                />
                <Area
                  type='monotone'
                  dataKey='submitted'
                  stroke='var(--status-submitted)'
                  fill='var(--status-submitted)'
                  fillOpacity={0.09}
                  strokeWidth={2.5}
                  isAnimationActive={false}
                />
                <Area
                  type='monotone'
                  dataKey='processed'
                  stroke='var(--status-published)'
                  fill='var(--status-published)'
                  fillOpacity={0.12}
                  strokeWidth={2.5}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ChartContainer>
          ) : (
            <NoData />
          )}
          <DailyNumbers data={data} />
        </CardContent>
      </Card>
      <Card className='analytics-panel analytics-status'>
        <CardHeader>
          <CardTitle>
            <h2>Trạng thái bài</h2>
          </CardTitle>
          <CardAction>
            <Badge variant='secondary'>Hiện tại</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          {data.snapshot.total ? (
            <div className='analytics-donut-wrap'>
              <ChartContainer config={config} className='analytics-donut' aria-label='Tỷ trọng trạng thái confession'>
                <PieChart accessibilityLayer>
                  <ChartTooltip content={<ChartTooltipContent nameKey='key' hideLabel />} />
                  <Pie
                    data={statuses.filter((item) => item.count > 0)}
                    dataKey='count'
                    nameKey='key'
                    innerRadius='68%'
                    outerRadius='90%'
                    paddingAngle={3}
                    strokeWidth={0}
                    isAnimationActive={false}
                  >
                    {statuses
                      .filter((item) => item.count > 0)
                      .map((item) => (
                        <Cell key={item.key} fill={item.fill} />
                      ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className='analytics-donut-total'>
                <strong>{analyticsNumber(data.snapshot.total)}</strong>
                <span>tổng bài</span>
              </div>
            </div>
          ) : (
            <NoData />
          )}
          <ul className='analytics-status-list'>
            {statuses.map(({ key, count, fill }) => (
              <li key={key}>
                <span className='analytics-color-dot' style={{ background: fill }} />
                <span>{statusLabels[key]}</span>
                <strong>{analyticsNumber(count)}</strong>
                <span>{data.snapshot.total ? Math.round((count / data.snapshot.total) * 100) : 0}%</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card className='analytics-panel analytics-age'>
        <CardHeader>
          <CardTitle>
            <h2>Bài chờ bao lâu?</h2>
          </CardTitle>
          <CardAction>
            <Badge variant='secondary'>Hiện tại</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className='analytics-age-bars'>
            {ages.map(({ bucket, count, label, fill }) => (
              <div className='analytics-age-row' key={bucket}>
                <div>
                  <span>{label}</span>
                  <strong>
                    {analyticsNumber(count)} <small>bài</small>
                  </strong>
                </div>
                <div className='analytics-age-track'>
                  <span
                    style={{
                      width: `${(count / Math.max(1, ...ages.map((item) => item.count))) * 100}%`,
                      background: fill
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className='analytics-footnote'>Tính từ lúc gửi bài</p>
        </CardContent>
      </Card>
      <Card className='analytics-panel analytics-personal'>
        <CardHeader>
          <CardTitle>
            <h2>Bạn đã xử lý</h2>
          </CardTitle>
          <CardAction>
            <Badge variant='secondary'>{analyticsPeriodLabel(data.period.days)}</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className='analytics-personal-total'>
            <strong>{analyticsNumber(data.personal.processed)}</strong>
            <span>bài trong kỳ</span>
          </div>
          <Legend names={['published', 'hidden', 'rejected']} />
          {data.personal.processed ? (
            <ChartContainer
              config={config}
              className='analytics-personal-chart'
              aria-label={`Số bài bạn đã xử lý theo ${data.period.days === 1 ? 'giờ' : 'ngày'}`}
            >
              <BarChart
                accessibilityLayer
                data={data.daily}
                margin={{ left: -20, right: 4, top: 8, bottom: 0 }}
                barSize={12}
              >
                <CartesianGrid vertical={false} stroke='var(--border)' strokeDasharray='3 5' />
                <XAxis
                  dataKey='date'
                  tickFormatter={analyticsDay}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={30}
                  tickMargin={10}
                />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                <ChartTooltip
                  content={<ChartTooltipContent labelFormatter={(value) => analyticsTimestamp(String(value))} />}
                />
                {(['published', 'hidden', 'rejected'] as const).map((key) => (
                  <Bar dataKey={key} key={key} stackId='mine' fill={config[key].color} isAnimationActive={false} />
                ))}
              </BarChart>
            </ChartContainer>
          ) : (
            <div className='analytics-personal-empty'>Chưa có bài xử lý trong kỳ này.</div>
          )}
          <div className='analytics-personal-breakdown'>
            {(['published', 'hidden', 'rejected'] as const).map((key) => (
              <span key={key}>
                {statusLabels[key]} <strong>{analyticsNumber(data.personal[key])}</strong>
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
