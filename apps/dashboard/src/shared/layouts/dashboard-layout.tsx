import type { ReactNode } from 'react';
import {
  IconChevronRight,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMenu2,
  IconX
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
  DrawerClose
} from '@bas/ui/components/ui/drawer';
import { Tooltip, TooltipContent, TooltipTrigger } from '@bas/ui/components/ui/tooltip';
import { ThemeToggle } from '../components/theme-toggle';
import { DashboardBrand } from '../components/dashboard-brand';
import { HeaderAccount } from '../components/header-account';
import { DashboardSidebar, type DashboardSection } from '../components/dashboard-sidebar';
import { DashboardDecoration } from '../theme/theme-decoration';
import { DrawerDecoration } from '../theme/drawer-decoration';
import type { DashboardSession } from '../types';
import { useDashboardNavigation } from '../hooks/use-dashboard-navigation';
import { useDashboardSidebar } from '../hooks/use-dashboard-sidebar';
type Props = { session: DashboardSession; section: DashboardSection; children: ReactNode };
const titles = {
  confessions: 'Trang chủ',
  moderation: 'Duyệt bài',
  feedback: 'Góp ý',
  staff: 'Nhân sự',
  roles: 'Vai trò',
  categories: 'Danh mục',
  appearance: 'Giao diện',
  faqs: 'FAQs',
  profile: 'Hồ sơ'
};
export function DashboardLayout({ session, section, children }: Props) {
  const navigation = useDashboardNavigation();
  const sidebar = useDashboardSidebar();
  const sidebarActionLabel = sidebar.collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên';
  return (
    <div
      className='dashboard-shell'
      data-section={section}
      data-sidebar-collapsed={sidebar.collapsed}
      data-sidebar-ready={sidebar.ready || undefined}
    >
      <a href='#dashboard-content' className='dashboard-skip-link'>
        Đến nội dung
      </a>
      <aside id='dashboard-desktop-sidebar' className='dashboard-sidebar'>
        <DashboardSidebar session={session} section={section} collapsed={sidebar.collapsed} />
        <button
          type='button'
          className='sidebar-rail'
          onClick={sidebar.toggle}
          aria-expanded={!sidebar.collapsed}
          aria-controls='dashboard-desktop-sidebar'
          aria-label={sidebarActionLabel}
          title={`${sidebarActionLabel} (${sidebar.shortcutLabel})`}
        />
      </aside>
      <div className='dashboard-body'>
        <header className='dashboard-topbar'>
          <DashboardDecoration slot='topbar' />
          <div className='dashboard-topbar-start'>
            <Drawer autoFocus direction='left' open={navigation.open} onOpenChange={navigation.setOpen}>
              <DrawerTrigger asChild>
                <Button
                  ref={navigation.trigger}
                  variant='ghost'
                  size='icon'
                  className='dashboard-menu-button'
                  aria-label='Mở menu quản trị'
                >
                  <IconMenu2 aria-hidden='true' />
                </Button>
              </DrawerTrigger>
              <DrawerContent className='dashboard-navigation-drawer' onCloseAutoFocus={navigation.restoreFocus}>
                <DrawerTitle className='sr-only'>Điều hướng quản trị</DrawerTitle>
                <DrawerDescription className='sr-only'>Các khu vực trong workspace BAS.</DrawerDescription>
                <DrawerClose asChild>
                  <Button variant='ghost' size='icon' className='sidebar-drawer-close' aria-label='Đóng menu'>
                    <IconX aria-hidden='true' />
                  </Button>
                </DrawerClose>
                <DashboardSidebar
                  session={session}
                  section={section}
                  onNavigate={navigation.close}
                  footer={<DrawerDecoration />}
                />
              </DrawerContent>
            </Drawer>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type='button'
                  variant='ghost'
                  size='icon'
                  className='dashboard-sidebar-toggle'
                  aria-expanded={!sidebar.collapsed}
                  aria-controls='dashboard-desktop-sidebar'
                  aria-label={sidebarActionLabel}
                  onClick={sidebar.toggle}
                >
                  {sidebar.collapsed ? (
                    <IconLayoutSidebarLeftExpand aria-hidden='true' />
                  ) : (
                    <IconLayoutSidebarLeftCollapse aria-hidden='true' />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side='bottom' sideOffset={6}>
                <span>{sidebarActionLabel}</span>
                <kbd data-slot='kbd'>{sidebar.shortcutLabel}</kbd>
              </TooltipContent>
            </Tooltip>
            <span className='dashboard-topbar-divider' aria-hidden='true' />
            <div className='dashboard-breadcrumb' aria-label='Vị trí hiện tại'>
              <span>Workspace</span>
              <IconChevronRight aria-hidden='true' />
              <strong>{titles[section]}</strong>
            </div>
            <span className='dashboard-mobile-brand'>
              <DashboardBrand />
            </span>
          </div>
          <div className='dashboard-topbar-actions'>
            <ThemeToggle variant='ghost' />
            <HeaderAccount session={session} />
          </div>
        </header>
        <main className='dashboard-main' id='dashboard-content' tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
