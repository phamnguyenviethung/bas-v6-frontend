import type { QueryClient } from '@tanstack/react-query';
import type { DashboardUser } from '@/shared/types';
export const sessionKey = ['dashboard-session'] as const;

export async function replaceWorkspaceSession(client: QueryClient, user: DashboardUser | null) {
  await client.cancelQueries();
  // Keep the observed session query alive so login/logout update the boundary.
  client.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionKey[0] });
  client.setQueryData(sessionKey, user);
}
