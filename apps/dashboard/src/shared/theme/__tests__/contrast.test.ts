import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../tokens.css', import.meta.url), 'utf8');

function luminance(hex: string) {
  const rgb = [1, 3, 5]
    .map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return rgb[0]! * 0.2126 + rgb[1]! * 0.7152 + rgb[2]! * 0.0722;
}

function contrast(a: string, b: string) {
  const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (hi! + 0.05) / (lo! + 0.05);
}

test('both dashboard presets preserve readable text and visible focus in light and dark', () => {
  const palettes = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  expect(palettes).toHaveLength(4);
  for (const [, selector, block] of palettes) {
    const tokens = Object.fromEntries(
      [...block!.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2]])
    );
    for (const [foreground, background] of [
      ['foreground', 'background'],
      ['muted-foreground', 'card'],
      ['muted-foreground', 'muted'],
      ['primary-foreground', 'primary'],
      ['secondary-foreground', 'secondary'],
      ['accent-foreground', 'accent'],
      ['sidebar-accent-foreground', 'sidebar-accent']
    ]) {
      expect(
        contrast(tokens[foreground!]!, tokens[background!]!),
        `${selector!.trim()}: ${foreground}/${background}`
      ).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(tokens.ring!, tokens.card!), `${selector!.trim()}: focus ring`).toBeGreaterThanOrEqual(3);
  }
});
