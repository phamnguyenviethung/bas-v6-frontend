import { useState } from 'react';
import { CategoryIcon, categoryAccentCssVars } from '@/features/categories';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { EmptyState } from '@bas/ui/components/empty-state';
import {
  analyticsCategoryBreakdown,
  analyticsNumber,
  analyticsPeriodLabel,
  type CategoryScope,
  type ModerationAnalytics
} from '../../analytics';

const INITIAL_VISIBLE = 8;

export function CategoryBreakdownCard({ data }: { data: ModerationAnalytics }) {
  const [scope, setScope] = useState<CategoryScope>('period');
  const [expanded, setExpanded] = useState(false);
  const breakdown = analyticsCategoryBreakdown(data, scope);
  const visibleItems = expanded ? breakdown.items : breakdown.items.slice(0, INITIAL_VISIBLE);
  const hiddenCount = Math.max(0, breakdown.items.length - INITIAL_VISIBLE);
  const hasAny = breakdown.items.length > 0 || breakdown.uncategorized > 0;

  return (
    <Card className='analytics-panel analytics-categories'>
      <CardHeader>
        <CardTitle>
          <h2>Phân bổ danh mục</h2>
        </CardTitle>
        <CardAction>
          <div className='analytics-scope-toggle' role='group' aria-label='Phạm vi thống kê danh mục'>
            <button type='button' aria-pressed={scope === 'period'} onClick={() => setScope('period')}>
              Trong kỳ
            </button>
            <button type='button' aria-pressed={scope === 'all'} onClick={() => setScope('all')}>
              Tất cả
            </button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        {hasAny ? (
          <>
            <div className='analytics-category-list'>
              {visibleItems.map((item, index) => {
                const accentVars = item.isActive ? categoryAccentCssVars(item.color) : undefined;
                return (
                  <div
                    className='analytics-category-row'
                    data-muted={!item.isActive || undefined}
                    data-cat-accent={accentVars ? 'true' : undefined}
                    style={accentVars}
                    key={item.id}
                  >
                    <div className='analytics-category-head'>
                      <span className='analytics-category-name'>
                        <CategoryIcon icon={item.icon} />
                        <span>
                          {item.name}
                          {!item.isActive && <small> (ngừng)</small>}
                        </span>
                      </span>
                      <span className='analytics-category-metric'>
                        <strong>{analyticsNumber(item.count)}</strong>
                        <small>{item.share}%</small>
                      </span>
                    </div>
                    <div className='analytics-category-track'>
                      <span
                        style={{
                          width: `${item.widthPercent}%`,
                          background: accentVars
                            ? 'var(--cat-bar)'
                            : item.count > 0 && index === 0
                              ? 'var(--primary)'
                              : item.isActive
                                ? 'var(--status-submitted)'
                                : 'var(--status-hidden)'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              {breakdown.uncategorized > 0 && (
                <div className='analytics-category-row' data-uncategorized='true'>
                  <div className='analytics-category-head'>
                    <span className='analytics-category-name'>Chưa phân loại</span>
                    <span className='analytics-category-metric'>
                      <strong>{analyticsNumber(breakdown.uncategorized)}</strong>
                      <small>{breakdown.uncategorizedShare}%</small>
                    </span>
                  </div>
                  <div className='analytics-category-track'>
                    <span
                      style={{
                        width: `${breakdown.uncategorizedWidth}%`,
                        background: 'var(--status-pending)'
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
            {hiddenCount > 0 && (
              <button
                type='button'
                className='analytics-category-expand'
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
              >
                {expanded ? 'Thu gọn' : `Xem thêm ${analyticsNumber(hiddenCount)} danh mục`}
              </button>
            )}
            <p className='analytics-footnote'>
              {analyticsNumber(breakdown.activeCount)} danh mục đang hoạt động ·{' '}
              {scope === 'period' ? analyticsPeriodLabel(data.period.days) : 'Tất cả thời gian'}
            </p>
          </>
        ) : (
          <EmptyState className='analytics-empty'>Chưa có dữ liệu</EmptyState>
        )}
      </CardContent>
    </Card>
  );
}
