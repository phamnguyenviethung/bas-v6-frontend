import { DashboardDecoration, type DashboardDecorationOverride } from '../theme/theme-decoration';

export function DashboardBrand({
  decorationOverride,
  compact
}: {
  decorationOverride?: DashboardDecorationOverride;
  compact?: boolean;
} = {}) {
  return (
    <span className='workspace-brand' data-compact={compact || undefined} role='img' aria-label='BAS Workspace'>
      <span className='workspace-brand-prefix'>
        bas
        <DashboardDecoration slot='brand' override={decorationOverride} />
      </span>
      {compact ? (
        <span className='workspace-brand-dot' aria-hidden='true'>
          .
        </span>
      ) : (
        <>
          <span className='workspace-brand-divider' aria-hidden='true'>
            /
          </span>
          <span className='workspace-brand-product'>
            workspace
            <span className='workspace-brand-dot' aria-hidden='true'>
              .
            </span>
          </span>
        </>
      )}
    </span>
  );
}
