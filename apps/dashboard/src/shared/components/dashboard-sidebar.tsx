import { allows, can, pageAccess, Permission } from '../hooks/use-access';
import { DashboardBrand } from './dashboard-brand';
import { Link } from '@tanstack/react-router';
import {
  IconChevronDown,
  IconLayoutGrid,
  IconListCheck,
  IconMessageCircle,
  IconUsers,
  IconPalette,
  IconUserCircle,
  IconTags,
  IconHelp
} from '@tabler/icons-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@bas/ui/components/ui/collapsible';
import type { DashboardSession } from '../types';

const sidebarPages = {
  confessions: { to: '/', label: 'Trang chủ', icon: IconLayoutGrid },
  moderation: { to: '/moderation', label: 'Duyệt bài', icon: IconListCheck },
  faqs: { to: '/faqs', label: 'FAQs', icon: IconHelp },
  categories: { to: '/categories', label: 'Danh mục CFS', icon: IconTags },
  appearance: { to: '/appearance', label: 'Giao diện', icon: IconPalette },
  profile: { to: '/profile', label: 'Hồ sơ của tôi', icon: IconUserCircle },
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
  user: DashboardSession['user'];
  section: DashboardSection;
  onNavigate?: () => void;
};

type Props = Omit<NavigationProps, 'user'> & { session: DashboardSession };

function SidebarLink({ page, section, onNavigate, user }: NavigationProps & { page: DashboardSection }) {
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
        <span>{page === 'moderation' && !can(user, Permission['confessions:manage']) ? 'Danh sách CFS' : label}</span>
      </Link>
    </li>
  );
}

function SidebarItems({ items, ...navigation }: NavigationProps & { items: readonly SidebarEntry[] }) {
  return (
    <ul className='sidebar-items'>
      {items
        .filter((item) => typeof item !== 'string' || allows(navigation.user, pageAccess[item]))
        .map((item) => {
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
  const contentPages = (['moderation', 'faqs'] as const).filter((page) => allows(session.user, pageAccess[page]));

  return (
    <div className='sidebar-content'>
      <div className='sidebar-header'>
        <Link to='/' activeOptions={{ exact: true }} className='dashboard-brand' onClick={onNavigate}>
          <DashboardBrand />
        </Link>
      </div>
      <nav className='sidebar-nav' aria-label='Điều hướng quản trị'>
        <SidebarItems
          user={session.user}
          items={['confessions', 'profile']}
          section={section}
          onNavigate={onNavigate}
        />
        {contentPages.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Nội dung</p>
            <SidebarItems user={session.user} items={contentPages} section={section} onNavigate={onNavigate} />
          </div>
        )}
        {session.user.isSuperAdmin && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Hệ thống</p>
            <SidebarItems
              user={session.user}
              items={['categories', 'staff', 'appearance']}
              section={section}
              onNavigate={onNavigate}
            />
          </div>
        )}
      </nav>
      <div className='sidebar-credit'>
        <span>Developed by BAS</span>
      </div>
    </div>
  );
}
