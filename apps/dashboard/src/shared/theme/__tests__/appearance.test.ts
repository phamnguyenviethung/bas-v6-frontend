import { expect, test } from 'bun:test';
import {
  appearanceRefreshDelay,
  defaultAppearance,
  MAX_APPEARANCE_REFRESH_MS,
  parseActiveUntil,
  parseAppearance
} from '../types';

test('parseAppearance accepts valid dashboard appearance payloads', () => {
  expect(parseAppearance(defaultAppearance)).toEqual(defaultAppearance);
  expect(parseAppearance({ themeId: 'xmas', decorEnabled: true, effectsEnabled: true })).toEqual({
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: true
  });
  expect(parseAppearance({ themeId: 'xmas', decorEnabled: true, effectsEnabled: false })).toEqual({
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: false
  });
  expect(parseAppearance({ themeId: 'xmas', decorEnabled: false, effectsEnabled: false })).toEqual({
    themeId: 'xmas',
    decorEnabled: false,
    effectsEnabled: false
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
  for (const themeId of ['womens-day', 'graduation', 'summer', 'exam', 'back-to-school', 'teachers-day', 'vietnam'] as const) {
    expect(parseAppearance({ themeId, decorEnabled: true, effectsEnabled: true })).toEqual({
      themeId,
      decorEnabled: true,
      effectsEnabled: true
    });
  }
});

test('parseAppearance rejects invalid presets or effects combinations', () => {
  for (const invalid of [
    null,
    {},
    { themeId: 'custom', decorEnabled: true, effectsEnabled: false },
    { themeId: 'default', decorEnabled: true, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: false, effectsEnabled: true },
    { themeId: 'new-year', decorEnabled: false, effectsEnabled: true },
    { themeId: 'tet', decorEnabled: false, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: 'yes', effectsEnabled: false }
  ]) {
    expect(() => parseAppearance(invalid)).toThrow();
  }
});

test('dashboard shell refreshes right after the scheduled theme changes, at least hourly', () => {
  const now = Date.parse('2026-12-25T23:59:00Z');
  expect(parseActiveUntil({ activeUntil: '2026-12-26T00:00:00Z' })).toBe('2026-12-26T00:00:00.000Z');
  expect(parseActiveUntil({ activeUntil: 42 })).toBeNull();
  expect(appearanceRefreshDelay('2026-12-26T00:00:00.000Z', now)).toBe(61_000);
  expect(appearanceRefreshDelay(null, now)).toBe(MAX_APPEARANCE_REFRESH_MS);
  expect(appearanceRefreshDelay('2027-03-01T00:00:00.000Z', now)).toBe(MAX_APPEARANCE_REFRESH_MS);
});
