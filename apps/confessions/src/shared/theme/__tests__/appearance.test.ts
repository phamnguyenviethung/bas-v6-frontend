import { expect, test } from 'bun:test';
import {
  appearanceRefreshDelay,
  MAX_APPEARANCE_REFRESH_MS,
  parseAppearance,
  parseResolvedAppearance,
  previewAppearance
} from '../types';
test('only supported public presets and valid effect combinations enter the theme', () => {
  for (const value of [
    null,
    {},
    { themeId: 'unknown', decorEnabled: true, effectsEnabled: false },
    { themeId: 'default', decorEnabled: true, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: false, effectsEnabled: true },
    { themeId: 'new-year', decorEnabled: false, effectsEnabled: true },
    { themeId: 'tet', decorEnabled: false, effectsEnabled: true }
  ])
    expect(() => parseAppearance(value)).toThrow();
  expect(parseAppearance({ themeId: 'xmas', decorEnabled: true, effectsEnabled: true, updatedBy: 'private' })).toEqual({
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: true
  });
  expect(parseAppearance({ themeId: 'new-year', decorEnabled: true, effectsEnabled: true })).toEqual({
    themeId: 'new-year',
    decorEnabled: true,
    effectsEnabled: true
  });
  expect(parseAppearance({ themeId: 'tet', decorEnabled: true, effectsEnabled: false })).toEqual({
    themeId: 'tet',
    decorEnabled: true,
    effectsEnabled: false
  });
});
test('preview ignores arbitrary input and cannot enable effects without decorations', () => {
  expect(previewAppearance({ theme: '<script>', effects: 'on' })).toEqual({
    themeId: 'default',
    decorEnabled: true,
    effectsEnabled: false
  });
  expect(previewAppearance({ theme: 'xmas', decor: 'off', effects: 'on' })).toEqual({
    themeId: 'xmas',
    decorEnabled: false,
    effectsEnabled: false
  });
  expect(previewAppearance({ theme: 'new-year', decor: 'off', effects: 'on' })).toEqual({
    themeId: 'new-year',
    decorEnabled: false,
    effectsEnabled: false
  });
  expect(previewAppearance({ theme: 'xmas' })).toEqual({ themeId: 'xmas', decorEnabled: true, effectsEnabled: true });
  expect(previewAppearance({ theme: 'new-year' })).toEqual({
    themeId: 'new-year',
    decorEnabled: true,
    effectsEnabled: true
  });
  expect(previewAppearance({ theme: 'tet' })).toEqual({ themeId: 'tet', decorEnabled: true, effectsEnabled: true });
  for (const theme of ['womens-day', 'graduation', 'summer', 'exam', 'back-to-school', 'teachers-day', 'vietnam'] as const) {
    expect(previewAppearance({ theme })).toEqual({ themeId: theme, decorEnabled: true, effectsEnabled: true });
    expect(previewAppearance({ theme, effects: 'off' })).toEqual({
      themeId: theme,
      decorEnabled: true,
      effectsEnabled: false
    });
    expect(parseAppearance({ themeId: theme, decorEnabled: true, effectsEnabled: true })).toEqual({
      themeId: theme,
      decorEnabled: true,
      effectsEnabled: true
    });
    expect(() => parseAppearance({ themeId: theme, decorEnabled: false, effectsEnabled: true })).toThrow();
  }
});
test('resolved appearance keeps a valid expiry and drops malformed ones', () => {
  const base = { themeId: 'xmas', decorEnabled: true, effectsEnabled: false };
  expect(parseResolvedAppearance({ ...base, activeUntil: '2026-12-26T00:00:00Z' }).activeUntil).toBe(
    '2026-12-26T00:00:00.000Z'
  );
  expect(parseResolvedAppearance({ ...base, activeUntil: 'soon' }).activeUntil).toBeNull();
  expect(parseResolvedAppearance(base)).toEqual({ appearance: base, activeUntil: null });
});
test('refresh waits until just after the theme expires, capped at one hour', () => {
  const now = Date.parse('2026-12-25T23:50:00Z');
  expect(appearanceRefreshDelay('2026-12-26T00:00:00Z', now)).toBe(10 * 60 * 1000 + 1000);
  expect(appearanceRefreshDelay('2026-12-25T23:00:00Z', now)).toBe(1000);
  expect(appearanceRefreshDelay('2027-01-05T00:00:00Z', now)).toBe(MAX_APPEARANCE_REFRESH_MS);
  expect(appearanceRefreshDelay(null, now)).toBe(MAX_APPEARANCE_REFRESH_MS);
});
