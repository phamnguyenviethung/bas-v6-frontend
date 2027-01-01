import type { CSSProperties } from 'react';
import type { CategoryStyle } from './types';

export type CategoryStyleOption = {
  value: CategoryStyle;
  label: string;
  description: string;
};

export const CATEGORY_STYLE_OPTIONS: readonly CategoryStyleOption[] = [
  { value: 'soft', label: 'Mềm mại', description: 'Nền dịu mắt, dễ đọc trên mọi nền' },
  { value: 'solid', label: 'Nổi bật', description: 'Khối màu đặc thu hút ánh nhìn ngay' },
  { value: 'outline', label: 'Viền mảnh', description: 'Nền thoáng với đường viền sắc nét' },
  { value: 'tinted', label: 'Nhấn icon', description: 'Ô biểu tượng nổi bật bên cạnh nhãn' },
  { value: 'gradient', label: 'Chuyển sắc', description: 'Sắc độ chuyển nhẹ hiện đại, sinh động' },
  { value: 'dot', label: 'Tối giản', description: 'Chấm màu nhận diện trên nền trung tính' }
] as const;

export const CATEGORY_COLOR_SWATCHES: readonly { hex: string; label: string }[] = [
  { hex: '#0f766e', label: 'Ngọc lục bảo' },
  { hex: '#0891b2', label: 'Xanh ngọc' },
  { hex: '#0284c7', label: 'Xanh dương' },
  { hex: '#2563eb', label: 'Cobalt' },
  { hex: '#4f46e5', label: 'Chàm' },
  { hex: '#7c3aed', label: 'Tím oải hương' },
  { hex: '#db2777', label: 'Hồng cánh sen' },
  { hex: '#e11d48', label: 'Đỏ hoa hồng' },
  { hex: '#ea580c', label: 'Cam đất' },
  { hex: '#d97706', label: 'Hổ phách' },
  { hex: '#4d7c0f', label: 'Xanh rêu' },
  { hex: '#475569', label: 'Xám đá' }
] as const;

export const CATEGORY_PRESETS: readonly {
  id: string;
  label: string;
  icon: string;
  color: string;
  style: CategoryStyle;
}[] = [
  { id: 'romance', label: 'Tình cảm', icon: 'heart', color: '#e11d48', style: 'gradient' },
  { id: 'school', label: 'Học đường', icon: 'school', color: '#4f46e5', style: 'soft' },
  { id: 'energy', label: 'Năng lượng', icon: 'sparkles', color: '#d97706', style: 'tinted' },
  { id: 'daily', label: 'Đời sống', icon: 'coffee', color: '#0f766e', style: 'dot' },
  { id: 'event', label: 'Sự kiện', icon: 'confetti', color: '#7c3aed', style: 'gradient' },
  { id: 'alert', label: 'Lưu ý / Khẩn', icon: 'alert-triangle', color: '#e11d48', style: 'solid' },
  { id: 'faq', label: 'Hỏi đáp', icon: 'help', color: '#0284c7', style: 'outline' },
  { id: 'minimal', label: 'Tối giản', icon: 'tag', color: '#475569', style: 'outline' }
] as const;

export const LIGHT_CARD_SURFACE = '#ffffff';
export const DARK_CARD_SURFACE = '#171a18';

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function normalizeHexColor(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed.toLowerCase() : null;
}

export function normalizeCategoryStyle(value?: CategoryStyle | null): CategoryStyle {
  return value && CATEGORY_STYLE_OPTIONS.some((option) => option.value === value) ? value : 'soft';
}

export function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

