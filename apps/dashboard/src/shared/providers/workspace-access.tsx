import { createContext, useContext, type ReactNode } from 'react';
import type { DashboardUser } from '../types';
import { can, Permission } from '../services/access';
const WorkspaceAccess = createContext<DashboardUser | null>(null);
export function WorkspaceAccessProvider({ user, children }: { user: DashboardUser; children: ReactNode }) {
  return <WorkspaceAccess.Provider value={user}>{children}</WorkspaceAccess.Provider>;
}
export function useWorkspaceAccess() {
  const user = useContext(WorkspaceAccess);
  if (!user) throw new Error('Workspace access must be inside AuthBoundary');
  return {
    user,
    canReadCfs: can(user, Permission['confessions:read']),
    canManageCfs: can(user, Permission['confessions:manage'])
  };
}
