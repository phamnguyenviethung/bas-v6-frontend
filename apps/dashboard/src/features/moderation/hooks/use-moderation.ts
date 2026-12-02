import { useWorkspaceAccess } from '@/shared/providers/workspace-access';
import { useEffect, useState } from 'react';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedValue } from '@bas/ui/hooks/use-debounced-value';
import { useMediaViewer } from '@bas/ui/hooks/use-media-viewer';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import {
  changeConfessionStatus,
  loadModerationDetail,
  loadModerationHistory,
  loadModerationSummary,
  moderationMedia,
  parseStatusFilter
} from '../services/moderation.service';
import type { ConfessionStatus, ModerationDetailModel, ReactionActions, StatusFilter } from '../types';
import { moderationKey } from '../queries/keys';
import { moderationListOptions } from '../queries/list';

import { classificationPending } from '../services/classification.service';
import { useClassificationEditor } from './use-classification-editor';
import { useReaction } from './use-reaction';

export function useModeration(
  userId: string,
  { initialStatus = 'all', editable = false }: { initialStatus?: StatusFilter; editable?: boolean } = {}
) {
  const { canManageCfs } = useWorkspaceAccess();
  editable = editable && canManageCfs;
  const client = useQueryClient();
  const prefix = moderationKey(userId);
  const [status, setStatus] = useState<StatusFilter>(initialStatus);
  const [search, setSearch] = useState('');
  const debounced = useDebouncedValue(search);
  const [selectedId, setSelectedId] = useState<string>();
  const [nextStatus, setNextStatus] = useState<ConfessionStatus>('pending');
  const [reason, setReason] = useState('');
  const [notice, setNotice] = useState('');
  const list = useInfiniteQuery(moderationListOptions(userId, status, debounced));
  const listReady = Boolean(list.data) && search === debounced;
  const summary = useQuery({
    queryKey: [...prefix, 'summary'],
    queryFn: ({ signal }) => loadModerationSummary(signal)
  });
  const detail = useQuery({
    queryKey: [...prefix, 'detail', selectedId],
    queryFn: ({ signal }) => loadModerationDetail(selectedId!, signal),
    enabled: Boolean(selectedId),
    refetchInterval: (query) => (classificationPending(query.state.data) ? 5000 : false),
    refetchIntervalInBackground: false
  });
  const classificationEditor = useClassificationEditor(userId, detail.data, editable);
  const reaction = useReaction(userId);
  const history = useQuery({
    queryKey: [...prefix, 'history', selectedId],
    queryFn: ({ signal }) => loadModerationHistory(selectedId!, signal),
    enabled: Boolean(selectedId)
  });
  const media = moderationMedia(detail.data);
  const viewer = useMediaViewer(media);
  useEffect(() => {
    if (detail.data) {
      setNextStatus(detail.data.status);
      setReason('');
    }
  }, [detail.data]);
  const change = useMutation({
    mutationFn: changeConfessionStatus,
    onSuccess: () => {
      setNotice('Đã cập nhật trạng thái.');
      setReason('');
      void client.invalidateQueries({ queryKey: prefix });
    }
  });
  function select(id: string | undefined) {
    setSelectedId(id);
    setNotice('');
    setReason('');
    change.reset();
    viewer.changeOpen(false);
  }
  const detailModel: ModerationDetailModel = {
    open: Boolean(selectedId),
    onClose: () => {
      if (!classificationEditor.saving) select(undefined);
    },
    classificationEditor: editable ? classificationEditor : undefined,
    item: detail.data,
    loading: detail.isPending,
    error: detail.isError ? dashboardErrorMessage(detail.error) : undefined,
    retry: () => {
      void detail.refetch();
    },
    history: history.data ?? [],
    historyLoading: history.isPending,
    historyError: history.isError ? dashboardErrorMessage(history.error) : undefined,
    retryHistory: () => {
      void history.refetch();
    },
    editor: editable
      ? {
          status: nextStatus,
          setStatus: (value) => {
            const parsed = parseStatusFilter(value);
            if (parsed !== 'all') {
              setNextStatus(parsed);
              setNotice('');
              change.reset();
            }
          },
          reason,
          setReason,
          notice,
          saving: change.isPending,
          saveError: change.isError ? dashboardErrorMessage(change.error) : undefined,
          save: () => {
            if (canManageCfs && selectedId && detail.data && !change.isPending && nextStatus !== detail.data.status)
              change.mutate({ id: selectedId, status: nextStatus, reason });
          },
          reset: () => {
            if (detail.data) setNextStatus(detail.data.status);
            setReason('');
            change.reset();
          }
        }
      : undefined,
    media,
    viewer,
    reaction: {
      pending: reaction.pending,
      error: reaction.error,
      react: (code) => {
        if (selectedId && detail.data) reaction.react(selectedId, detail.data.reactions, code);
      }
    }
  };
  return {
    search,
    setSearch,
    status,
    setStatus: (value: string) => setStatus(parseStatusFilter(value)),
    items: list.data?.pages.flatMap((page) => page.items) ?? [],
    loading: list.isPending || search !== debounced,
    refreshing: list.isFetching,
    listReady,
    error: list.isError && !list.data ? dashboardErrorMessage(list.error) : undefined,
    refreshError: list.isRefetchError ? dashboardErrorMessage(list.error) : undefined,
    hasMore: list.hasNextPage,
    loadingMore: list.isFetchingNextPage,
    loadMoreError: list.isFetchNextPageError ? dashboardErrorMessage(list.error) : undefined,
    loadMore: () => {
      if (listReady && list.hasNextPage && !list.isFetching) void list.fetchNextPage({ cancelRefetch: false });
    },
    summary: summary.data,
    summaryError: summary.isError ? dashboardErrorMessage(summary.error) : undefined,
    refresh: () => {
      void client.invalidateQueries({ queryKey: prefix });
    },
    reactions: reaction as ReactionActions,
    openDetail: select,
    detail: detailModel
  };
}
