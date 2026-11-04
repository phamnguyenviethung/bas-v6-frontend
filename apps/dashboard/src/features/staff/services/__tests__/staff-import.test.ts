import { expect, test } from 'bun:test';
import { parseStaffEmails } from '../staff-import.service';
test('email-only imports normalize case, separators and duplicates', () => {
  expect(parseStaffEmails(' A@example.test, b@example.test;A@EXAMPLE.TEST\nc@example.test ')).toEqual({
    emails: ['a@example.test', 'b@example.test', 'c@example.test'],
    duplicates: 1,
    error: undefined
  });
});
test('invalid and excessive batches cannot be submitted', () => {
  expect(parseStaffEmails('').error).toBeDefined();
  expect(parseStaffEmails('valid@example.test\nbad-email').error).toContain('bad-email');
  expect(parseStaffEmails(Array.from({ length: 101 }, (_, i) => `u${i}@example.test`).join('\n')).error).toBeDefined();
});
