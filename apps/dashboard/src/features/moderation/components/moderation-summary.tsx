import { IconFiles, IconClock, IconCircleCheck, IconEyeOff } from '@tabler/icons-react';
import type { ModerationSummary } from '../types';
const metrics = [
  { key: 'total', label: 'Tất cả confession', Icon: IconFiles },
  { key: 'pending', label: 'Chờ duyệt', Icon: IconClock },
  { key: 'published', label: 'Đã đăng', Icon: IconCircleCheck },
  { key: 'hidden', label: 'Đã ẩn', Icon: IconEyeOff }
] as const;
export function ModerationSummaryCards({ data }: { data?: ModerationSummary }) {
  return (
    <div className='summary-grid'>
      {metrics.map(({ key, label, Icon }) => (
        <div className='summary-card' key={key}>
          <div>
            <span>{label}</span>
            <strong>{data ? data[key].toLocaleString('vi-VN') : '—'}</strong>
          </div>
          <Icon aria-hidden='true' />
        </div>
      ))}
    </div>
  );
}
