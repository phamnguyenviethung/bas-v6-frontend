import { Link } from '@tanstack/react-router';
import { IconArrowRight, IconLanguage, IconSparkles } from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { DashboardDecoration } from '@/shared/theme/theme-decoration';
import { analyticsNumber } from '../analytics';
import type { WelcomeBannerModel } from '../types';

export function WelcomeBanner({ greeting, line, nickname, pending }: WelcomeBannerModel) {
  return (
    <section className='welcome-banner' aria-labelledby='welcome-title'>
      <DashboardDecoration slot='welcome-banner' />
      <div className='welcome-art' aria-hidden='true'>
        <span lang={greeting.lang} dir={greeting.dir}>
          {greeting.text}
        </span>
        <i className='welcome-orb welcome-orb-a' />
        <i className='welcome-orb welcome-orb-b' />
        <IconSparkles className='welcome-spark welcome-spark-a' />
        <IconSparkles className='welcome-spark welcome-spark-b' />
      </div>
      <div className='welcome-copy'>
        <span className='welcome-language'>
          <IconLanguage aria-hidden='true' />
          {greeting.language}
        </span>
        <h2 id='welcome-title'>
          <span lang={greeting.lang} dir={greeting.dir} className='welcome-greeting'>
            {greeting.text}
          </span>
          , <em>{nickname}</em>!
        </h2>
        <p>{line}</p>
        <div className='welcome-actions'>
          <Button asChild className='welcome-action'>
            <Link to='/moderation'>
              Duyệt bài
              <IconArrowRight data-icon='inline-end' aria-hidden='true' />
            </Link>
          </Button>
          {pending !== undefined && (
            <span className='welcome-pending'>
              <b>{analyticsNumber(pending)}</b> bài đang chờ duyệt
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
