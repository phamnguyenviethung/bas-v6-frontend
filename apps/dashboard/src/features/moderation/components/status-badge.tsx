import { Badge } from '@bas/ui/components/ui/badge';
import { statusLabels, type ConfessionStatus } from '../types';
const variants = { pending: 'warning', published: 'success', hidden: 'violet', rejected: 'destructive' } as const;
export function StatusBadge({ status }: { status: ConfessionStatus }) {
  return (
    <Badge variant={variants[status]} className={`status-badge status-${status}`}>
      <span aria-hidden='true' />
      {statusLabels[status]}
    </Badge>
  );
}
