import type { CSSProperties } from 'react';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import type { PendingInsightsModel } from '../types';

export function PendingInsights({ loading, error, view }: PendingInsightsModel) {
  if (loading) return <Skeleton className='approval-insights-skeleton' aria-label='Đang tải tổng quan hàng chờ' />;
  if (error)
    return (
      <p className='approval-insights-error' role='status'>
        Chưa tải được tổng quan hàng chờ.
      </p>
    );
  if (!view) return null;
  return (
    <section className='approval-insights' aria-label='Tổng quan hàng chờ'>
      <dl className='approval-insights-stats'>
        {view.stats.map((stat) => (
          <div key={stat.label} data-warn={stat.warn || undefined}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className='approval-insights-categories'>
        <h2>Danh mục đang chờ</h2>
        <ul>
          {view.chips.map((chip) => (
            <li
              key={chip.id}
              data-muted={chip.muted || undefined}
              style={{ '--share': `${Math.max(6, Math.round(chip.share * 100))}%` } as CSSProperties}
            >
              <span>{chip.name}</span>
              <b>{chip.count}</b>
            </li>
          ))}
          {view.hiddenCount > 0 && <li className='approval-insights-more'>+{view.hiddenCount} danh mục khác</li>}
        </ul>
      </div>
    </section>
  );
}
