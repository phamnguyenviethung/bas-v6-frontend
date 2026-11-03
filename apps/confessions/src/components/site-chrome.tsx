import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  IconHelpCircle,
  IconMenu2,
  IconMessageCircle,
  IconPencil,
  IconPlanet,
  IconSparkles,
  IconStack2
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@bas/ui/components/ui/dropdown-menu';
import { ThemeSwitcher } from './theme-switcher';

export function Brand() {
  return (
    <Link to='/' className='brand' aria-label='BAS Confessions — về trang chủ'>
      <span className='brand-symbol'>
        <IconMessageCircle aria-hidden='true' stroke={1.8} />
      </span>
      <span className='brand-name'>
        <span className='brand-prefix'>bas</span>
        <span className='brand-divider'>/</span>
        <span className='brand-product'>
          confessions<span className='brand-dot'>.</span>
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader({ active = 'share' }: { active?: 'share' | 'mine' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 851px)');
    const close = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);
  return (
    <header className='floating-header'>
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
          <Link to='/' hash='faq'>
            FAQ
          </Link>
        </div>
        <div className='nav-actions'>
          <ThemeSwitcher />
          <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant='outline' size='icon' className='mobile-menu-trigger' aria-label='Mở menu điều hướng'>
                <IconMenu2 aria-hidden='true' stroke={1.7} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' sideOffset={12} className='mobile-nav-menu' aria-label='Điều hướng'>
              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link to='/' hash='share' aria-current={active === 'share' ? 'page' : undefined}>
                    <IconPencil aria-hidden='true' />
                    Gửi confession
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to='/mine' aria-current={active === 'mine' ? 'page' : undefined}>
                    <IconStack2 aria-hidden='true' />
                    Của tôi
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to='/' hash='faq'>
                    <IconHelpCircle aria-hidden='true' />
                    FAQ
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className='site-footer'>
      <div className='footer-decoration' aria-hidden='true'>
        <IconPlanet className='footer-planet' stroke={1.5} />
        <IconSparkles className='footer-sparkle' stroke={1.5} />
      </div>
      <Brand />
      <p>© {new Date().getFullYear()} BAS Confessions</p>
    </footer>
  );
}
