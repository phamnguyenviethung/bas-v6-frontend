import type { MediaViewerModel } from '@bas/ui/hooks/use-media-viewer';
import type { MediaPreviewItem } from '@bas/utils';
import type { ConfessionHistory, ModerationConfession } from '@bas/api/dashboard';
export type {
  ModerationConfession,
  ModerationPage,
  ConfessionHistory,
  GetApiAdminConfessionsSummary200 as ModerationSummary
} from '@bas/api/dashboard';
export type ConfessionStatus = 'pending' | 'published' | 'hidden' | 'rejected';
export type StatusFilter = ConfessionStatus | 'all';
export const BULK_APPROVAL_LIMIT = 20;
export const statusLabels: Record<ConfessionStatus, string> = {
  pending: 'Chờ duyệt',
  published: 'Đã đăng',
  hidden: 'Đã ẩn',
  rejected: 'Từ chối'
};
export const statusOptions = [
  { value: 'all', label: 'Tất cả trạng thái' },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label }))
];

export type ModerationEditorModel = {
  status: ConfessionStatus;
  setStatus: (value: string) => void;
  reason: string;
  setReason: (value: string) => void;
  saving: boolean;
  save: () => void;
  saveError?: string;
  notice: string;
};

export type ModerationDetailModel = {
  open: boolean;
  onClose: () => void;
  item?: ModerationConfession & { actorLabel: string; appliedTimestamp: string };
  loading: boolean;
  error?: string;
  retry: () => void;
  history: (ConfessionHistory & { actorLabel: string })[];
  historyLoading: boolean;
  historyError?: string;
  retryHistory: () => void;
  editor?: ModerationEditorModel;
  media: MediaPreviewItem[];
  viewer: MediaViewerModel;
};

export type ApprovalDialogModel = {
  open: boolean;
  count: number;
  startNumber: string;
  setStartNumber: (value: string) => void;
  entries: { id: string; number: number; timeString: string; content: string }[];
  validationError?: string;
  copied: boolean;
  copyError?: string;
  copy: () => void;
  close: () => void;
  confirm: () => void;
  approving: boolean;
  error?: string;
};

export type ModerationItemView = ModerationConfession & { actorLabel: string; appliedTimestamp: string };
