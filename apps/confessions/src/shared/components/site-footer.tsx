import { IconHeartFilled } from '@tabler/icons-react';
import { useWorkspaceUrl } from '../providers/app-providers';
import { ThemeDecoration } from '../theme/theme-decoration';
import { Brand } from './brand';

export function SiteFooter() {
  const workspaceUrl = useWorkspaceUrl();
  const credit = (
    <>
      <span>Developed by BAS Team</span>
      <IconHeartFilled className='site-footer-heart' size={14} aria-hidden='true' />
    </>
  );

  return (
    <footer className='site-footer'>
      <ThemeDecoration slot='footer' />
      <Brand />
      <div className='site-footer-meta'>
        <p>© {new Date().getFullYear()} BAS Confession</p>
        <span className='site-footer-separator' aria-hidden='true'>
          /
        </span>
        {workspaceUrl ? (
          <a
            className='site-footer-credit'
            href={workspaceUrl}
            target='_blank'
            rel='noreferrer noopener'
            aria-label='Developed by BAS Team (mở trong tab mới)'
          >
            {credit}
          </a>
        ) : (
          <span className='site-footer-credit'>{credit}</span>
        )}
      </div>
    </footer>
  );
}
