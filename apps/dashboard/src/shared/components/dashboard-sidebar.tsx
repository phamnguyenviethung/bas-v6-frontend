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
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@bas/ui/components/ui/tooltip';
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
  collapsed?: boolean;
};

type Props = Omit<NavigationProps, 'user'> & {
  session: DashboardSession;
  /** Decoration for the space left between the links and the version row (mobile drawer). */
  footer?: ReactNode;
};

function SidebarLink({ page, section, onNavigate, collapsed }: NavigationProps & { page: DashboardSection }) {
  const { to, label, icon: Icon } = sidebarPages[page];
  const link = (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      className='sidebar-item'
      onClick={onNavigate}
      aria-label={collapsed ? label : undefined}
      aria-current={page === section ? 'page' : undefined}
    >
      <Icon aria-hidden='true' />
      {!collapsed && <span>{label}</span>}
    </Link>
  );

  if (!collapsed) return <li>{link}</li>;

  return (
    <li>
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent side='right' sideOffset={10}>
          {label}
        </TooltipContent>
      </Tooltip>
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

        if (navigation.collapsed) {
          return (
            <li className='sidebar-branch' data-current={current} key={item.label}>
              <Popover>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger asChild>
                      <button
                        type='button'
                        className='sidebar-item sidebar-branch-trigger'
                        aria-label={item.label}
                        data-current={current || undefined}
                      >
                        <Icon aria-hidden='true' />
                      </button>
                    </PopoverTrigger>
                  </TooltipTrigger>
                  <TooltipContent side='right' sideOffset={10}>
                    {item.label}
                  </TooltipContent>
                </Tooltip>
                <PopoverContent side='right' align='start' sideOffset={10} className='sidebar-collapsed-popover'>
                  <p className='sidebar-collapsed-popover-title'>{item.label}</p>
                  <ul className='sidebar-items'>
                    {item.children.map((page) => (
                      <SidebarLink key={page} page={page} {...navigation} collapsed={false} />
                    ))}
                  </ul>
                </PopoverContent>
              </Popover>
            </li>
          );
        }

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

export function DashboardSidebar({ session, section, onNavigate, footer, collapsed = false }: Props) {
  const groups = navigationGroups(session.user);

  return (
    <div className='sidebar-content'>
      <DashboardDecoration slot='sidebar-body' />
      <div className='sidebar-header'>
        <DashboardDecoration slot='sidebar-header' />
        <Link
          to='/'
          activeOptions={{ exact: true }}
          className='dashboard-brand'
          onClick={onNavigate}
          aria-label={collapsed ? 'BAS Workspace — Trang chủ' : undefined}
        >
          <DashboardBrand compact={collapsed} />
        </Link>
      </div>
      <nav className='sidebar-nav' aria-label='Điều hướng quản trị'>
        <SidebarItems
          user={session.user}
          items={groups.main}
          section={section}
          onNavigate={onNavigate}
          collapsed={collapsed}
        />
        {groups.content.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Nội dung</p>
            <SidebarItems
              user={session.user}
              items={groups.content}
              section={section}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
          </div>
        )}
        {groups.account.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Tài khoản</p>
            <SidebarItems
              user={session.user}
              items={groups.account}
              section={section}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
          </div>
        )}
        {groups.system.length > 0 && (
          <div className='sidebar-group'>
            <p className='sidebar-label'>Hệ thống</p>
            <SidebarItems
              user={session.user}
              items={groups.system}
              section={section}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
          </div>
        )}
      </nav>
      {footer}
      <div className='sidebar-credit'>
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} aria-label={`Phiên bản ${__APP_VERSION__}`}>
                {__APP_VERSION__}
              </span>
            </TooltipTrigger>
            <TooltipContent side='right' sideOffset={10}>
              Phiên bản {__APP_VERSION__}
            </TooltipContent>
          </Tooltip>
        ) : (
          <span title='Phiên bản'>{__APP_VERSION__}</span>
        )}
        <DashboardDecoration slot='sidebar-credit' />
      </div>
    </div>
  );
}
