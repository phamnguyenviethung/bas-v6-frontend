import { expect, test } from 'bun:test';
import { formatBytes, formatDate, formatDateTime, getHttpStatus } from '../index';

test('formats file sizes across the KB/MB boundary', () => {
  expect(formatBytes(0)).toBe('0 KB');
  expect(formatBytes(1025)).toBe('2 KB');
  expect(formatBytes(1024 * 1024)).toBe('1.0 MB');
  expect(formatBytes(10.5 * 1024 * 1024)).toBe('10.5 MB');
});

test('reads HTTP response status without assuming an Axios error', () => {
  expect(getHttpStatus({ response: { status: 429 } })).toBe(429);
  for (const error of [
    null,
    undefined,
    'error',
    new Error('offline'),
    { response: null },
    { response: { status: '500' } }
  ])
    expect(getHttpStatus(error)).toBeUndefined();
});

test('dates use dd/mm/yyyy, 24-hour time and Asia/Ho_Chi_Minh', () => {
  expect(formatDateTime('2026-11-03T17:05:00Z')).toBe('04/11/2026 00:05');
  expect(formatDateTime('2026-11-04T13:09:00+07:00')).toBe('04/11/2026 13:09');
  expect(formatDateTime(new Date('2026-01-02T22:30:00+07:00'))).toBe('02/01/2026 22:30');
  expect(formatDate('2026-12-31T20:00:00Z')).toBe('01/01/2027');
  expect(formatDateTime('nope')).toBe('—');
  expect(formatDate('nope')).toBe('—');
});
