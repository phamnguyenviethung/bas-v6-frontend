import type { ReactNode } from 'react';
import { navigationGroups } from '../hooks/use-access';
import { DashboardBrand } from './dashboard-brand';
import { DashboardDecoration } from '../theme/theme-decoration';
import { Link } from '@tanstack/react-router';
import {
  IconChevronDown,
  IconLayoutGrid,
  IconListCheck,
  IconMessageCircle,
  IconMessageStar,
  IconUsers,
  IconPalette,
  IconUserCircle,
  IconTags,
  IconHelp,
  IconShieldLock
} from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import type { DashboardSession } from '../types';

const sidebarPages = {
  confessions: { to: '/', label: 'Trang chủ', icon: IconLayoutGrid },
  profile: { to: '/profile', label: 'Hồ sơ', icon: IconUserCircle },
  moderation: { to: '/moderation', label: 'Duyệt bài', icon: IconListCheck },
  feedback: { to: '/feedback', label: 'Góp ý', icon: IconMessageStar },
  faqs: { to: '/faqs', label: 'FAQs', icon: IconHelp },
  categories: { to: '/categories', label: 'Danh mục', icon: IconTags },
  staff: { to: '/staff', label: 'Nhân sự', icon: IconUsers },
  roles: { to: '/roles', label: 'Vai trò', icon: IconShieldLock },
  appearance: { to: '/appearance', label: 'Giao diện', icon: IconPalette }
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
  user: DashboardSession['user'];
  section: DashboardSection;
  onNavigate?: () => void;
};

type Props = Omit<NavigationProps, 'user'> & {
  session: DashboardSession;
  /** Decoration for the space left between the links and the version row (mobile drawer). */
  footer?: ReactNode;
};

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

export function DashboardSidebar({ session, section, onNavigate, footer }: Props) {
  const groups = navigationGroups(session.user);

  return (
    <div className='sidebar-content'>
      <DashboardDecoration slot='sidebar-body' />
      <div className='sidebar-header'>
        <DashboardDecoration slot='sidebar-header' />
        <Link to='/' activeOptions={{ exact: true }} className='dashboard-brand' onClick={onNavigate}>
          <DashboardBrand />
        </Link>
      </div>
      <nav className='sidebar-nav' aria-label='Điều hướng quản trị'>
        <SidebarItems user={session.user} items={groups.main} section={section} onNavigate={onNavigate} />
        {groups.content.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Nội dung</p>
            <SidebarItems user={session.user} items={groups.content} section={section} onNavigate={onNavigate} />
          </div>
        )}
        {groups.account.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Tài khoản</p>
            <SidebarItems user={session.user} items={groups.account} section={section} onNavigate={onNavigate} />
          </div>
        )}
        {groups.system.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Hệ thống</p>
            <SidebarItems user={session.user} items={groups.system} section={section} onNavigate={onNavigate} />
          </div>
        )}
      </nav>
      {footer}
      <div className='sidebar-credit'>
        <span title='Phiên bản'>{__APP_VERSION__}</span>
        <DashboardDecoration slot='sidebar-credit' />
      </div>
    </div>
  );
}
