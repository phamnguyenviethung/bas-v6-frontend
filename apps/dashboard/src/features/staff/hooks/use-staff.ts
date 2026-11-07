import { useState } from 'react';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedValue } from '@bas/ui/hooks/use-debounced-value';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { sessionKey } from '@/features/auth';
import { loadRoles, loadStaff } from '../services/staff.service';
import type { StaffFilters } from '../types';

const initialFilters: StaffFilters = {
  search: '',
  field: 'name',
  roleId: 'all',
  generation: '',
  isActive: 'all',
  workingStatus: 'all',
  page: 1
};

export function useStaff(userId: string) {
  const client = useQueryClient();
  const prefix = ['staff', userId];
  const [filters, setFilters] = useState(initialFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const search = useDebouncedValue(filters.search);
  const list = useQuery({
    queryKey: [...prefix, 'list', { ...filters, search }],
    queryFn: ({ signal }) => loadStaff({ ...filters, search }, signal),
    placeholderData: keepPreviousData
  });
  const roles = useQuery({ queryKey: ['roles', userId], queryFn: ({ signal }) => loadRoles(signal) });
  const activeFilters = [
    filters.roleId !== 'all',
    filters.generation !== '',
    filters.isActive !== 'all',
    filters.workingStatus !== 'all'
  ].filter(Boolean).length;
  return {
    filters,
    filtersOpen,
    activeFilters,
    toggleFilters: () => setFiltersOpen((open) => !open),
    setFilter: (patch: Partial<StaffFilters>) => setFilters((value) => ({ ...value, ...patch, page: 1 })),
    items: list.data?.users ?? [],
    total: list.data?.total ?? 0,
    loading: list.isPending,
    refreshing: list.isFetching,
    error: list.isError ? dashboardErrorMessage(list.error) : undefined,
    refresh: () => {
      void client.invalidateQueries({ queryKey: prefix });
      void client.invalidateQueries({ queryKey: sessionKey });
      void client.invalidateQueries({ queryKey: ['roles', userId] });
    },
    previous: () => setFilters((v) => ({ ...v, page: Math.max(1, v.page - 1) })),
    next: () => {
      if (!list.isPlaceholderData) setFilters((v) => ({ ...v, page: v.page + 1 }));
    },
    hasPrevious: filters.page > 1,
    hasNext: !list.isPlaceholderData && filters.page * 20 < (list.data?.total ?? 0),
    roles: roles.data?.roles ?? [],
    rolesError: roles.isError ? dashboardErrorMessage(roles.error) : undefined,
    retryRoles: () => {
      void roles.refetch();
    }
  };
}
