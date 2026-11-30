import { expect, test } from 'bun:test';
import {
  buildApprovalTemplate,
  generateHTMLTemplate,
  selectedPendingConfessions,
  templateTime
} from '../approval-template.service';
import type { ModerationConfession } from '../../types';
const rows = [
  { id: 'a', status: 'pending', createdAt: '2026-11-03T17:05:00Z', content: 'Xin chào\n<script>alert(1)</script>' },
  { id: 'b', status: 'published', createdAt: '2026-11-03T17:00:00Z', content: 'Published' },
  { id: 'c', status: 'pending', createdAt: '2026-11-03T16:59:00Z', content: 'Bài tiếp theo' }
] as ModerationConfession[];
test('only pending selection is included in list order, independently of click order', () => {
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
