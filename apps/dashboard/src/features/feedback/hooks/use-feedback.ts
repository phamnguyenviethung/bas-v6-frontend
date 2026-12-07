import { useState } from 'react';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedValue } from '@bas/ui/hooks/use-debounced-value';
import { sessionKey } from '@/features/auth';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { FEEDBACK_PAGE_SIZE, loadFeedbackList, loadFeedbackSummary } from '../services/feedback.service';
import type { AdminFeedbackItem, FeedbackFilters, FeedbackRatingFilter, FeedbackWorkspaceModel } from '../types';

const initialFilters: FeedbackFilters = {
  search: '',
  rating: 'all',
  hasMessage: 'all',
  page: 1
};

export function useFeedback(userId: string): FeedbackWorkspaceModel {
  const client = useQueryClient();
  const prefix = ['feedback', userId] as const;
  const [filters, setFilters] = useState<FeedbackFilters>(initialFilters);
  const [selectedItem, setSelectedItem] = useState<AdminFeedbackItem | null>(null);
  const search = useDebouncedValue(filters.search);

  const list = useQuery({
    queryKey: [...prefix, 'list', { ...filters, search }],
    queryFn: ({ signal }) => loadFeedbackList({ ...filters, search }, signal),
    placeholderData: keepPreviousData
  });

  const summary = useQuery({
    queryKey: [...prefix, 'summary'],
    queryFn: ({ signal }) => loadFeedbackSummary(signal)
  });

  const total = list.data?.total ?? 0;
  const hasActiveFilters = filters.search.trim() !== '' || filters.rating !== 'all' || filters.hasMessage !== 'all';

  return {
    filters,
    hasActiveFilters,
    items: list.data?.items ?? [],
    total,
    pageSize: FEEDBACK_PAGE_SIZE,
    loading: list.isPending,
    refreshing: list.isFetching || summary.isFetching,
    error: list.isError ? dashboardErrorMessage(list.error) : undefined,
    summary: summary.data,
    summaryLoading: summary.isPending,
    summaryError: summary.isError ? dashboardErrorMessage(summary.error) : undefined,
    hasPrevious: filters.page > 1,
    hasNext: !list.isPlaceholderData && filters.page * FEEDBACK_PAGE_SIZE < total,
    selectedItem,
    setFilter: (patch) => setFilters((current) => ({ ...current, ...patch, page: 1 })),
    toggleRatingFilter: (rating) => {
      const value = String(rating) as FeedbackRatingFilter;
      setFilters((current) => ({
        ...current,
        rating: current.rating === value ? 'all' : value,
        page: 1
      }));
    },
    clearFilters: () => setFilters(initialFilters),
    previous: () => setFilters((current) => ({ ...current, page: Math.max(1, current.page - 1) })),
    next: () => {
      if (!list.isPlaceholderData) setFilters((current) => ({ ...current, page: current.page + 1 }));
    },
    refresh: () => {
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
    },
    openDetail: (item) => setSelectedItem(item),
    closeDetail: () => setSelectedItem(null)
  };
}
