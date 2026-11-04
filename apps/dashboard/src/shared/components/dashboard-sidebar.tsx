import { ProfileAvatar } from './profile-avatar';
import { BrandLogo } from '@bas/ui/components/brand-logo';
import { Link } from '@tanstack/react-router';
import {
  IconArrowUpRight,
  IconChevronDown,
  IconLayoutGrid,
  IconListCheck,
  IconLogout,
  IconMessageCircle,
  IconUsers
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import { publicConfessionsUrl } from '../config/public-env';
import type { DashboardSession } from '../types';

const sidebarPages = {
  confessions: { to: '/', label: 'Bảng điều khiển', icon: IconLayoutGrid },
  moderation: { to: '/moderation', label: 'Duyệt bài', icon: IconListCheck },
  staff: { to: '/staff', label: 'Nhân sự', icon: IconUsers }
} as const;

export type DashboardSection = keyof typeof sidebarPages;

type SidebarEntry =
  | DashboardSection
  | {
      label: string;
      icon: typeof IconMessageCircle;
      children: readonly DashboardSection[];
    };

type NavigationProps = {
  section: DashboardSection;
  onNavigate?: () => void;
};

type Props = NavigationProps & { session: DashboardSession };

function SidebarLink({ page, section, onNavigate }: NavigationProps & { page: DashboardSection }) {
  const { to, label, icon: Icon } = sidebarPages[page];
  return (
    <li>
      <Link
        to={to}
        activeOptions={{ exact: true }}
        className='sidebar-item'
        onClick={onNavigate}
        aria-current={page === section ? 'page' : undefined}
      >
        <Icon aria-hidden='true' />
        <span>{label}</span>
      </Link>
    </li>
  );
}

function SidebarItems({ items, ...navigation }: NavigationProps & { items: readonly SidebarEntry[] }) {
  return (
    <ul className='sidebar-items'>
      {items.map((item) => {
        if (typeof item === 'string') return <SidebarLink key={item} page={item} {...navigation} />;
        const current = item.children.includes(navigation.section);
        const Icon = item.icon;

        return (
          <Collapsible asChild defaultOpen={current} key={item.label}>
            <li className='sidebar-branch' data-current={current}>
              <CollapsibleTrigger type='button' className='sidebar-item sidebar-branch-trigger'>
                <Icon aria-hidden='true' />
                <span>{item.label}</span>
                <IconChevronDown className='sidebar-chevron' aria-hidden='true' />
              </CollapsibleTrigger>
              <CollapsibleContent asChild>
                <ul className='sidebar-subitems'>
                  {item.children.map((page) => (
                    <SidebarLink key={page} page={page} {...navigation} />
                  ))}
                </ul>
              </CollapsibleContent>
            </li>
          </Collapsible>
        );
      })}
    </ul>
  );
}

export function DashboardSidebar({ session, section, onNavigate }: Props) {
  const isAdmin = session.user.roles.some((role) => role.code === 'admin');

  return (
    <div className='sidebar-content'>
      <div className='sidebar-header'>
        <Link to='/' activeOptions={{ exact: true }} className='dashboard-brand' onClick={onNavigate}>
          <BrandLogo className='sidebar-brand-icon' alt='' />
          <span className='sidebar-brand-text'>
            <strong>BAS</strong>
            <span className='sidebar-brand-label'>Bảng quản trị</span>
          </span>
        </Link>
      </div>
      <nav className='sidebar-nav' aria-label='Điều hướng quản trị'>
        <SidebarItems items={['confessions']} section={section} onNavigate={onNavigate} />
        <div className='sidebar-group'>
          <p className='sidebar-label'>Nội dung</p>
          <SidebarItems items={['moderation']} section={section} onNavigate={onNavigate} />
        </div>
        {isAdmin && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Hệ thống</p>
            <SidebarItems items={['staff']} section={section} onNavigate={onNavigate} />
          </div>
        )}
      </nav>
      <div className='sidebar-bottom'>
        <a href={publicConfessionsUrl} target='_blank' rel='noreferrer' className='sidebar-item'>
          <IconArrowUpRight aria-hidden='true' />
          <span>Mở trang chia sẻ</span>
        </a>
        <div className='sidebar-user'>
          <ProfileAvatar src={session.user.image} name={session.user.name} />
          <div>
            <strong>{session.user.name}</strong>
            <span>{isAdmin ? 'Quản trị viên' : 'Nhân viên'}</span>
          </div>
          <Button
            variant='ghost'
            size='icon'
            disabled={session.signingOut}
            onClick={session.signOut}
            aria-label='Đăng xuất'
            title='Đăng xuất'
          >
            <IconLogout aria-hidden='true' />
          </Button>
        </div>
      </div>
    </div>
  );
}
