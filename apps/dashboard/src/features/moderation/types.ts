import type { CategoryStyle } from '@/features/categories';
import type { MediaViewerModel } from '@bas/ui/hooks/use-media-viewer';
import type { MediaPreviewItem } from '@bas/utils';
import type { ReactionCode, ReactionSummary } from './reactions';
import type {
  GetApiAdminConfessionsPendingInsights200,
  ConfessionHistory,
  ModerationConfession,
  PostApiAdminConfessionsByIdAiHighlight200
} from '@bas/api/dashboard';
export type {
  ModerationConfession,
  ModerationPage,
  ConfessionHistory,
  GetApiAdminConfessionsSummary200 as ModerationSummary
} from '@bas/api/dashboard';
export type AiHighlightResult = PostApiAdminConfessionsByIdAiHighlight200;
export type AiHighlight = AiHighlightResult['highlights'][number];
export type ContentSegment = { text: string; highlight?: AiHighlight };
export type AiHighlightModel = {
  canRun: boolean;
  result?: AiHighlightResult;
  visible: boolean;
  updatedLabel?: string;
  pending: boolean;
  error?: string;
  run: () => void;
  toggle: () => void;
};
export type WelcomeGreeting = { lang: string; language: string; text: string; dir?: 'rtl' };
export type WelcomeBannerModel = {
  greeting: WelcomeGreeting;
  line: string;
  nickname: string;
  pending?: number;
};
export type PendingInsights = GetApiAdminConfessionsPendingInsights200;
export type PendingInsightsStat = {
  label: string;
  value: string;
  detail?: string;
  tone?: 'pending' | 'published' | 'rejected' | 'muted';
  warn?: boolean;
};
export type PendingInsightsView = {
  stats: PendingInsightsStat[];
  chips: {
    id: string;
    name: string;
    isActive: boolean;
    icon: string | null;
    color: string | null;
    style: CategoryStyle | null;
    count: number;
    share: number;
    muted: boolean;
  }[];
  hiddenCount: number;
};
export type PendingInsightsModel = { loading: boolean; error?: string; view?: PendingInsightsView };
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
  reset: () => void;
  saveError?: string;
  notice: string;
};

export type ClassificationEditorModel = {
  options: {
    id: string;
    name: string;
    isActive: boolean;
    icon?: string | null;
    color?: string | null;
    style?: CategoryStyle | null;
  }[];
  selected: string[];
  toggle: (id: string, checked: boolean) => void;
  loading: boolean;
  loadError?: string;
  reload: () => void;
  saving: boolean;
  changed: boolean;
  error?: string;
  notice: string;
  save: () => void;
  reset: () => void;
  canRetry: boolean;
  confirmRetry: boolean;
  askRetry: () => void;
  cancelRetry: () => void;
  retry: () => void;
};

export type ReactionActions = {
  react: (id: string, summary: ReactionSummary, code: ReactionCode) => void;
  pending: boolean;
  error?: string;
  errorId?: string;
};

export type ReactionModel = {
  react: (code: ReactionCode) => void;
  pending: boolean;
  error?: string;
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
  classificationEditor?: ClassificationEditorModel;
  media: MediaPreviewItem[];
  viewer: MediaViewerModel;
  reaction: ReactionModel;
};

export type ApprovalPresetSort = 'oldest' | 'newest';
export type ApprovalSortMode = ApprovalPresetSort | 'custom';
export type ApprovalCopyState = 'none' | 'stale' | 'current';
export type ApprovalDialogModel = {
  open: boolean;
  count: number;
  startNumber: string;
  setStartNumber: (value: string) => void;
  sortMode: ApprovalSortMode;
  setSortMode: (mode: ApprovalPresetSort) => void;
  /** Move an entry to a new 0-based position; switches sortMode to 'custom'. */
  move: (id: string, toIndex: number) => void;
  entries: { id: string; number: number; timeString: string; content: string }[];
  validationError?: string;
  copied: boolean;
  copyError?: string;
  /** 'none': never copied; 'stale': copied before the order/number changed; 'current': clipboard matches. */
  copyState: ApprovalCopyState;
  copy: () => void;
  close: () => void;
  /** Approves, or first shows the copy reminder when copyState is not 'current'. */
  confirm: () => void;
  copyReminder: boolean;
  dismissCopyReminder: () => void;
  copyAndConfirm: () => void;
  confirmWithoutCopy: () => void;
  approving: boolean;
  error?: string;
};

export type RejectDialogModel = {
  open: boolean;
  shortId: string;
  excerpt: string;
  reason: string;
  setReason: (value: string) => void;
  rejecting: boolean;
  error?: string;
  close: () => void;
  confirm: () => void;
};

export type ModerationItemView = ModerationConfession & {
  actorLabel: string;
  appliedTimestamp: string;
  submittedTimestamp: string;
  mediaPreviews: MediaPreviewItem[];
};
