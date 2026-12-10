import { cn } from '@bas/ui/lib/utils';
import { getCategoryIcon } from '../category-icons';
import { categoryBadgeCssVars, normalizeCategoryStyle, normalizeHexColor } from '../category-styles';
import type { CategoryVisual } from '../types';

export function CategoryIcon({ icon, className }: { icon?: string | null; className?: string }) {
  const Icon = getCategoryIcon(icon);
  return <Icon className={className} aria-hidden='true' />;
}

export function CategoryBadge({
  category,
  size = 'sm',
  inactiveSuffix = ' · Ngừng hoạt động',
  className
}: {
  category: CategoryVisual;
  size?: 'sm' | 'md';
  inactiveSuffix?: string | false;
  className?: string;
}) {
  const active = category.isActive !== false;
  const resolvedStyle = normalizeCategoryStyle(category.style);
  const customColor = active ? normalizeHexColor(category.color) : null;
  const styleVars = customColor ? categoryBadgeCssVars(customColor, resolvedStyle) : undefined;
  const suffix = !active && inactiveSuffix ? inactiveSuffix : '';

  return (
    <span
      className={cn('category-badge', className)}
      data-category-style={resolvedStyle}
      data-size={size}
      data-custom-color={customColor ? 'true' : undefined}
      data-inactive={!active ? 'true' : undefined}
      style={styleVars}
    >
      {resolvedStyle === 'dot' && <span className='category-badge-dot' aria-hidden='true' />}
      {resolvedStyle === 'tinted' ? (
        <span className='category-badge-icon-tile' aria-hidden='true'>
          <CategoryIcon icon={category.icon} />
        </span>
      ) : (
        <CategoryIcon icon={category.icon} />
      )}
      <span className='category-badge-label'>
        {category.name}
        {suffix}
      </span>
    </span>
  );
}
