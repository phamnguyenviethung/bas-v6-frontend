import { Link } from '@tanstack/react-router';
import { IconHelpCircle, IconMenu2, IconPencil, IconSparkles, IconStack2, IconX } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { Brand } from './brand';
import { ThemeSwitcher } from './theme-switcher';
import { useMobileNavigation } from '../hooks/use-mobile-navigation';

export function SiteHeader({ active = 'share' }: { active?: 'share' | 'mine' }) {
  const navigation = useMobileNavigation();
  return (
    <header className='floating-header'>
      <Popover open={navigation.menuOpen} onOpenChange={navigation.changeMenuOpen} modal={false}>
        <PopoverAnchor asChild>
          <nav className='floating-nav' aria-label='Điều hướng chính'>
            <div className='nav-decoration' aria-hidden='true'>
              <IconSparkles className='nav-sparkle' stroke={1.4} />
              <span className='nav-dots' />
            </div>
            <Brand />
            <div className='nav-links'>
              <Link
                to='/'
                hash='share'
                resetScroll={false}
                className={active === 'share' ? 'nav-share' : undefined}
                aria-current={active === 'share' ? 'page' : undefined}
              >
                Gửi confession
              </Link>
              <Link
                to='/mine'
                className={active === 'mine' ? 'nav-share' : undefined}
                aria-current={active === 'mine' ? 'page' : undefined}
              >
                Của tôi
              </Link>
              <Link to='/' hash='faq' resetScroll={false}>
                FAQ
              </Link>
            </div>
            <div className='nav-actions'>
              <ThemeSwitcher />
              <PopoverTrigger asChild>
                <Button
                  ref={navigation.menuTrigger}
                  variant='outline'
                  size='icon'
                  className='mobile-menu-trigger'
                  aria-label='Mở menu điều hướng'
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
          <nav aria-label='Điều hướng trên điện thoại'>
            <Link
              to='/'
              hash='share'
              resetScroll={false}
              onClick={navigation.closeMenu}
              aria-current={active === 'share' ? 'page' : undefined}
            >
              <IconPencil aria-hidden='true' stroke={1.7} />
              Gửi confession
            </Link>
            <Link to='/mine' onClick={navigation.closeMenu} aria-current={active === 'mine' ? 'page' : undefined}>
              <IconStack2 aria-hidden='true' stroke={1.7} />
              Của tôi
            </Link>
            <Link to='/' hash='faq' resetScroll={false} onClick={navigation.closeMenu}>
              <IconHelpCircle aria-hidden='true' stroke={1.7} />
              FAQ
            </Link>
          </nav>
        </PopoverContent>
      </Popover>
    </header>
  );
}
