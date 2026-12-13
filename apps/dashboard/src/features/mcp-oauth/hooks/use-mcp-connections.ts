import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { mcpConnectionsKey, mcpConnectionsQueryOptions } from '../queries/connections';
import { getMcpServerUrl, revokeMcpConnection } from '../services/mcp-oauth.service';
import type { McpConnectionItem } from '../types';

export interface McpConnectionsModel {
  serverUrl: string;
  copiedUrl: boolean;
  copyError: string | null;
  copyServerUrl: () => void;
  connections: McpConnectionItem[];
  loading: boolean;
  refreshing: boolean;
  errorMessage?: string;
  revokeError?: string;
  confirmingConnection: McpConnectionItem | null;
  setConfirmingConnection: (item: McpConnectionItem | null) => void;
  revokingId: string | null;
  refresh: () => void;
  confirmRevoke: () => void;
}

export function useMcpConnections(): McpConnectionsModel {
  const client = useQueryClient();
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [confirmingConnection, setConfirmingConnection] = useState<McpConnectionItem | null>(null);
  const [revokeError, setRevokeError] = useState<string | undefined>();

  const serverUrl = getMcpServerUrl();
  const query = useQuery(mcpConnectionsQueryOptions());

  const revokeMutation = useMutation({
    mutationFn: (id: string) => revokeMcpConnection(id),
    onMutate: () => setRevokeError(undefined),
    onSuccess: async () => {
      setConfirmingConnection(null);
      await client.invalidateQueries({ queryKey: mcpConnectionsKey });
    },
    onError: (err) => setRevokeError(dashboardErrorMessage(err))
  });

  const copyServerUrl = async () => {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(serverUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopyError('Không thể tự động sao chép URL vào clipboard.');
    }
  };

  return {
    serverUrl,
    copiedUrl,
    copyError,
    copyServerUrl: () => {
      void copyServerUrl();
    },
    connections: query.data ?? [],
    loading: query.isPending,
    refreshing: query.isFetching && !query.isPending,
    errorMessage: query.error ? dashboardErrorMessage(query.error) : undefined,
    revokeError,
    confirmingConnection,
    setConfirmingConnection: (item) => {
      if (!revokeMutation.isPending) {
        setRevokeError(undefined);
        setConfirmingConnection(item);
      }
    },
    revokingId: revokeMutation.isPending ? (confirmingConnection?.id ?? null) : null,
    refresh: () => {
      void query.refetch();
    },
    confirmRevoke: () => {
      if (confirmingConnection && !revokeMutation.isPending) {
        revokeMutation.mutate(confirmingConnection.id);
      }
    }
  };
}
