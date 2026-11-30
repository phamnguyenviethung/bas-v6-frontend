import { Link } from '@tanstack/react-router';
import { IconArrowLeft } from '@tabler/icons-react';

export function StaffSubnav({ userId, active }: { userId?: string; active: 'profile' | 'access' }) {
  return (
    <nav className='staff-subnav' aria-label='Quản lý nhân sự'>
      <Link to='/staff' className='staff-back'>
        <IconArrowLeft aria-hidden='true' />
        Danh sách nhân sự
      </Link>
      {userId && (
        <div className='staff-subnav-tabs'>
          <Link
            to='/staff/$userId'
            params={{ userId }}
            aria-current={active === 'profile' ? 'page' : undefined}
            activeOptions={{ exact: true }}
          >
            Hồ sơ
          </Link>
          <Link to='/staff/$userId/access' params={{ userId }} aria-current={active === 'access' ? 'page' : undefined}>
            Phân quyền
          </Link>
        </div>
      )}
    </nav>
  );
}