export function hexLuminance(hex: string): number {
  const channels = hexToRgb(hex).map((c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return channels[0]! * 0.2126 + channels[1]! * 0.7152 + channels[2]! * 0.0722;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = hexLuminance(hexA);
  const lumB = hexLuminance(hexB);
  const lo = Math.min(lumA, lumB);
  const hi = Math.max(lumA, lumB);
  return (hi + 0.05) / (lo + 0.05);
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;
  if (delta === 0) return [0, 0, l * 100];
  const s = delta / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (max === rn) h = ((gn - bn) / delta) % 6;
  else if (max === gn) h = (bn - rn) / delta + 2;
  else h = (rn - gn) / delta + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;
  return [h, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hue < 60) [r1, g1, b1] = [c, x, 0];
  else if (hue < 120) [r1, g1, b1] = [x, c, 0];
  else if (hue < 180) [r1, g1, b1] = [0, c, x];
  else if (hue < 240) [r1, g1, b1] = [0, x, c];
  else if (hue < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  const toHex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function tuneReadableColor({
  h,
  s,
  startL,
  direction,
  against,
  minContrast = 4.65
}: {
  h: number;
  s: number;
  startL: number;
  direction: 'darker' | 'lighter';
  against: readonly string[];
  minContrast?: number;
}): string {
  const minAgainst = (hex: string) => Math.min(...against.map((bg) => contrastRatio(hex, bg)));
  let l = startL;
  for (let step = 0; step <= 60; step++) {
    const candidate = hslToHex(h, s, l);
    if (minAgainst(candidate) >= minContrast) return candidate;
    l = direction === 'darker' ? Math.max(0, l - 1.5) : Math.min(100, l + 1.5);
  }
  return direction === 'darker' ? '#0d1410' : '#f4f7f5';
}

function pickBestInk(bgHex: string): string {
  const whiteContrast = contrastRatio('#ffffff', bgHex);
  const darkInk = '#0f1712';
  const darkContrast = contrastRatio(darkInk, bgHex);
  return whiteContrast >= darkContrast ? '#ffffff' : darkInk;
}

function tuneSolidBg(hex: string, h: number, s: number, l: number, minL: number, maxL: number): string {
  const bestContrast = (candidate: string) =>
    Math.max(contrastRatio('#ffffff', candidate), contrastRatio('#0f1712', candidate));

  const clampedL = clamp(l, minL, maxL);
  const initial = Math.abs(clampedL - l) < 0.01 ? hex : hslToHex(h, s, clampedL);
  if (bestContrast(initial) >= 4.65) return initial;

  let darkerMatch: { hex: string; dist: number } | undefined;
  for (let candL = clampedL - 1; candL >= minL; candL -= 1) {
    const candidate = hslToHex(h, s, candL);
    if (bestContrast(candidate) >= 4.65) {
      darkerMatch = { hex: candidate, dist: clampedL - candL };
      break;
    }
  }

  let lighterMatch: { hex: string; dist: number } | undefined;
  for (let candL = clampedL + 1; candL <= maxL; candL += 1) {
    const candidate = hslToHex(h, s, candL);
    if (bestContrast(candidate) >= 4.65) {
      lighterMatch = { hex: candidate, dist: candL - clampedL };
      break;
    }
  }

  if (darkerMatch && lighterMatch) return darkerMatch.dist <= lighterMatch.dist ? darkerMatch.hex : lighterMatch.hex;
  if (darkerMatch) return darkerMatch.hex;
  if (lighterMatch) return lighterMatch.hex;
  return hslToHex(h, s, minL);
}

export type ResolvedCategoryModeTokens = {
  softBg: string;
  softFg: string;
  softBorder: string;
  outlineBorder: string;
  outlineFg: string;
  gradBg1: string;
  gradBg2: string;
  gradFg: string;
  gradBorder: string;
  solidBg: string;
  solidFg: string;
  dotColor: string;
  barColor: string;
};

export type ResolvedCategoryPalette = {
  hex: string;
  light: ResolvedCategoryModeTokens;
  dark: ResolvedCategoryModeTokens;
};

export function resolveCategoryPalette(rawHex: string): ResolvedCategoryPalette {
  const hex = normalizeHexColor(rawHex) ?? '#18734f';
  const [r, g, b] = hexToRgb(hex);
  const [h, s, l] = rgbToHsl(r, g, b);
  const h2 = (h + 24) % 360;

  const lightSat = s < 8 ? s : clamp(s, 24, 88);
  const lightSoftBg = hslToHex(h, s < 8 ? s : clamp(s, 22, 82), 94);
  const lightSoftBorder = hslToHex(h, s < 8 ? s : clamp(s, 20, 74), 83);
  const lightSoftFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 30, 90),
    startL: Math.min(l, 38),
    direction: 'darker',
    against: [lightSoftBg, LIGHT_CARD_SURFACE]
  });

  const lightOutlineBorder = hslToHex(h, lightSat, clamp(l, 40, 56));
  const lightOutlineFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 30, 90),
    startL: Math.min(l, 40),
    direction: 'darker',
    against: [LIGHT_CARD_SURFACE]
  });

  const lightGradBg1 = hslToHex(h, s < 8 ? s : clamp(s, 26, 86), 93);
  const lightGradBg2 = hslToHex(h2, s < 8 ? s : clamp(s, 26, 86), 90);
  const lightGradBorder = hslToHex((h + 12) % 360, s < 8 ? s : clamp(s, 22, 74), 81);
  const lightGradFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 32, 92),
    startL: Math.min(l, 36),
    direction: 'darker',
    against: [lightGradBg1, lightGradBg2, LIGHT_CARD_SURFACE]
  });

  // Avoid pure #ffffff becoming invisible on white cards and guarantee WCAG AA text contrast.
  const lightSolidBg = tuneSolidBg(hex, h, s < 8 ? 6 : clamp(s, 20, 88), l, 12, 86);
  const lightSolidFg = pickBestInk(lightSolidBg);

  const lightBar = hslToHex(h, s < 8 ? 14 : clamp(s, 36, 86), clamp(l, 34, 48));

  const darkSat = s < 8 ? s : clamp(s, 22, 66);
  const darkSoftBg = hslToHex(h, s < 8 ? s : clamp(s, 20, 58), 19);
  const darkSoftBorder = hslToHex(h, s < 8 ? s : clamp(s, 20, 58), 32);
  const darkSoftFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 28, 86),
    startL: Math.max(l, 74),
    direction: 'lighter',
    against: [darkSoftBg, DARK_CARD_SURFACE]
  });

  const darkOutlineBorder = hslToHex(h, darkSat, clamp(l, 46, 62));
  const darkOutlineFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 28, 86),
    startL: Math.max(l, 74),
    direction: 'lighter',
    against: [DARK_CARD_SURFACE]
  });

  const darkGradBg1 = hslToHex(h, s < 8 ? s : clamp(s, 24, 60), 20);
  const darkGradBg2 = hslToHex(h2, s < 8 ? s : clamp(s, 24, 60), 24);
  const darkGradBorder = hslToHex((h + 12) % 360, s < 8 ? s : clamp(s, 22, 58), 34);
  const darkGradFg = tuneReadableColor({
    h,
    s: s < 8 ? s : clamp(s, 28, 86),
    startL: Math.max(l, 76),
    direction: 'lighter',
    against: [darkGradBg1, darkGradBg2, DARK_CARD_SURFACE]
  });

  // Avoid pitch-black solid badges melting into #171a18 cards and guarantee WCAG AA text contrast.
  const darkSolidBg = tuneSolidBg(hex, h, s < 8 ? 8 : clamp(s, 20, 88), l, 28, 88);
  const darkSolidFg = pickBestInk(darkSolidBg);

  const darkBar = hslToHex(h, s < 8 ? 18 : clamp(s, 36, 84), clamp(l, 56, 72));

  return {
    hex,
    light: {
      softBg: lightSoftBg,
      softFg: lightSoftFg,
      softBorder: lightSoftBorder,
      outlineBorder: lightOutlineBorder,
      outlineFg: lightOutlineFg,
      gradBg1: lightGradBg1,
      gradBg2: lightGradBg2,
      gradFg: lightGradFg,
      gradBorder: lightGradBorder,
      solidBg: lightSolidBg,
      solidFg: lightSolidFg,
      dotColor: lightBar,
      barColor: lightBar
    },
    dark: {
      softBg: darkSoftBg,
      softFg: darkSoftFg,
      softBorder: darkSoftBorder,
      outlineBorder: darkOutlineBorder,
      outlineFg: darkOutlineFg,
      gradBg1: darkGradBg1,
      gradBg2: darkGradBg2,
      gradFg: darkGradFg,
      gradBorder: darkGradBorder,
      solidBg: darkSolidBg,
      solidFg: darkSolidFg,
      dotColor: darkBar,
      barColor: darkBar
    }
  };
}

