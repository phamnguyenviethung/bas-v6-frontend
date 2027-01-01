import type { CSSProperties } from 'react';
import { CategoryIcon, categoryAccentCssVars } from '@/features/categories';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import type { PendingInsightsModel } from '../types';

export function PendingInsights({ loading, error, view }: PendingInsightsModel) {
  if (loading) return <Skeleton className='approval-insights-skeleton' aria-label='Đang tải thống kê kiểm duyệt' />;
  if (error)
    return (
      <p className='approval-insights-error' role='status'>
        Chưa tải được thống kê kiểm duyệt.
      </p>
    );
  if (!view) return null;
  return (
    <section className='approval-insights' aria-label='Thống kê kiểm duyệt'>
      <dl className='approval-insights-stats'>
        {view.stats.map((stat) => (
          <div key={stat.label} data-warn={stat.warn || undefined} data-tone={stat.tone || undefined}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
            {stat.detail && <span className='approval-insights-detail'>{stat.detail}</span>}
          </div>
        ))}
      </dl>
      {view.chips.length > 0 && (
        <div className='approval-insights-categories'>
          <h2>Danh mục đang chờ</h2>
          <ul>
            {view.chips.map((chip) => {
              const accentVars = !chip.muted && chip.isActive ? categoryAccentCssVars(chip.color) : undefined;
              return (
                <li
                  key={chip.id}
                  data-muted={chip.muted || undefined}
                  data-cat-accent={accentVars ? 'true' : undefined}
                  style={{ ...accentVars, '--share': `${Math.max(6, Math.round(chip.share * 100))}%` } as CSSProperties}
                >
                  {!chip.muted && <CategoryIcon icon={chip.icon} />}
                  <span>{chip.name}</span>
                  <b>{chip.count}</b>
                </li>
              );
            })}
            {view.hiddenCount > 0 && <li className='approval-insights-more'>+{view.hiddenCount} danh mục khác</li>}
          </ul>
        </div>
      )}
    </section>
  );
}
