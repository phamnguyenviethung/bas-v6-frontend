import { Link } from '@tanstack/react-router';
import {
  IconHash,
  IconMailOpened,
  IconMailQuestion,
  IconPencil,
  IconRefresh,
  IconStack2
} from '@tabler/icons-react';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { SiteLayout } from '@/shared/layouts/site-layout';
import { ThemeDecoration } from '@/shared/theme/theme-decoration';
import { useNotFoundPage } from '../hooks/use-not-found-page';

export function NotFoundPage() {
  const model = useNotFoundPage();
  const isOpened = model.pokeCount % 2 === 1;

  return (
    <SiteLayout skipTo='not-found-content' skipLabel='Đến nội dung chính'>
      <main id='not-found-content' className='not-found-page'>
        <section className='not-found-hero' aria-labelledby='not-found-heading'>
          <ThemeDecoration slot='notFound' />
          <div className='not-found-lockup'>
            <span className='not-found-digit' aria-hidden='true'>
              4
            </span>
            <button
              type='button'
              className='not-found-emblem'
              data-poke-parity={model.pokeCount === 0 ? 'idle' : model.pokeCount % 2 === 0 ? 'even' : 'odd'}
              onClick={model.pokeEmblem}
              aria-label='Gõ nhẹ chiếc phong bì 404 để đổi lý do thất lạc'
            >
              {isOpened ? (
                <IconMailOpened size={38} stroke={1.6} aria-hidden='true' />
              ) : (
                <IconMailQuestion size={38} stroke={1.6} aria-hidden='true' />
              )}
            </button>
            <span className='not-found-digit' aria-hidden='true'>
              4
            </span>
          </div>
          <p className='not-found-poke-reaction' aria-live='polite'>
            {model.pokeReaction}
          </p>
          <div className='not-found-copy'>
            <h1 id='not-found-heading'>
              Trang bạn tìm đã <span className='hero-accent'>“xoá nháp”</span> mất rồi.
            </h1>
            <p className='not-found-path'>
              Đường dẫn <code>{model.displayPath}</code> hiện không có bài viết nào ở đây.
            </p>
          </div>
        </section>

        <section className='not-found-slip' aria-label='Biên bản thất lạc'>
          <div className='not-found-slip-meta'>
            <span className='not-found-slip-id'>
              <IconHash size={14} aria-hidden='true' />
              <span>{model.excuse.code}</span>
            </span>
            <Badge variant={model.excuse.badgeVariant} className='mine-status'>
              <span className='mine-status-dot' aria-hidden='true' />
              {model.excuse.statusLabel}
            </Badge>
          </div>

          <div key={model.excuse.id} className='not-found-slip-body'>
            <p className='not-found-slip-message'>{model.excuse.message}</p>
          </div>

          <div className='not-found-slip-footer'>
            <span className='not-found-counter-note' aria-live='polite'>
              {model.counterNote}
            </span>
            <Button
              type='button'
              variant='secondary'
              size='sm'
              className='not-found-reroll-btn h-9 rounded-full px-4'
              onClick={model.cycleExcuse}
            >
              <IconRefresh
                className='not-found-reroll-icon'
                data-spin-parity={model.clickCount === 0 ? undefined : model.clickCount % 2 === 0 ? 'even' : 'odd'}
                aria-hidden='true'
              />
              Nghe lý do khác
            </Button>
          </div>
        </section>

        <div className='not-found-actions'>
          <Button asChild className='h-12 rounded-full px-6'>
            <Link to='/'>
              <IconPencil data-icon='inline-start' aria-hidden='true' />
              Về trang chủ viết confession
            </Link>
          </Button>
          <Button asChild variant='outline' className='h-12 rounded-full px-6'>
            <Link to='/mine'>
              <IconStack2 data-icon='inline-start' aria-hidden='true' />
              Xem “Của tôi”
            </Link>
          </Button>
        </div>
      </main>
    </SiteLayout>
  );
}
