import { describe, expect, test } from 'bun:test';
import { roleFormError, withImpliedPermissions } from '../roles.service';
import { emptyRole } from '../../types';

const catalogue = [
  { code: 'confessions:read', includes: [] },
  { code: 'confessions:manage', includes: ['confessions:read'] },
  { code: 'content:manage', includes: [] }
];

describe('role validation', () => {
  test('requires a name and a well-formed immutable code on create', () => {
    expect(roleFormError({ ...emptyRole, code: 'helper' })).toBeDefined();
    expect(roleFormError({ ...emptyRole, code: 'Helper', name: 'Helper' })).toBeDefined();
    expect(roleFormError({ ...emptyRole, code: '1helper', name: 'Helper' })).toBeDefined();
    expect(roleFormError({ ...emptyRole, code: 'helper', name: 'Helper' })).toBeUndefined();
  });
  test('editing never re-validates the immutable code and allows no permissions', () => {
    expect(roleFormError({ ...emptyRole, id: 'r1', code: 'Legacy Code', name: 'Renamed' })).toBeUndefined();
    expect(roleFormError({ ...emptyRole, id: 'r1', code: 'x', name: '  ' })).toBeDefined();
  });
});

describe('permission selection', () => {
  test('manage implies read and read cannot be dropped while manage is selected', () => {
    const managed = withImpliedPermissions([], catalogue, 'confessions:manage', true);
    expect(managed.sort()).toEqual(['confessions:manage', 'confessions:read']);
    expect(withImpliedPermissions(managed, catalogue, 'confessions:read', false).sort()).toEqual([
      'confessions:manage',
      'confessions:read'
    ]);
    expect(withImpliedPermissions(managed, catalogue, 'confessions:manage', false)).toEqual(['confessions:read']);
  });
  test('permissions are independent and uniquely stored', () => {
    const once = withImpliedPermissions(['content:manage'], catalogue, 'content:manage', true);
    expect(once).toEqual(['content:manage']);
    expect(withImpliedPermissions(once, catalogue, 'confessions:read', true).sort()).toEqual([
      'confessions:read',
      'content:manage'
    ]);
    expect(withImpliedPermissions(once, catalogue, 'content:manage', false)).toEqual([]);
  });
});
