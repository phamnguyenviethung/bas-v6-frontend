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
  expect(result.title).toBe('Confession ngày 03/11/2026');
  expect(result.timestamp).toContain('06:30');
});

test('mine cards distinguish submission time from applied status and show live nickname', () => {
  const result = presentConfession({
    id: '12345678-1234-1234-1234-123456789012',
    status: 'hidden',
    content: 'Confession',
    media: [],
    createdAt: '2026-11-02T23:30:00Z',
    statusAppliedAt: '2026-11-04T04:00:00Z',
    statusAppliedBy: { kind: 'staff', nickname: 'Mây' }
  } as Confession);
  expect(result.shortId).toBe('12345678');
  expect(result.statusLabel).toBe('Đã ẩn');
  expect(result.actorLabel).toBe('Mây');
  expect(result.appliedTimestamp).toContain('11:00');
  expect(result.timestamp).toContain('06:30');
});
test('mine cards explain missing metadata without substituting updatedAt', () => {
  const result = presentConfession({
    id: 'legacy',
    status: 'pending',
    content: '',
    media: [],
    createdAt: '2026-11-02T23:30:00Z',
    statusAppliedAt: null,
    statusAppliedBy: { kind: 'unknown', nickname: null }
  } as Confession);
  expect(result.appliedTimestamp).toBe('Chưa có thông tin');
  expect(result.actorLabel).toBe('Không rõ');
});
