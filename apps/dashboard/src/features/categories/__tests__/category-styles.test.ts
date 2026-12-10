import { expect, test } from 'bun:test';
import { IconHeart, IconTag } from '@tabler/icons-react';
import { getCategoryIcon, searchCategoryIcons } from '../category-icons';
import {
  CATEGORY_COLOR_SWATCHES,
  DARK_CARD_SURFACE,
  LIGHT_CARD_SURFACE,
  contrastRatio,
  resolveCategoryPalette
} from '../category-styles';

const EXTREME_HEXES = [
  '#ffffff',
  '#000000',
  '#787878',
  '#fde047',
  '#00ffff',
  '#ff00ff',
  '#ea580c',
  '#d97706',
  '#1e1b4b',
  '#fef3c7'
];

test('category palette maintains WCAG AA contrast (>= 4.5) in both light and dark modes across all colors and styles', () => {
  const allColors = [...CATEGORY_COLOR_SWATCHES.map((swatch) => swatch.hex), ...EXTREME_HEXES];

  for (const hex of allColors) {
    const palette = resolveCategoryPalette(hex);

    expect(contrastRatio(palette.light.softFg, palette.light.softBg), `light soft fg/bg ${hex}`).toBeGreaterThanOrEqual(
      4.5
    );
    expect(
      contrastRatio(palette.light.softFg, LIGHT_CARD_SURFACE),
      `light soft fg/card ${hex}`
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(palette.light.outlineFg, LIGHT_CARD_SURFACE),
      `light outline ${hex}`
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(palette.light.gradFg, palette.light.gradBg1),
      `light grad1 ${hex}`
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(palette.light.gradFg, palette.light.gradBg2),
      `light grad2 ${hex}`
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(palette.light.solidFg, palette.light.solidBg),
      `light solid ${hex}`
    ).toBeGreaterThanOrEqual(4.5);

    expect(contrastRatio(palette.dark.softFg, palette.dark.softBg), `dark soft fg/bg ${hex}`).toBeGreaterThanOrEqual(
      4.5
    );
    expect(contrastRatio(palette.dark.softFg, DARK_CARD_SURFACE), `dark soft fg/card ${hex}`).toBeGreaterThanOrEqual(
      4.5
    );
    expect(
      contrastRatio(palette.dark.outlineFg, DARK_CARD_SURFACE),
      `dark outline ${hex}`
    ).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(palette.dark.gradFg, palette.dark.gradBg1), `dark grad1 ${hex}`).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(palette.dark.gradFg, palette.dark.gradBg2), `dark grad2 ${hex}`).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(palette.dark.solidFg, palette.dark.solidBg), `dark solid ${hex}`).toBeGreaterThanOrEqual(4.5);
  }
});

test('category icon lookup supports Vietnamese diacritic-insensitive search and safe fallback', () => {
  expect(getCategoryIcon('heart')).toBe(IconHeart);
  expect(getCategoryIcon('unknown-icon')).toBe(IconTag);
  expect(getCategoryIcon(null)).toBe(IconTag);

  expect(searchCategoryIcons('tình cảm').some((entry) => entry.key === 'heart')).toBe(true);
  expect(searchCategoryIcons('tinh cam').some((entry) => entry.key === 'heart')).toBe(true);
  expect(searchCategoryIcons('school').some((entry) => entry.key === 'school')).toBe(true);
  expect(searchCategoryIcons('khong-ton-tai')).toEqual([]);
});
