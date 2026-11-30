import { ThemeDecoration } from '../theme/theme-decoration';
import { Link } from '@tanstack/react-router';
import { BrandLogo } from '@bas/ui/components/brand-logo';

export function Brand() {
  return (
    <Link to='/' className='brand' aria-label='BAS Confession — về trang chủ'>
      <BrandLogo className='brand-symbol' alt='' />
      <span className='brand-name'>
        <span className='brand-prefix'>
          bas
          <ThemeDecoration slot='brand' />
        </span>
        <span className='brand-divider'>/</span>
        <span className='brand-product'>
          confession<span className='brand-dot'>.</span>
        </span>
      </span>
    </Link>
  );
}
