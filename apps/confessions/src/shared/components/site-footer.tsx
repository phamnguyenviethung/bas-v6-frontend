import { ThemeDecoration } from '../theme/theme-decoration';
import { EffectsToggle } from '../theme/effects-toggle';
import { Brand } from './brand';

export function SiteFooter() {
  return (
    <footer className='site-footer'>
      <ThemeDecoration slot='footer' />
      <Brand />
      <EffectsToggle />
      <p>© {new Date().getFullYear()} BAS Confession</p>
    </footer>
  );
}
