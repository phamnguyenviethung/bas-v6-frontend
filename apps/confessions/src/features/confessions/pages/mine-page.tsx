import { Link } from '@tanstack/react-router';
import { IconArrowLeft, IconLoader2, IconMessageCircle, IconPencil, IconRefresh } from '@tabler/icons-react';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { SiteLayout } from '@/shared/layouts/site-layout';
import { IdentityNotice } from '../components/identity-notice';
import { ConfessionCard } from '../components/confession-card';
import { useMineConfessions } from '../hooks/use-mine-confessions';

export function MinePage() {
  const mine = useMineConfessions();
  return (
    <SiteLayout active='mine' skipTo='mine-content' skipLabel='Đến danh sách của tôi'>
      <main id='mine-content' className='mine-page'>
        <Link to='/' className='mine-back'>
          <IconArrowLeft size={17} aria-hidden='true' />
          Về góc chia sẻ
        </Link>
        <div className='mine-heading'>
          <div>
            <h1>
              Confession của tôi<span>.</span>
            </h1>
            <p>
              Nội dung, ảnh và video bạn đã chia sẻ.
              <br />
              Xem lại bài gửi và trạng thái tại đây.
            </p>
          </div>
          <Button asChild className='h-12 rounded-full px-5'>
            <Link to='/'>
              <IconPencil data-icon='inline-start' aria-hidden='true' />
              Viết lời nhắn mới
            </Link>
          </Button>
        </div>
        <IdentityNotice identity={mine.identity} />
        {mine.loading && (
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
        {mine.errorMessage && (
          <Alert variant='destructive' className='mine-error'>
            <AlertDescription>
              {mine.errorMessage}
              <Button variant='outline' className='mt-3 h-11 rounded-full px-4' onClick={mine.retry}>
                <IconRefresh data-icon='inline-start' aria-hidden='true' />
                Thử tải lại
              </Button>
            </AlertDescription>
          </Alert>
        )}
        {mine.empty && (
          <Card className='mine-empty rounded-3xl'>
            <CardHeader>
              <span className='empty-symbol'>
                <IconMessageCircle size={34} stroke={1.5} aria-hidden='true' />
              </span>
              <CardTitle>Bạn chưa gửi confession nào.</CardTitle>
              <CardDescription>
                Những lời nhắn bạn gửi sẽ xuất hiện ở đây.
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
        {mine.items.length > 0 && (
          <div className='mine-list'>
            {mine.items.map((item) => (
              <ConfessionCard key={item.id} confession={item} />
            ))}
          </div>
        )}
        {mine.hasNextPage && (
          <div className='load-more'>
            <Button
              variant='outline'
              className='h-12 rounded-full px-6'
              disabled={mine.isFetchingNextPage}
              onClick={mine.loadMore}
            >
              {mine.isFetchingNextPage ? (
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
        {mine.showEnd && <p className='mine-end'>Bạn đã xem hết những điều mình từng sẻ chia.</p>}
      </main>
    </SiteLayout>
  );
}
