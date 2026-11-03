import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { Confession } from '@bas/api/confessions';
import {
  IconArrowLeft,
  IconLoader2,
  IconMessageCircle,
  IconPencil,
  IconRefresh,
  IconStack2
} from '@tabler/icons-react';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@bas/ui/components/ui/dialog';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { SiteFooter, SiteHeader } from '../components/site-chrome';
import { IdentityNotice } from '../components/identity-notice';
import { useVisitorIdentity } from '../hooks/use-visitor-identity';
import { mineQueryOptions } from '../lib/mine-query';
import { apiErrorMessage } from '../lib/api-error';

export const Route = createFileRoute('/mine')({
  head: () => ({
    meta: [{ title: 'Confession của tôi — BAS Confessions' }, { name: 'robots', content: 'noindex, nofollow' }]
  }),
  component: MinePage
});

const statuses = { published: 'Đã đăng', pending: 'Chờ duyệt', hidden: 'Đã ẩn', rejected: 'Không được duyệt' } as const;

function MinePage() {
  const identity = useVisitorIdentity();
  const query = useInfiniteQuery(mineQueryOptions(identity.data ?? ''));
  const items = query.data?.pages.flatMap((page) => page.items) ?? [];
  const loading = !identity.isError && (!identity.data || query.isPending);
  return (
    <div className='confessions-page'>
      <a className='skip-link' href='#mine-content'>
        Đến danh sách của tôi
      </a>
      <SiteHeader active='mine' />
      <main id='mine-content' className='mine-page'>
        <Link to='/' className='mine-back'>
          <IconArrowLeft size={17} aria-hidden='true' />
          Về góc chia sẻ
        </Link>
        <div className='mine-heading'>
          <div>
            <p className='eyebrow'>
              <IconStack2 size={16} aria-hidden='true' />
              NHỮNG ĐIỀU ĐÃ SẺ CHIA
            </p>
            <h1>
              Confession của tôi<span>.</span>
            </h1>
            <p>
              Những lời nhắn bạn gửi từ trình duyệt này.
              <br />
              Một nơi để nhìn lại câu chuyện của chính mình.
            </p>
          </div>
          <Button asChild className='h-12 rounded-full px-5'>
            <Link to='/'>
              <IconPencil data-icon='inline-start' aria-hidden='true' />
              Viết lời nhắn mới
            </Link>
          </Button>
        </div>
        <p className='mine-browser-note'>
          Danh sách được nhận diện bằng FingerprintJS. Đổi trình duyệt hoặc thiết bị có thể làm thay đổi danh sách.
        </p>
        <IdentityNotice identity={identity} />
        {loading && (
          <div className='mine-loading' role='status' aria-label='Đang tải confession của bạn'>
            {[0, 1, 2].map((item) => (
              <Card key={item} className='rounded-3xl'>
                <CardHeader>
                  <Skeleton className='h-4 w-36' />
                </CardHeader>
                <CardContent className='flex flex-col gap-3'>
                  <Skeleton className='h-4 w-full' />
                  <Skeleton className='h-4 w-4/5' />
                  <Skeleton className='h-4 w-3/5' />
                </CardContent>
              </Card>
            ))}
            <span className='sr-only'>Đang tải confession của bạn…</span>
          </div>
        )}
        {identity.data && query.isError && (
          <Alert variant='destructive' className='mine-error'>
            <AlertDescription>
              {apiErrorMessage(query.error)}
              <Button variant='outline' className='mt-3 h-11 rounded-full px-4' onClick={() => void query.refetch()}>
                <IconRefresh data-icon='inline-start' aria-hidden='true' />
                Thử tải lại
              </Button>
            </AlertDescription>
          </Alert>
        )}
        {!loading && !query.isError && identity.data && items.length === 0 && (
          <Card className='mine-empty rounded-3xl'>
            <CardHeader>
              <span className='empty-symbol'>
                <IconMessageCircle size={34} stroke={1.5} aria-hidden='true' />
              </span>
              <CardTitle>Góc này đang chờ câu chuyện đầu tiên.</CardTitle>
              <CardDescription>
                Bạn chưa có lời nhắn nào gắn với trình duyệt này.
                <br />
                Khi sẵn sàng, cứ bắt đầu bằng đôi dòng nhé.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild className='h-12 rounded-full px-6'>
                <Link to='/'>
                  Gửi confession đầu tiên
                  <IconPencil data-icon='inline-end' aria-hidden='true' />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )}
        {items.length > 0 && (
          <div className='mine-list'>
            {items.map((item) => (
              <ConfessionCard key={item.id} confession={item} />
            ))}
          </div>
        )}
        {query.hasNextPage && (
          <div className='load-more'>
            <Button
              variant='outline'
              className='h-12 rounded-full px-6'
              disabled={query.isFetchingNextPage}
              onClick={() => void query.fetchNextPage()}
            >
              {query.isFetchingNextPage ? (
                <>
                  <IconLoader2 data-icon='inline-start' className='loading-icon' aria-hidden='true' />
                  Đang tải thêm…
                </>
              ) : (
                'Tải thêm lời nhắn'
              )}
            </Button>
          </div>
        )}
        {items.length > 0 && !query.hasNextPage && !query.isFetching && (
          <p className='mine-end'>Bạn đã xem hết những điều mình từng sẻ chia.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function ConfessionCard({ confession }: { confession: Confession }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card className='mine-card rounded-3xl'>
      <CardHeader>
        <div className='mine-card-meta'>
          <Badge variant={confession.status === 'published' ? 'secondary' : 'outline'}>
            {statuses[confession.status]}
          </Badge>
          <time dateTime={confession.createdAt}>
            {new Intl.DateTimeFormat('vi-VN', {
              dateStyle: 'medium',
              timeStyle: 'short',
              timeZone: 'Asia/Ho_Chi_Minh'
            }).format(new Date(confession.createdAt))}
          </time>
        </div>
        <CardTitle className='sr-only'>
          Confession ngày {new Date(confession.createdAt).toLocaleDateString('vi-VN')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className='mine-content' data-expanded={expanded}>
          {confession.content}
        </p>
        {(confession.content.length > 500 || confession.content.split('\n').length > 7) && (
          <Button variant='link' type='button' aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Thu gọn' : 'Đọc tiếp'}
          </Button>
        )}
        {confession.media.length > 0 && (
          <div className='mine-media'>
            {confession.media.map((media, index) =>
              media.type === 'video' ? (
                <video
                  key={media.id}
                  src={media.url}
                  controls
                  playsInline
                  preload='metadata'
                  aria-label={`Video đính kèm ${index + 1}`}
                />
              ) : (
                <Dialog key={media.id}>
                  <DialogTrigger className='mine-image-trigger' aria-label={`Xem ảnh đính kèm ${index + 1}`}>
                    <img src={media.url} alt={`Ảnh đính kèm ${index + 1}`} loading='lazy' />
                  </DialogTrigger>
                  <DialogContent className='media-dialog'>
                    <DialogTitle>Ảnh đính kèm {index + 1}</DialogTitle>
                    <DialogDescription>Ảnh trong confession của bạn.</DialogDescription>
                    <img src={media.url} alt={`Ảnh đính kèm ${index + 1}, kích thước đầy đủ`} />
                  </DialogContent>
                </Dialog>
              )
            )}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <CardDescription>
          Ẩn danh với cộng đồng{confession.media.length > 0 ? ` · ${confession.media.length} tệp đính kèm` : ''}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
