import { IconPlanet, IconSparkles } from '@tabler/icons-react';
import { Brand } from './brand';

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
