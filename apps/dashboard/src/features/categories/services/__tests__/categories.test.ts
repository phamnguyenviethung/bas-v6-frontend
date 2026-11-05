import { expect, test } from 'bun:test';
import { categoryPayload } from '../categories.service';
test('category forms normalize names and optional descriptions', () => {
  expect(categoryPayload({ name: ' Học tập ', description: '  ', isActive: false })).toEqual({
    name: 'Học tập',
    description: null,
    isActive: false
  });
  expect(() => categoryPayload({ name: ' ', description: '', isActive: true })).toThrow();
  expect(() => categoryPayload({ name: 'a', description: 'x'.repeat(2001), isActive: true })).toThrow();
});
