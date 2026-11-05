import { useMediaViewer } from '@bas/ui/hooks/use-media-viewer';
import { useApprovalPreview } from './use-approval-preview';
import type { ModerationItemView } from '../types';
export function useApprovalCard(item: ModerationItemView) {
  const preview = useApprovalPreview();
  const viewer = useMediaViewer(item.mediaPreviews);
  return { preview, viewer };
}
