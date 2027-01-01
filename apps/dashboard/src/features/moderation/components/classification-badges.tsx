import { IconSparkles } from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { CategoryBadge } from '@/features/categories';
import { classificationLabels } from '../classification.constants';
import type { ModerationConfession } from '../types';
const variants = {
  unclassified: 'secondary',
  pending: 'warning',
  processing: 'info',
  completed: 'success',
  failed: 'destructive',
  skipped: 'secondary',
  manual: 'info'
} as const;
export function ClassificationBadges({
  item,
  showClassification = true
}: {
  item: ModerationConfession;
  showClassification?: boolean;
}) {
  const status = item.classification?.status ?? 'unclassified';
  return (
    <div className='classification-badges' aria-label='Phân loại confession'>
      {(item.categories ?? []).map((category) => (
        <CategoryBadge key={category.id} category={category} inactiveSuffix=' · Ngừng hoạt động' />
      ))}
      {showClassification && (
        <Badge variant={variants[status]}>
          <IconSparkles aria-hidden='true' />
          {classificationLabels[status]}
        </Badge>
      )}
    </div>
  );
}
