import { expect, test } from 'bun:test';
import type { Confession } from '../../types';
import { presentConfession } from '../confession-presentation.service';

test('presents status, expansion and dates consistently in Vietnam time', () => {
  const result = presentConfession({
    status: 'pending',
    content: 'x'.repeat(501),
    media: [],
    createdAt: '2026-11-02T23:30:00.000Z'
  } as Confession);
  expect(result.statusLabel).toBe('Chờ duyệt');
  expect(result.statusVariant).toBe('outline');
  expect(result.canExpand).toBe(true);
  expect(result.title).toBe('Confession ngày 3/11/2026');
  expect(result.timestamp).toContain('06:30');
  expect(result.mediaDescription).toBe('Ẩn danh với cộng đồng');
});
