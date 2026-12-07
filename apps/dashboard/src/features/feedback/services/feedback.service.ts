import { getApiAdminFeedback, getApiAdminFeedbackSummary, type GetApiAdminFeedbackParams } from '@bas/api/dashboard';
import type { FeedbackFilters } from '../types';

export const FEEDBACK_PAGE_SIZE = 20;

export function feedbackListParams(filters: FeedbackFilters): GetApiAdminFeedbackParams {
  const trimmedSearch = filters.search.trim();
  const rating = filters.rating === 'all' ? undefined : Number(filters.rating);
  const hasMessage = filters.hasMessage === 'all' ? undefined : filters.hasMessage === 'true';

  return {
    limit: FEEDBACK_PAGE_SIZE,
    offset: (filters.page - 1) * FEEDBACK_PAGE_SIZE,
    ...(rating !== undefined && !Number.isNaN(rating) ? { rating } : {}),
    ...(hasMessage !== undefined ? { hasMessage } : {}),
    ...(trimmedSearch ? { search: trimmedSearch } : {})
  };
}

export const loadFeedbackList = (filters: FeedbackFilters, signal: AbortSignal) =>
  getApiAdminFeedback(feedbackListParams(filters), signal);

export const loadFeedbackSummary = (signal: AbortSignal) => getApiAdminFeedbackSummary(signal);

export function formatAverageRating(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return value.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function ratingSharePercent(count: number, total: number): number {
  if (total <= 0 || count <= 0) return 0;
  return Math.round((count / total) * 100);
}
