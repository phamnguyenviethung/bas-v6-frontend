import { expect, test } from 'bun:test';
import {
  formatMissingPath,
  nextNotFoundExcuse,
  NOT_FOUND_EXCUSES,
  notFoundCounterNote,
  notFoundPokeReaction,
  resolveInitialNotFoundExcuse
} from '../not-found.service';

test('formatMissingPath cleans control chars, ensures leading slash, and caps long paths', () => {
  expect(formatMissingPath('khong-ton-tai')).toBe('/khong-ton-tai');
  expect(formatMissingPath('/admin\u0000\u001f')).toBe('/admin');
  const veryLong = `/${'a'.repeat(80)}`;
  const formatted = formatMissingPath(veryLong);
  expect(formatted.length).toBe(48);
  expect(formatted.endsWith('…')).toBe(true);
});

test('resolveInitialNotFoundExcuse picks tailored jokes for playful URLs and falls back safely', () => {
  expect(resolveInitialNotFoundExcuse('/404').id).toBe('meta-404');
  expect(resolveInitialNotFoundExcuse('/admin/users').id).toBe('sneaky-admin');
  expect(resolveInitialNotFoundExcuse('/crush').id).toBe('crush-missing');
  expect(resolveInitialNotFoundExcuse('/.env').id).toBe('hacker-lost');
  expect(resolveInitialNotFoundExcuse('/random-missing-page').id).toBe(NOT_FOUND_EXCUSES[0]!.id);
});

test('nextNotFoundExcuse cycles through every excuse cleanly without getting stuck', () => {
  const fromContextual = nextNotFoundExcuse('meta-404');
  expect(fromContextual.id).toBe(NOT_FOUND_EXCUSES[0]!.id);

  let current = NOT_FOUND_EXCUSES[0]!;
  const seen = new Set<string>([current.id]);
  for (let i = 1; i < NOT_FOUND_EXCUSES.length; i++) {
    current = nextNotFoundExcuse(current.id);
    seen.add(current.id);
  }
  expect(seen.size).toBe(NOT_FOUND_EXCUSES.length);
  expect(nextNotFoundExcuse(current.id).id).toBe(NOT_FOUND_EXCUSES[0]!.id);
});

test('counter notes and envelope poke reactions escalate cleanly', () => {
  expect(notFoundCounterNote(0)).toContain('Đổi thử');
  expect(notFoundCounterNote(4)).toContain('Bấm hơi nhiều');
  expect(notFoundCounterNote(10)).toContain('Hết văn');

  expect(notFoundPokeReaction(0)).toBe('');
  expect(notFoundPokeReaction(1)).toContain('Ú òa');
  expect(notFoundPokeReaction(5)).toContain('về trang chủ');
});
