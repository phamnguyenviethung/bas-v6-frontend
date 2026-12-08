import { expect, test } from 'bun:test';
import {
  approvalCopyState,
  buildApprovalTemplate,
  generateHTMLTemplate,
  moveApprovalItem,
  selectedPendingConfessions,
  sortApprovalItems,
  templateTime
} from '../approval-template.service';
import type { ModerationConfession } from '../../types';
const rows = [
  { id: 'a', status: 'pending', createdAt: '2026-11-03T17:05:00Z', content: 'Xin chào\n<script>alert(1)</script>' },
  { id: 'b', status: 'published', createdAt: '2026-11-03T17:00:00Z', content: 'Published' },
  { id: 'c', status: 'pending', createdAt: '2026-11-03T16:59:00Z', content: 'Bài tiếp theo' }
] as ModerationConfession[];
test('only pending selection is included, in list order, before any sorting', () => {
  const selected = selectedPendingConfessions(rows, new Set(['c', 'b', 'a', 'missing']));
  expect(selected.map((item) => item.id)).toEqual(['a', 'c']);
  const result = buildApprovalTemplate(selected, '42');
  expect(result.text).toBe(
    '\n#42\nGửi vào lúc: 04/11/2026 00:05\n\nXin chào\n<script>alert(1)</script>\n=================\n#43\nGửi vào lúc: 03/11/2026 23:59\n\nBài tiếp theo'
  );
  expect(result.entries.map((entry) => entry.number)).toEqual([42, 43]);
  expect(templateTime(rows[0].createdAt)).toBe('04/11/2026 00:05');
  expect(generateHTMLTemplate({ content: 'Nội dung', timeString: '04/11/2026 00:05' }, 42)).toBe(
    '<p>#42</p>\n  <p>Gửi vào lúc: 04/11/2026 00:05</p><br/>\n  <p>Nội dung</p>'
  );
});
test('invalid numbers and overflow never produce a copyable template', () => {
  for (const number of ['', '0', '-1', '1.5', '1e2', 'Infinity', 'abc', '9007199254740992']) {
    expect(buildApprovalTemplate(rows, number).error).toBeDefined();
    expect(buildApprovalTemplate(rows, number).text).toBe('');
  }
  expect(buildApprovalTemplate(rows, String(Number.MAX_SAFE_INTEGER)).error).toBeDefined();
  expect(buildApprovalTemplate(rows.slice(0, 1), String(Number.MAX_SAFE_INTEGER)).error).toBeUndefined();
});
const ids = (items: ModerationConfession[]) => items.map((item) => item.id);
test('preset sorts order by submit time without mutating, ties broken by id', () => {
  const tied = [
    ...rows,
    { id: 'd', status: 'pending', createdAt: rows[2]!.createdAt, content: 'Cùng giờ' }
  ] as ModerationConfession[];
  const snapshot = ids(tied);
  expect(ids(sortApprovalItems(tied, 'oldest'))).toEqual(['c', 'd', 'b', 'a']);
  expect(ids(sortApprovalItems(tied, 'newest'))).toEqual(['a', 'b', 'd', 'c']);
  expect(ids(tied)).toEqual(snapshot);
});
test('moving an item reorders, clamps to the ends and ignores no-ops', () => {
  expect(ids(moveApprovalItem(rows, 'c', 0))).toEqual(['c', 'a', 'b']);
  expect(ids(moveApprovalItem(rows, 'a', 1))).toEqual(['b', 'a', 'c']);
  expect(ids(moveApprovalItem(rows, 'a', 99))).toEqual(['b', 'c', 'a']);
  expect(ids(moveApprovalItem(rows, 'c', -5))).toEqual(['c', 'a', 'b']);
  expect(moveApprovalItem(rows, 'a', 0)).toBe(rows);
  expect(moveApprovalItem(rows, 'missing', 1)).toBe(rows);
  expect(moveApprovalItem(rows, 'a', 1.5)).toBe(rows);
});
test('template numbers follow the reordered list', () => {
  const ordered = moveApprovalItem(
    sortApprovalItems(selectedPendingConfessions(rows, new Set(['a', 'c'])), 'oldest'),
    'a',
    0
  );
  expect(buildApprovalTemplate(ordered, '7').entries.map((entry) => [entry.id, entry.number])).toEqual([
    ['a', 7],
    ['c', 8]
  ]);
});
test('copy state tells apart never copied, outdated copy and current copy', () => {
  const first = buildApprovalTemplate(rows, '1').text;
  const reordered = buildApprovalTemplate(moveApprovalItem(rows, 'c', 0), '1').text;
  expect(approvalCopyState(null, first)).toBe('none');
  expect(approvalCopyState(first, first)).toBe('current');
  expect(approvalCopyState(first, reordered)).toBe('stale');
  expect(approvalCopyState(first, buildApprovalTemplate(rows, '2').text)).toBe('stale');
});
