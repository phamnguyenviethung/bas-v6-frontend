import { expect, test } from 'bun:test';
import { formatBytes, getHttpStatus } from '../index';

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
