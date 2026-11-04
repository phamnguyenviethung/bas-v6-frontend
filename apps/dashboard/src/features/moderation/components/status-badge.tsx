import { Badge } from '@bas/ui/components/ui/badge';
import { statusLabels, type ConfessionStatus } from '../types';
export function StatusBadge({ status }: { status: ConfessionStatus }) {
  return (
    <Badge variant='outline' className={`status-badge status-${status}`}>
      <span aria-hidden='true' />
      {statusLabels[status]}
    </Badge>
  );
}
