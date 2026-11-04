import { Link } from '@tanstack/react-router';
import { BrandLogo } from '@bas/ui/components/brand-logo';

export function Brand() {
  return (
    <Link to='/' className='brand' aria-label='BAS Confessions — về trang chủ'>
      <BrandLogo className='brand-symbol' alt='' />
      <span className='brand-name'>
        <span className='brand-prefix'>bas</span>
        <span className='brand-divider'>/</span>
        <span className='brand-product'>
          confessions<span className='brand-dot'>.</span>
        </span>
      </span>
    </Link>
  );
}
