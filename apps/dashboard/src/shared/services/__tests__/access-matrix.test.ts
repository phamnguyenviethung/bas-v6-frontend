import { describe, expect, test } from 'bun:test';
import {
  accessFingerprint,
  allows,
  landingPage,
  navigationGroups,
  pageAccess,
  type AccessSection
} from '@/shared/services/access';
import type { DashboardUser } from '@/shared/types';

const person = (patch: Partial<DashboardUser>) =>
  ({
    id: 'u',
    isSuperAdmin: false,
    roles: [],
    permissions: [],
    profile: { isActive: true, onboardingCompleted: true },
    ...patch
  }) as unknown as DashboardUser;

const personas = {
  'no permission': person({}),
  'custom role without permissions': person({ roles: [{ id: 'r', code: 'helper', permissions: [] }] as never }),
  'admin role without flag': person({ roles: [{ id: 'a', code: 'admin', permissions: [] }] as never }),
  'cfs read': person({ permissions: ['confessions:read'] }),
  'cfs manage': person({ permissions: ['confessions:manage'] }),
  'content manage': person({ permissions: ['content:manage'] }),
  'feedback read': person({ permissions: ['feedback:read'] }),
  'read + content': person({ permissions: ['confessions:read', 'content:manage'] }),
  'manage + content': person({ permissions: ['confessions:manage', 'content:manage'] }),
  'super admin without roles': person({ isSuperAdmin: true })
};

const expected: Record<keyof typeof personas, AccessSection[]> = {
  'no permission': ['profile'],
  'custom role without permissions': ['profile'],
  'admin role without flag': ['profile'],
  'cfs read': ['confessions', 'moderation', 'profile'],
  'cfs manage': ['confessions', 'moderation', 'profile'],
  'content manage': ['faqs', 'profile'],
  'feedback read': ['feedback', 'profile'],
  'read + content': ['confessions', 'moderation', 'faqs', 'profile'],
  'manage + content': ['confessions', 'moderation', 'faqs', 'profile'],
  'super admin without roles': [
    'confessions',
    'moderation',
    'feedback',
    'faqs',
    'staff',
    'roles',
    'categories',
    'appearance',
    'profile'
  ]
};

describe('page access matrix', () => {
  for (const [name, user] of Object.entries(personas)) {
    test(`${name} may open exactly the expected sections`, () => {
      const allowed = (Object.keys(pageAccess) as AccessSection[]).filter((s) => allows(user, pageAccess[s]));
      expect(allowed.sort()).toEqual([...expected[name as keyof typeof personas]].sort());
    });
  }
});

describe('navigation groups', () => {
  test('hide empty groups and keep every entry inside the user policy', () => {
    for (const user of Object.values(personas)) {
      const groups = navigationGroups(user);
      for (const section of [...groups.main, ...groups.content, ...groups.account, ...groups.system])
        expect(allows(user, pageAccess[section])).toBe(true);
    }
    expect(navigationGroups(personas['no permission'])).toEqual({
      main: ['profile'],
      content: [],
      account: [],
      system: []
    });
    expect(navigationGroups(personas['content manage']).content).toEqual(['faqs']);
    expect(navigationGroups(personas['feedback read']).content).toEqual(['feedback']);
    expect(navigationGroups(personas['cfs read']).content).toEqual(['moderation']);
    expect(navigationGroups(personas['admin role without flag']).account).toEqual([]);
    expect(navigationGroups(personas['admin role without flag']).system).toEqual([]);
    expect(navigationGroups(personas['super admin without roles']).content).toEqual([
      'moderation',
      'feedback',
      'faqs',
      'categories'
    ]);
    expect(navigationGroups(personas['super admin without roles']).account).toEqual(['staff', 'roles']);
    expect(navigationGroups(personas['super admin without roles']).system).toEqual(['appearance']);
  });
});

describe('landing page', () => {
  test('sends each user to the first area they can use', () => {
    expect(landingPage(personas['no permission'])).toBe('/profile');
    expect(landingPage(personas['content manage'])).toBe('/faqs');
    expect(landingPage(personas['feedback read'])).toBe('/feedback');
    expect(landingPage(personas['cfs read'])).toBe('/');
    expect(landingPage(personas['super admin without roles'])).toBe('/');
  });
});

describe('access fingerprint', () => {
  test('changes whenever anything that affects access changes', () => {
    const base = personas['cfs read'];
    const changed = [
      person({ ...base, permissions: ['confessions:manage'] }),
      person({ ...base, isSuperAdmin: true }),
      person({ ...base, roles: [{ id: 'r', code: 'x', permissions: [] }] as never }),
      person({ ...base, profile: { isActive: false, onboardingCompleted: true } as never }),
      person({ ...base, profile: { isActive: true, onboardingCompleted: false } as never })
    ];
    for (const next of changed) expect(accessFingerprint(next)).not.toBe(accessFingerprint(base));
    expect(accessFingerprint(person({ permissions: ['content:manage', 'confessions:read'] }))).toBe(
      accessFingerprint(person({ permissions: ['confessions:read', 'content:manage'] }))
    );
  });
});
