import { ThemeDecoration } from '../theme/theme-decoration';
import { ThemeMenuDecoration } from '../theme/menu-decoration';
import { Link } from '@tanstack/react-router';
import { IconBrandFacebook, IconHelpCircle, IconHome, IconMenu2, IconPencil, IconStack2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { Brand } from './brand';
import { ThemeSwitcher } from './theme-switcher';
import { useMobileNavigation } from '../hooks/use-mobile-navigation';
import { useFanpageUrl } from '../providers/app-providers';

export function SiteHeader() {
  const navigation = useMobileNavigation();
  const fanpageUrl = useFanpageUrl();
  const links = [
    { to: '/', hash: 'share', label: 'Gửi bài', icon: IconPencil, activeOptions: navigation.shareActiveOptions },
    {
      to: '/mine',
      hash: undefined,
      label: 'Của tôi',
      icon: IconStack2,
      activeOptions: { exact: true, includeSearch: false }
    },
    {
      to: '/',
      hash: 'faq',
      label: 'Hỏi đáp',
      icon: IconHelpCircle,
      activeOptions: { exact: true, includeHash: true, includeSearch: false }
    }
  ] as const;
  return (
    <header className='floating-header'>
      <Popover open={navigation.menuOpen} onOpenChange={navigation.changeMenuOpen} modal={false}>
        <PopoverAnchor asChild>
          <nav className='floating-nav' aria-label='Điều hướng chính'>
            <ThemeDecoration slot='header' />
            <Brand />
            <div className='nav-links'>
              {links.map(({ label, icon: Icon, ...options }) => (
                <Link key={label} {...options} resetScroll={options.hash ? false : undefined}>
                  {label}
                </Link>
              ))}
            </div>
            <div className='nav-actions'>
              {fanpageUrl && (
                <Button asChild variant='outline' size='icon' className='fanpage-link'>
                  <a
                    href={fanpageUrl}
                    target='_blank'
                    rel='noreferrer noopener'
                    aria-label='Fanpage Facebook (mở trong tab mới)'
                    title='Fanpage Facebook'
                  >
                    <IconBrandFacebook aria-hidden='true' stroke={1.7} />
                  </a>
                </Button>
              )}
              <ThemeSwitcher />
              <PopoverTrigger asChild>
                <Button
                  ref={navigation.menuTrigger}
                  variant='outline'
                  size='icon'
                  className='mobile-menu-trigger'
                  aria-label={navigation.menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                >
                  {navigation.menuOpen ? (
                    <IconX aria-hidden='true' stroke={1.7} />
                  ) : (
                    <IconMenu2 aria-hidden='true' stroke={1.7} />
                  )}
                </Button>
              </PopoverTrigger>
            </div>
          </nav>
        </PopoverAnchor>
        <PopoverContent
          align='center'
          side='bottom'
          sideOffset={8}
          collisionPadding={16}
          className='mobile-nav-menu'
          aria-label='Menu điều hướng'
          onCloseAutoFocus={navigation.restoreTriggerFocus}
          onInteractOutside={navigation.markOutsideInteraction}
        >
          <ThemeMenuDecoration />
          <nav aria-label='Điều hướng trên điện thoại'>
            {!navigation.isHome && (
              <Link to='/' activeOptions={{ exact: true }} onClick={navigation.closeMenu}>
                <IconHome aria-hidden='true' stroke={1.7} />
                Trang chủ
              </Link>
            )}
            {links.map(({ label, icon: Icon, ...options }) => (
              <Link
                key={label}
                {...options}
                resetScroll={options.hash ? false : undefined}
                onClick={navigation.closeMenu}
              >
                <Icon aria-hidden='true' stroke={1.7} />
                {label}
              </Link>
            ))}
          </nav>
        </PopoverContent>
      </Popover>
    </header>
  );
}
