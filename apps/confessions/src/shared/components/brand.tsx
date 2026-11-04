import { Link } from '@tanstack/react-router';
import { IconMessageCircle } from '@tabler/icons-react';

export function Brand() {
  return (
    <Link to='/' className='brand' aria-label='BAS Confessions — về trang chủ'>
      <span className='brand-symbol'>
        <IconMessageCircle aria-hidden='true' stroke={1.8} />
      </span>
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
