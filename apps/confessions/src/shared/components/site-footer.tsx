import { IconHeartFilled } from '@tabler/icons-react';
import { useWorkspaceUrl } from '../providers/app-providers';
import { ThemeDecoration } from '../theme/theme-decoration';
import { Brand } from './brand';

export function SiteFooter() {
  const workspaceUrl = useWorkspaceUrl();
  const heart = <IconHeartFilled className='site-footer-heart' size={14} aria-hidden='true' />;

  return (
    <footer className='site-footer'>
      <ThemeDecoration slot='footer' />
      <Brand />
      <p className='site-footer-credit'>
        <span>Developed by BAS Team</span>
        {workspaceUrl ? (
          <a
            className='site-footer-heart-link'
            href={workspaceUrl}
            target='_blank'
            rel='noreferrer noopener'
            aria-label='BAS Team (mở trong tab mới)'
          >
            {heart}
          </a>
        ) : (
          heart
        )}
      </p>
      <span className='site-footer-version' title='Phiên bản'>
        {__APP_VERSION__}
      </span>
    </footer>
  );
}
