import { Link } from '@tanstack/react-router';
import {
  IconArrowUpRight,
  IconBolt,
  IconCalendarCheck,
  IconChartBar,
  IconChecks,
  IconFlame,
  IconLock,
  IconRocket,
  IconTrophy
} from '@tabler/icons-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Button } from '@bas/ui/components/ui/button';
import { Badge } from '@bas/ui/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@bas/ui/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@bas/ui/components/ui/chart';
import { EmptyState } from '@bas/ui/components/empty-state';
import type { ProfileAnalytics, ProfileStats } from '../types';
import { chartDate, profileNumber as number } from '../format';
const chartConfig = { mine: { label: 'Bạn đã xử lý', color: 'var(--primary)' } };
export function ProfileStatistics({ data, stats }: { data: ProfileAnalytics; stats: ProfileStats }) {
  const outcomes = [
    { key: 'published', label: 'Đã duyệt', value: stats.published, note: 'Tâm sự được lên sóng' },
    { key: 'hidden', label: 'Đã ẩn', value: stats.hidden, note: 'Cất lại một chút riêng tư' },
    { key: 'rejected', label: 'Từ chối', value: stats.rejected, note: 'Giữ góc chia sẻ lành mạnh' }
  ];
  const achievements = [
    {
      icon: IconRocket,
      title: 'Phát súng mở màn',
      description: 'Xử lý ít nhất 1 bài',
      unlocked: stats.processed >= 1,
      progress: stats.processed,
      goal: 1
    },
    {
      icon: IconBolt,
      title: 'Mười điểm nhiệt tình',
      description: 'Xử lý 10 bài trong kỳ',
      unlocked: stats.processed >= 10,
      progress: stats.processed,
      goal: 10
    },
    {
      icon: IconFlame,
      title: 'Có mặt, có tâm',
      description: 'Hoạt động 7 ngày trong kỳ',
      unlocked: stats.activeDays >= 7,
      progress: stats.activeDays,
      goal: 7
    },
    {
      icon: IconTrophy,
      title: 'Hàng chờ rén ngang',
      description: 'Xử lý 100 bài trong kỳ',
      unlocked: stats.processed >= 100,
      progress: stats.processed,
      goal: 100
    }
  ];
  return (
    <div className='profile-stats-content'>
      <div className='profile-metrics'>
        <div className='profile-metric profile-metric-main'>
          <IconChecks aria-hidden='true' />
          <span>Bài đã xử lý</span>
          <strong>{number(stats.processed)}</strong>
          <p>{stats.processed ? 'Mỗi bài là một lần bạn có mặt.' : 'Mọi chiến thần đều bắt đầu từ số 0.'}</p>
        </div>
        <div className='profile-metric'>
          <IconCalendarCheck aria-hidden='true' />
          <span>Ngày có hoạt động</span>
          <strong>
            {stats.activeDays}
            <small> / {data.period.days}</small>
          </strong>
          <p>Không cần chấm công, vẫn ghi nhận.</p>
        </div>
        <div className='profile-metric'>
          <IconChartBar aria-hidden='true' />
          <span>Trung bình mỗi ngày</span>
          <strong>
            {stats.dailyAverage}
            <small> bài</small>
          </strong>
          <p>Cao nhất {number(stats.bestDay)} bài/ngày trong kỳ.</p>
        </div>
        <div className='profile-metric'>
          <IconBolt aria-hidden='true' />
          <span>Đóng góp của bạn</span>
          <strong>
            {stats.share}
            <small>%</small>
          </strong>
          <p>Trong {number(data.totals.processed)} bài cả đội đã xử lý.</p>
        </div>
      </div>
      <div className='profile-chart-grid'>
        <Card className='profile-activity'>
          <CardHeader>
            <CardTitle>Nhịp làm việc của bạn</CardTitle>
            <CardDescription>Có hôm bùng nổ, có hôm cần một ly trà.</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.processed === 0 ? (
              <EmptyState className='profile-stats-empty'>
                <IconRocket aria-hidden='true' />
                <strong>Sân khấu đang chờ bạn</strong>
                <p>Chưa có bài được bạn xử lý trong {data.period.days} ngày này.</p>
                <Button variant='outline' asChild>
                  <Link to='/moderation'>
                    Ghé hàng chờ <IconArrowUpRight data-icon='inline-end' aria-hidden='true' />
                  </Link>
                </Button>
              </EmptyState>
            ) : (
              <ChartContainer config={chartConfig} className='profile-activity-chart'>
                <AreaChart accessibilityLayer data={data.daily} margin={{ top: 12, right: 12, bottom: 0, left: -20 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey='date' tickFormatter={chartDate} tickLine={false} axisLine={false} minTickGap={28} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                  <ChartTooltip
                    content={<ChartTooltipContent labelFormatter={(value) => chartDate(String(value))} />}
                  />
                  <Area
                    type='monotone'
                    dataKey='mine'
                    stroke='var(--primary)'
                    fill='var(--primary)'
                    fillOpacity={0.12}
                    strokeWidth={2.5}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ChartContainer>
            )}
            <details className='profile-chart-data'>
              <summary>Xem dữ liệu theo ngày</summary>
              <div className='profile-data-scroll'>
                <table>
                  <caption>Số bài bạn xử lý, múi giờ Việt Nam</caption>
                  <thead>
                    <tr>
                      <th scope='col'>Ngày</th>
                      <th scope='col'>Đã duyệt</th>
                      <th scope='col'>Đã ẩn</th>
                      <th scope='col'>Từ chối</th>
                      <th scope='col'>Tổng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.daily.map((day) => (
                      <tr key={day.date}>
                        <th scope='row'>{chartDate(day.date)}</th>
                        <td>{day.published}</td>
                        <td>{day.hidden}</td>
                        <td>{day.rejected}</td>
                        <td>{day.mine}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Những cú click có tâm</CardTitle>
            <CardDescription>Kết quả xử lý của riêng bạn.</CardDescription>
          </CardHeader>
          <CardContent className='profile-outcomes'>
            {outcomes.map((outcome) => (
              <div className='profile-outcome' key={outcome.key}>
                <div>
                  <span>
                    <i aria-hidden='true' style={{ background: `var(--status-${outcome.key})` }} />
                    {outcome.label}
                  </span>
                  <strong>{number(outcome.value)}</strong>
                </div>
                <div className='profile-outcome-track'>
                  <span
                    style={{
                      width: `${stats.processed ? (outcome.value / stats.processed) * 100 : 0}%`,
                      background: `var(--status-${outcome.key})`
                    }}
                  />
                </div>
                <p>{outcome.note}</p>
              </div>
            ))}
            <p className='profile-outcome-note'>
              Tính lần xử lý đầu tiên của mỗi bài đang chờ. Thay đổi trạng thái sau đó không cộng lặp.
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Tủ thành tích nho nhỏ</CardTitle>
          <CardDescription>
            Mở khóa bằng đóng góp trong {data.period.days} ngày đã chọn. Danh hiệu vui, công sức thật.
          </CardDescription>
        </CardHeader>
        <CardContent className='profile-achievements'>
          {achievements.map((item) => (
            <div className='profile-achievement' data-unlocked={item.unlocked} key={item.title}>
              <span className='profile-achievement-icon'>
                <item.icon aria-hidden='true' />
              </span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <span>
                  {Math.min(item.progress, item.goal)} / {item.goal}
                </span>
              </div>
              {item.unlocked ? <Badge variant='secondary'>Đã mở</Badge> : <IconLock aria-label='Chưa mở khóa' />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
