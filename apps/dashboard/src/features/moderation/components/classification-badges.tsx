import { Badge } from '@bas/ui/components/ui/badge';
import { classificationLabels } from '../classification.constants';
import type { ModerationConfession } from '../types';
export function ClassificationBadges({ item }: { item: ModerationConfession }) {
  const status = item.classification?.status ?? 'unclassified';
  return (
    <div className='classification-badges' aria-label='Phân loại confession'>
      {(item.categories ?? []).map((category) => (
        <Badge variant='secondary' key={category.id}>
          {category.name}
          {category.isActive ? '' : ' · Ngừng hoạt động'}
        </Badge>
      ))}
      <Badge variant={status === 'failed' ? 'destructive' : 'outline'}>{classificationLabels[status]}</Badge>
    </div>
  );
}
