import { queryOptions } from '@tanstack/react-query';
import { fetchMcpConnections } from '../services/mcp-oauth.service';

export const mcpConnectionsKey = ['mcp-oauth', 'connections'] as const;

export const mcpConnectionsQueryOptions = () =>
  queryOptions({
    queryKey: mcpConnectionsKey,
    queryFn: ({ signal }) => fetchMcpConnections(signal),
    staleTime: 30_000
  });
