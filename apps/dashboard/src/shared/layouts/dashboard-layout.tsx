import type { ReactNode } from 'react';
import {
  IconChevronRight,
  IconLayoutSidebarLeftCollapse,
  IconMenu2,
  IconShieldCheck,
  IconX
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose
} from '@bas/ui/components/ui/dialog';
import { ThemeToggle } from '../components/theme-toggle';
import { DashboardSidebar, type DashboardSection } from '../components/dashboard-sidebar';
import type { DashboardSession } from '../types';
import { useDashboardNavigation } from '../hooks/use-dashboard-navigation';

type Props = { session: DashboardSession; section: DashboardSection; children: ReactNode };

export function DashboardLayout({ session, section, children }: Props) {
  const navigation = useDashboardNavigation();
  return (
    <div className='dashboard-shell' data-section={section}>
      <aside className='dashboard-sidebar'>
        <DashboardSidebar session={session} section={section} />
      </aside>
      <div className='dashboard-body'>
        <header className='dashboard-topbar'>
          <div className='dashboard-breadcrumb'>
            <Dialog open={navigation.open} onOpenChange={navigation.setOpen}>
              <DialogTrigger asChild>
                <Button
                  ref={navigation.trigger}
                  variant='ghost'
                  size='icon'
                  className='dashboard-menu-button'
                  aria-label='Mở menu quản trị'
                >
                  <IconMenu2 aria-hidden='true' />
                </Button>
              </DialogTrigger>
              <DialogContent
                className='dashboard-sidebar-dialog'
                showCloseButton={false}
                onCloseAutoFocus={navigation.restoreFocus}
              >
                <DialogTitle className='sr-only'>Điều hướng quản trị</DialogTitle>
                <DialogDescription className='sr-only'>Các khu vực trong workspace BAS.</DialogDescription>
                <DialogClose asChild>
                  <Button variant='ghost' size='icon' className='sidebar-dialog-close' aria-label='Đóng menu'>
                    <IconX aria-hidden='true' />
                  </Button>
                </DialogClose>
                <DashboardSidebar session={session} section={section} onNavigate={navigation.close} />
              </DialogContent>
            </Dialog>
            <IconLayoutSidebarLeftCollapse className='desktop-only' aria-hidden='true' />
            {section === 'moderation' ? (
              <h1>Duyệt confession</h1>
            ) : (
              <>
                <span>Workspace</span>
                <IconChevronRight aria-hidden='true' />
                <strong>{section === 'staff' ? 'Nhân sự' : 'Confessions'}</strong>
              </>
            )}
          </div>
          <div className='dashboard-topbar-actions'>
            {section !== 'moderation' && (
              <span className='workspace-badge'>
                <IconShieldCheck aria-hidden='true' />
                Khu vực nội bộ
              </span>
            )}
            <ThemeToggle />
          </div>
        </header>
        <main className='dashboard-main' id='dashboard-content'>
          {children}
        </main>
        <footer className='dashboard-footer'>
          BAS Workspace <span>Nội bộ</span>
        </footer>
      </div>
    </div>
  );
}
