import { StaffRolePermissionsItem } from '@bas/api/dashboard';
import type { DashboardUser } from '../types';
export const Permission = StaffRolePermissionsItem;
export type PermissionCode = StaffRolePermissionsItem;
export type AccessRequirement = {
  permissions?: readonly PermissionCode[];
  roles?: readonly string[];
  superAdminOnly?: boolean;
};
export const pageAccess = {
  confessions: { permissions: [Permission['confessions:read']] },
  moderation: { permissions: [Permission['confessions:read']] },
  feedback: { permissions: [Permission['feedback:read']] },
  faqs: { permissions: [Permission['content:manage']] },
  staff: { superAdminOnly: true },
  roles: { superAdminOnly: true },
  categories: { superAdminOnly: true },
  appearance: { superAdminOnly: true },
  profile: {}
} satisfies Record<string, AccessRequirement>;
export type AccessSection = keyof typeof pageAccess;
export function can(user: DashboardUser, permission: PermissionCode): boolean {
  return (
    user.isSuperAdmin ||
    user.permissions.includes(permission) ||
    (permission === Permission['confessions:read'] && user.permissions.includes(Permission['confessions:manage']))
  );
}
export function hasRole(user: DashboardUser, roles: readonly string[]): boolean {
  return user.isSuperAdmin || user.roles.some((role) => roles.includes(role.code));
}
export function allows(user: DashboardUser, requirement: AccessRequirement): boolean {
  if (user.isSuperAdmin) return true;
  return (
    !requirement.superAdminOnly &&
    (!requirement.roles?.length || hasRole(user, requirement.roles)) &&
    (!requirement.permissions?.length || requirement.permissions.every((permission) => can(user, permission)))
  );
}
const navigationLayout = {
  main: ['confessions', 'profile'],
  content: ['moderation', 'feedback', 'faqs', 'categories'],
  account: ['staff', 'roles'],
  system: ['appearance']
} as const satisfies Record<string, readonly AccessSection[]>;
export function navigationGroups(user: DashboardUser) {
  const visible = (sections: readonly AccessSection[]) =>
    sections.filter((section) => allows(user, pageAccess[section]));
  return {
    main: visible(navigationLayout.main),
    content: visible(navigationLayout.content),
    account: visible(navigationLayout.account),
    system: visible(navigationLayout.system)
  };
}
export function landingPage(user: DashboardUser) {
  return can(user, Permission['confessions:read'])
    ? '/'
    : can(user, Permission['feedback:read'])
      ? '/feedback'
      : can(user, Permission['content:manage'])
        ? '/faqs'
        : '/profile';
}
export function accessFingerprint(user: DashboardUser | null | undefined): string {
  return user
    ? JSON.stringify([
        user.id,
        user.isSuperAdmin,
        user.profile.onboardingCompleted,
        user.profile.isActive,
        [...user.permissions].sort(),
        user.roles.map((role) => [role.id, role.code, [...role.permissions].sort()]).sort()
      ])
    : '';
}
