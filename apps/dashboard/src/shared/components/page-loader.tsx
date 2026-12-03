import { ScaleLoader } from 'react-spinners';
import { DashboardBrand } from './dashboard-brand';

export function PageLoader({ label = 'Đang mở workspace…' }: { label?: string } = {}) {
  return (
    <main className='page-loader' role='status' aria-live='polite'>
      <div className='page-loader-brand'>
        <DashboardBrand />
      </div>
      <div className='page-loader-spinner' aria-hidden='true'>
        <ScaleLoader color='var(--primary)' height={26} width={4} radius={999} margin={3} speedMultiplier={0.95} />
      </div>
      <span className='page-loader-label'>{label}</span>
    </main>
  );
}