export function categoryBadgeCssVars(
  color?: string | null,
  style?: CategoryStyle | null
): CSSProperties | undefined {
  const hex = normalizeHexColor(color);
  if (!hex) return undefined;
  const resolvedStyle = normalizeCategoryStyle(style);
  const palette = resolveCategoryPalette(hex);

  const pickModeVars = (mode: ResolvedCategoryModeTokens) => {
    if (resolvedStyle === 'solid') {
      return {
        bg: mode.solidBg,
        bg2: mode.solidBg,
        fg: mode.solidFg,
        border: mode.solidBg,
        accent: mode.solidFg,
        accentFg: mode.solidBg
      };
    }
    if (resolvedStyle === 'outline') {
      return {
        bg: 'transparent',
        bg2: 'transparent',
        fg: mode.outlineFg,
        border: mode.outlineBorder,
        accent: mode.outlineFg,
        accentFg: '#ffffff'
      };
    }
    if (resolvedStyle === 'gradient') {
      return {
        bg: mode.gradBg1,
        bg2: mode.gradBg2,
        fg: mode.gradFg,
        border: mode.gradBorder,
        accent: mode.gradFg,
        accentFg: mode.gradBg1
      };
    }
    if (resolvedStyle === 'dot') {
      return {
        bg: 'var(--secondary)',
        bg2: 'var(--secondary)',
        fg: 'var(--foreground)',
        border: 'var(--border)',
        accent: mode.dotColor,
        accentFg: mode.solidFg
      };
    }
    // soft & tinted
    return {
      bg: mode.softBg,
      bg2: mode.softBg,
      fg: mode.softFg,
      border: mode.softBorder,
      accent: mode.solidBg,
      accentFg: mode.solidFg
    };
  };

  const lightVars = pickModeVars(palette.light);
  const darkVars = pickModeVars(palette.dark);

  return {
    '--cat-light-bg': lightVars.bg,
    '--cat-light-bg-2': lightVars.bg2,
    '--cat-light-fg': lightVars.fg,
    '--cat-light-border': lightVars.border,
    '--cat-light-accent': lightVars.accent,
    '--cat-light-accent-fg': lightVars.accentFg,
    '--cat-dark-bg': darkVars.bg,
    '--cat-dark-bg-2': darkVars.bg2,
    '--cat-dark-fg': darkVars.fg,
    '--cat-dark-border': darkVars.border,
    '--cat-dark-accent': darkVars.accent,
    '--cat-dark-accent-fg': darkVars.accentFg
  } as CSSProperties;
}

export function categoryAccentCssVars(color?: string | null): CSSProperties | undefined {
  const hex = normalizeHexColor(color);
  if (!hex) return undefined;
  const palette = resolveCategoryPalette(hex);
  return {
    '--cat-light-bar': palette.light.barColor,
    '--cat-dark-bar': palette.dark.barColor
  } as CSSProperties;
}

export function findMatchingPreset(values: {
  icon: string | null;
  color: string | null;
  style: CategoryStyle | null;
}) {
  const normalizedColor = normalizeHexColor(values.color);
  const normalizedStyle = normalizeCategoryStyle(values.style);
  if (!normalizedColor) return undefined;
  return CATEGORY_PRESETS.find(
    (preset) =>
      preset.color === normalizedColor &&
      preset.style === normalizedStyle &&
      (values.icon === null || values.icon === preset.icon)
  );
}
