import type { Confession } from '../types';
import { useConfessionCard } from '../hooks/use-confession-card';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { MediaGallery } from './media-gallery';

export function ConfessionCard({ confession }: { confession: Confession }) {
  const card = useConfessionCard(confession);
  return (
    <Card className='mine-card rounded-3xl'>
      <CardHeader>
        <div className='mine-card-meta'>
          <Badge variant={card.statusVariant}>{card.statusLabel}</Badge>
          <time dateTime={confession.createdAt}>{card.timestamp}</time>
        </div>
        <CardTitle className='sr-only'>{card.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className='mine-content' data-expanded={card.expanded}>
          {confession.content}
        </p>
        {card.canExpand && (
          <Button variant='link' type='button' aria-expanded={card.expanded} onClick={card.toggleExpanded}>
            {card.expanded ? 'Thu gọn' : 'Đọc tiếp'}
          </Button>
        )}
        {card.media.length > 0 && <MediaGallery items={card.media} />}
      </CardContent>
      <CardFooter>
        <CardDescription>{card.mediaDescription}</CardDescription>
      </CardFooter>
    </Card>
  );
}
