import type { ReactNode } from 'react';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';

type Props = {
  children: ReactNode;
  active?: 'share' | 'mine';
  skipTo: string;
  skipLabel: string;
};

export function SiteLayout({ children, active = 'share', skipTo, skipLabel }: Props) {
  return (
    <div id='top' className='confessions-page'>
      <a className='skip-link' href={`#${skipTo}`}>
        {skipLabel}
      </a>
      <SiteHeader active={active} />
      {children}
      <SiteFooter />
    </div>
  );
}
