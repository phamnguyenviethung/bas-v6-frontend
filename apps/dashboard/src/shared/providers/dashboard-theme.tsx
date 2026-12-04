import type { ReactNode } from 'react';
import { Toaster } from '@bas/ui/components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import { DashboardAppearanceProvider } from '../theme/theme-provider';

export function DashboardTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute='class' defaultTheme='system' storageKey='bas-dashboard-theme' disableTransitionOnChange>
      <DashboardAppearanceProvider>
        {children}
        <Toaster
          position='bottom-right'
          closeButton
          visibleToasts={2}
          duration={4000}
          offset={20}
          mobileOffset={16}
          containerAriaLabel='Thông báo'
          toastOptions={{ closeButtonAriaLabel: 'Đóng thông báo', classNames: { toast: 'cn-toast' } }}
        />
      </DashboardAppearanceProvider>
    </ThemeProvider>
  );
}
