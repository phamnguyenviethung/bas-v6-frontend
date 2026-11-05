import { expect, test } from 'bun:test';
import { parseAppearance, previewAppearance } from '../types';
test('only supported public presets and valid effect combinations enter the theme', () => {
  for (const value of [
    null,
    {},
    { themeId: 'unknown', decorEnabled: true, effectsEnabled: false },
    { themeId: 'default', decorEnabled: true, effectsEnabled: true },
    { themeId: 'xmas', decorEnabled: false, effectsEnabled: true }
  ])
    expect(() => parseAppearance(value)).toThrow();
  expect(parseAppearance({ themeId: 'xmas', decorEnabled: true, effectsEnabled: true, updatedBy: 'private' })).toEqual({
    themeId: 'xmas',
    decorEnabled: true,
    effectsEnabled: true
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
  expect(previewAppearance({ theme: 'xmas' })).toEqual({ themeId: 'xmas', decorEnabled: true, effectsEnabled: true });
});
