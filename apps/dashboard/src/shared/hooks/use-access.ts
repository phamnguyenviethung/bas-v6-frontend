import { useWorkspaceAccess } from '../providers/workspace-access';
import { allows, landingPage, pageAccess, type AccessSection } from '../services/access';

export {
  accessFingerprint,
  allows,
  can,
  landingPage,
  navigationGroups,
  pageAccess,
  Permission
} from '../services/access';
export type { AccessRequirement, AccessSection, PermissionCode } from '../services/access';

export function useAccessPolicy() {
  const { user } = useWorkspaceAccess();
  return {
    canOpen: (section: AccessSection) => allows(user, pageAccess[section]),
    landing: landingPage(user)
  };
}
