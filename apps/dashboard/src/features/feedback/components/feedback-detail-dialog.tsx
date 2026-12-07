import { formatDateTime } from '@bas/utils';
import { Badge } from '@bas/ui/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@bas/ui/components/ui/dialog';
import type { AdminFeedbackItem } from '../types';
import { FeedbackStars } from './feedback-stars';

export function FeedbackDetailDialog({ item, onClose }: { item: AdminFeedbackItem | null; onClose: () => void }) {
  return (
    <Dialog
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className='feedback-detail-dialog sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>Chi tiết góp ý</DialogTitle>
          <DialogDescription>
            {item ? `Gửi lúc ${formatDateTime(item.createdAt)}` : 'Nội dung phản hồi từ người dùng.'}
          </DialogDescription>
        </DialogHeader>
        {item && (
          <div className='feedback-detail-body'>
            <div className='feedback-detail-rating'>
              <FeedbackStars rating={item.rating} size={18} />
              <Badge variant='outline' className='font-mono'>
                {item.rating}/5 sao
              </Badge>
            </div>
            {item.message ? (
              <p className='feedback-detail-message'>{item.message}</p>
            ) : (
              <p className='feedback-message-empty'>Người dùng chỉ đánh giá sao, không để lại lời nhắn.</p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
