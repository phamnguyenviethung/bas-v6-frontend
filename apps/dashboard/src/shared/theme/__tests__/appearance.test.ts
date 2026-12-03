import { expect, test } from 'bun:test';
import { defaultAppearance, parseAppearance } from '../types';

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
});

test('parseAppearance rejects invalid presets or effects combinations', () => {
  for (const invalid of [
    null,
    {},
    { themeId: 'custom', decorEnabled: true, effectsEnabled: false },
    { themeId: 'default', decorEnabled: true, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: false, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: 'yes', effectsEnabled: false }
  ]) {
    expect(() => parseAppearance(invalid)).toThrow();
  }
});
