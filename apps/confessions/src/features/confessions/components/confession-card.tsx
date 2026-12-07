import { IconCheck, IconCopy, IconEyeOff, IconHash, IconSend, IconUser, IconX } from '@tabler/icons-react';
import type { Confession } from '../types';
import { useConfessionCard } from '../hooks/use-confession-card';
import { useMineConfessionAction } from '../hooks/use-mine-confession-action';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { MineActionDialog, type MineActionCopy } from './mine-action-dialog';
import { MediaGallery } from './media-gallery';

export function ConfessionCard({ confession }: { confession: Confession }) {
  const card = useConfessionCard(confession);
  const hide = useMineConfessionAction(confession.id, 'hide');
  const cancel = useMineConfessionAction(confession.id, 'cancel');
  return (
    <Card className='mine-card rounded-3xl'>
      <CardHeader>
        <div className='mine-card-meta'>
          <div className='mine-card-identity'>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='ghost'
                  className='mine-id-trigger'
                  aria-label={`Xem ID đầy đủ của confession ${card.shortId}`}
                >
                  <IconHash aria-hidden='true' />
                  <span>{card.shortId}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align='start' className='mine-id-popover'>
                <p className='mine-id-label'>ID confession</p>
                <code>{confession.id}</code>
                <Button variant='outline' onClick={card.copy}>
                  {card.copied ? <IconCheck aria-hidden='true' /> : <IconCopy aria-hidden='true' />}
                  {card.copied ? 'Đã copy' : 'Copy ID đầy đủ'}
                </Button>
              </PopoverContent>
            </Popover>
            <Button
              variant='ghost'
              size='icon'
              className='mine-copy-id'
              onClick={card.copy}
              aria-label={card.copied ? 'Đã copy ID' : `Copy ID đầy đủ của confession ${card.shortId}`}
            >
              {card.copied ? <IconCheck aria-hidden='true' /> : <IconCopy aria-hidden='true' />}
            </Button>
          </div>
          <Badge variant={card.statusVariant} className='mine-status' data-status={confession.status}>
            <span className='mine-status-dot' aria-hidden='true' />
            {card.statusLabel}
          </Badge>
        </div>
        <div className='mine-card-context'>
          <span className='mine-sent-at'>
            <IconSend aria-hidden='true' />
            <time
              dateTime={confession.createdAt}
              title={`Đã gửi lúc ${card.timestamp}`}
              aria-label={`Đã gửi lúc ${card.timestamp}`}
            >
              Gửi {card.timestamp}
            </time>
          </span>
          <span className='mine-applied-by'>
            <IconUser aria-hidden='true' />
            <span className='mine-applied-text'>
              {card.actorLabel}
              <span aria-hidden='true'> · </span>
              {confession.statusAppliedAt ? (
                <time
                  dateTime={confession.statusAppliedAt}
                  title={`Áp dụng trạng thái lúc ${card.appliedTimestamp}`}
                  aria-label={`Áp dụng trạng thái lúc ${card.appliedTimestamp}`}
                >
                  {card.appliedTimestamp}
                </time>
              ) : (
                <span title='Chưa có thông tin thời điểm áp dụng trạng thái'>—</span>
              )}
            </span>
          </span>
        </div>
        <CardTitle className='sr-only'>{card.title}</CardTitle>
        <span className='sr-only' role='status'>
          {card.copied ? 'Đã copy ID đầy đủ.' : ''}
        </span>
        {card.copyError && (
          <p className='mine-copy-error' role='alert'>
            {card.copyError}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <p ref={card.contentRef} className='mine-content' data-expanded={card.expanded}>
          {confession.content}
        </p>
        {card.canExpand && (
          <Button variant='link' type='button' aria-expanded={card.expanded} onClick={card.toggleExpanded}>
            {card.expanded ? 'Thu gọn' : 'Đọc tiếp'}
          </Button>
        )}
        {card.media.length > 0 && <MediaGallery items={card.media} />}
      </CardContent>
      <CardContent className='mine-card-actions'>
        {confession.status === 'pending' && <MineActionDialog copy={cancelCopy(card.shortId)} model={cancel} />}
        <MineActionDialog copy={hideCopy(card.shortId)} model={hide} />
      </CardContent>
    </Card>
  );
}

function cancelCopy(shortId: string): MineActionCopy {
  return {
    icon: IconX,
    triggerLabel: 'Huỷ gửi',
    title: 'Huỷ gửi confession này?',
    description: `Confession #${shortId} sẽ không được duyệt và biến mất khỏi trang của bạn. Không thể hoàn tác.`,
    confirmLabel: 'Huỷ gửi',
    pendingLabel: 'Đang huỷ…',
    dismissLabel: 'Giữ lại',
    tone: 'danger'
  };
}

function hideCopy(shortId: string): MineActionCopy {
  return {
    icon: IconEyeOff,
    triggerLabel: 'Ẩn khỏi trang',
    title: 'Ẩn confession này?',
    description: `Confession #${shortId} sẽ không còn hiển thị trong trang của bạn và không thể hoàn tác. Trạng thái duyệt không thay đổi.`,
    confirmLabel: 'Ẩn confession',
    pendingLabel: 'Đang ẩn…',
    dismissLabel: 'Huỷ',
    tone: 'neutral'
  };
}
