import { expect, test } from 'bun:test';
import { staffFormErrors, staffFormError, staffListParams } from '../staff.service';
import { emptyStaff, type StaffFilters } from '../../types';
const valid = { ...emptyStaff, name: ' Staff ', email: 'staff@example.test' };
const filters: StaffFilters = {
  search: ' name ',
  field: 'email',
  roleId: 'role-admin',
  generation: '6',
  isActive: 'false',
  workingStatus: 'inactive',
  page: 3
};
test('typed staff filters preserve false, generation, role and offset', () => {
  expect(staffListParams(filters)).toMatchObject({
    offset: 40,
    limit: 20,
    searchValue: 'name',
    searchField: 'email',
    roleId: 'role-admin',
    generation: 6,
    isActive: false,
    workingStatus: 'inactive'
  });
  expect(
    staffListParams({ ...filters, roleId: 'all', generation: '', isActive: 'all', workingStatus: 'all' })
  ).toMatchObject({ roleId: undefined, generation: undefined, isActive: undefined, workingStatus: undefined });
});
test('Google-only creation needs no password; entered passwords follow Better Auth bounds', () => {
  expect(staffFormError(valid, true)).toBeUndefined();
  expect(staffFormError({ ...valid, password: 'short' }, true)).toBeDefined();
  expect(staffFormError({ ...valid, password: 'a'.repeat(129) }, true)).toBeDefined();
  expect(staffFormError({ ...valid, password: 'valid-password' }, true)).toBeUndefined();
});
test('profile validation reports fields and rejects invalid/future dates and fractional generations', () => {
  expect(
    staffFormErrors({ ...valid, name: ' ', email: 'bad', generation: '1.5', dob: '2025-02-30' }, false)
  ).toHaveProperty('name');
  expect(staffFormErrors({ ...valid, generation: '1.5' }, false)).toHaveProperty('generation');
  expect(staffFormErrors({ ...valid, dob: '2099-01-01' }, false)).toHaveProperty('dob');
  expect(staffFormErrors({ ...valid, dob: '2025-02-30' }, false)).toHaveProperty('dob');
  expect(staffFormError({ ...valid, dob: '2000-02-29', generation: '6' }, false)).toBeUndefined();
});

test('nickname is optional and limited to 80 characters', () => {
  expect(staffFormErrors({ ...valid, nickname: '' }, false).nickname).toBeUndefined();
  expect(staffFormErrors({ ...valid, nickname: 'x'.repeat(81) }, false).nickname).toBeDefined();
});
