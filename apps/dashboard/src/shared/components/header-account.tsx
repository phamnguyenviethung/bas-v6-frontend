import { IconLoader2, IconLogout } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Link } from '@tanstack/react-router';
import { ProfileAvatar } from './profile-avatar';
import type { DashboardSession } from '../types';

export function HeaderAccount({ session }: { session: DashboardSession }) {
  const nickname = session.user.profile.nickname || 'Thành viên';
  const logoutLabel = session.signingOut ? 'Đang đăng xuất…' : 'Đăng xuất';
  return (
    <div className='header-account-controls'>
      <Link to='/profile' className='header-account' aria-label={`Hồ sơ của ${nickname}`}>
        <ProfileAvatar src={session.user.image} name={nickname} />
        <span className='header-account-nickname' title={nickname}>
          {nickname}
        </span>
      </Link>
      <Button
        type='button'
        variant='ghost'
        size='icon'
        className='header-logout'
        aria-label={logoutLabel}
        title={logoutLabel}
        disabled={session.signingOut}
        aria-busy={session.signingOut}
        onClick={session.signOut}
      >
        {session.signingOut ? (
          <IconLoader2 className='spin' aria-hidden='true' stroke={1.7} />
        ) : (
          <IconLogout aria-hidden='true' stroke={1.7} />
        )}
      </Button>
    </div>
  );
}
