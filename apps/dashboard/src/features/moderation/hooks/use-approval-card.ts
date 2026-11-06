import { useMediaViewer } from '@bas/ui/hooks/use-media-viewer';
import { useAiHighlight } from './use-ai-highlight';
import { useApprovalPreview } from './use-approval-preview';
import type { ModerationItemView } from '../types';
export function useApprovalCard(item: ModerationItemView) {
  const ai = useAiHighlight(item.id, item.aiHighlight);
  const preview = useApprovalPreview();
  const viewer = useMediaViewer(item.mediaPreviews);
  return { preview, viewer, ai };
}
