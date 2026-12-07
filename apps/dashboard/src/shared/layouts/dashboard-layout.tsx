import type { ReactNode } from 'react';
import { IconChevronRight, IconMenu2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
  DrawerClose
} from '@bas/ui/components/ui/drawer';
import { ThemeToggle } from '../components/theme-toggle';
import { DashboardBrand } from '../components/dashboard-brand';
import { HeaderAccount } from '../components/header-account';
import { DashboardSidebar, type DashboardSection } from '../components/dashboard-sidebar';
import { DashboardDecoration } from '../theme/theme-decoration';
import { DrawerDecoration } from '../theme/drawer-decoration';
import type { DashboardSession } from '../types';
import { useDashboardNavigation } from '../hooks/use-dashboard-navigation';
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
  return (
    <div className='dashboard-shell' data-section={section}>
      <a href='#dashboard-content' className='dashboard-skip-link'>
        Đến nội dung
      </a>
      <aside className='dashboard-sidebar'>
        <DashboardSidebar session={session} section={section} />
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
