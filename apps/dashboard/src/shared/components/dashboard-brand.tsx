import { DashboardDecoration, type DashboardDecorationOverride } from '../theme/theme-decoration';

export function DashboardBrand({ decorationOverride }: { decorationOverride?: DashboardDecorationOverride } = {}) {
  return (
    <span className='workspace-brand' role='img' aria-label='BAS Workspace'>
      <span className='workspace-brand-prefix'>
        bas
        <DashboardDecoration slot='brand' override={decorationOverride} />
      </span>
      <span className='workspace-brand-divider' aria-hidden='true'>
        /
      </span>
      <span className='workspace-brand-product'>
        workspace
        <span className='workspace-brand-dot' aria-hidden='true'>
          .
        </span>
      </span>
    </span>
  );
}
