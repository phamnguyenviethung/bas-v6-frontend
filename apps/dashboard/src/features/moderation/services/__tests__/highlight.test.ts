import { expect, test } from 'bun:test';
import { highlightUpdatedLabel, latestHighlight, splitContent } from '../highlight.service';

const content = 'Mình thích bạn Lan, số 0901234567. Mai thi Toán.';
const sensitive = (text: string) => ({ text, kind: 'sensitive' as const, reason: '' });

test('without highlights the whole content is one plain segment', () => {
  expect(splitContent(content, [])).toEqual([{ text: content }]);
  expect(splitContent('', [])).toEqual([{ text: '' }]);
});

test('segments keep order, cover the full content, and tag highlighted parts', () => {
  const segments = splitContent(content, [
    { text: 'Mai thi Toán', kind: 'key', reason: 'ý chính' },
    sensitive('0901234567')
  ]);
  expect(segments.map((segment) => segment.text).join('')).toBe(content);
  expect(segments.filter((segment) => segment.highlight).map((segment) => segment.text)).toEqual([
    '0901234567',
    'Mai thi Toán'
  ]);
});

test('unknown text and overlapping ranges are ignored', () => {
  const segments = splitContent(content, [sensitive('bạn Lan'), sensitive('Lan, số'), sensitive('không có')]);
  expect(segments.filter((segment) => segment.highlight)).toHaveLength(1);
  expect(segments.map((segment) => segment.text).join('')).toBe(content);
});

const result = (updatedAt: string, summary = 's', updatedBy: string | null = null) => ({
  summary,
  highlights: [],
  model: 'm',
  updatedAt,
  updatedBy
});

test('the newest of the saved and freshly generated highlights wins', () => {
  const older = result('2026-11-04T05:00:00Z', 'older');
  const newer = result('2026-11-04T06:00:00Z', 'newer');
  expect(latestHighlight(older, newer)!.summary).toBe('newer');
  expect(latestHighlight(newer, older)!.summary).toBe('newer');
  expect(latestHighlight(older, undefined)).toBe(older);
  expect(latestHighlight(null, newer)).toBe(newer);
  expect(latestHighlight(null, undefined)).toBeUndefined();
});

test('the update label shows who and when in Vietnam time', () => {
  expect(highlightUpdatedLabel(result('2026-11-04T05:00:00Z', 's', 'Hung'))).toBe('Hung · 04/11/2026 12:00');
  expect(highlightUpdatedLabel(result('2026-11-04T05:00:00Z'))).toBe('04/11/2026 12:00');
});
