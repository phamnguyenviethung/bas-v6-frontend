import type { AdminFeedbackItem, AdminFeedbackPage, FeedbackSummary } from '@bas/api/dashboard';

export type { AdminFeedbackItem, AdminFeedbackPage, FeedbackSummary };

export type FeedbackRatingFilter = 'all' | '5' | '4' | '3' | '2' | '1';
export type FeedbackMessageFilter = 'all' | 'true' | 'false';

export interface FeedbackFilters {
  search: string;
  rating: FeedbackRatingFilter;
  hasMessage: FeedbackMessageFilter;
  page: number;
}

export interface FeedbackWorkspaceModel {
  filters: FeedbackFilters;
  hasActiveFilters: boolean;
  items: AdminFeedbackItem[];
  total: number;
  pageSize: number;
  loading: boolean;
  refreshing: boolean;
  error?: string;
  summary?: FeedbackSummary;
  summaryLoading: boolean;
  summaryError?: string;
  hasPrevious: boolean;
  hasNext: boolean;
  selectedItem: AdminFeedbackItem | null;
  setFilter: (patch: Partial<Omit<FeedbackFilters, 'page'>>) => void;
  toggleRatingFilter: (rating: number) => void;
  clearFilters: () => void;
  previous: () => void;
  next: () => void;
  refresh: () => void;
  openDetail: (item: AdminFeedbackItem) => void;
  closeDetail: () => void;
}
