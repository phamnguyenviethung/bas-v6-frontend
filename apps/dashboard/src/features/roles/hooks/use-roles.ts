import { useQuery } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { loadPermissions, loadRoles } from '../services/roles.service';

export function useRoles(userId: string) {
  const roles = useQuery({ queryKey: ['roles', userId], queryFn: ({ signal }) => loadRoles(signal) });
  const permissions = useQuery({
    queryKey: ['permissions', userId],
    queryFn: ({ signal }) => loadPermissions(signal)
  });
  const labels = Object.fromEntries((permissions.data?.permissions ?? []).map((p) => [p.code, p.name]));
  return {
    roles: roles.data?.roles ?? [],
    labels,
    loading: roles.isPending,
    error: roles.isError ? dashboardErrorMessage(roles.error) : undefined,
    retry: () => {
      void roles.refetch();
      void permissions.refetch();
    }
  };
}
