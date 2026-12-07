import { expect, test } from 'bun:test';
import { previewUrl, appearanceEqual } from '../appearance.service';
import { appearanceKey } from '../../queries/appearance';
import { defaultAppearance } from '../../types';
test('preview uses the public Confessions origin and only appearance parameters', () => {
  const url = new URL(
    previewUrl(
      'https://confessions.example.test/',
      { themeId: 'xmas', decorEnabled: false, effectsEnabled: false },
      'dark'
    )
  );
  expect(url.origin).toBe('https://confessions.example.test');
  expect(url.pathname).toBe('/theme-preview');
  expect(Object.fromEntries(url.searchParams)).toEqual({ theme: 'xmas', decor: 'off', effects: 'off', mode: 'dark' });

  const tetUrl = new URL(
    previewUrl(
      'https://confessions.example.test/',
      { themeId: 'tet', decorEnabled: true, effectsEnabled: true },
      'light'
    )
  );
  expect(Object.fromEntries(tetUrl.searchParams)).toEqual({ theme: 'tet', decor: 'on', effects: 'on', mode: 'light' });
});
test('dirty comparison ignores admin metadata but detects each public setting', () => {
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance })).toBe(true);
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance, themeId: 'xmas' })).toBe(false);
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance, themeId: 'new-year' })).toBe(false);
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance, themeId: 'tet' })).toBe(false);
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance, decorEnabled: false })).toBe(false);
  expect(appearanceEqual(defaultAppearance, { ...defaultAppearance, effectsEnabled: true })).toBe(false);
});
test('query keys isolate confessions and dashboard appearance caches per user', () => {
  expect(appearanceKey('u1', 'confessions')).toEqual(['appearance', 'confessions', 'u1']);
  expect(appearanceKey('u1', 'dashboard')).toEqual(['appearance', 'dashboard', 'u1']);
  expect(appearanceKey('u1', 'confessions')).not.toEqual(appearanceKey('u1', 'dashboard'));
});
