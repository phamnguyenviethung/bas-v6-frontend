import { describe, expect, test } from 'bun:test';
import { DEFAULT_SUCCESS_EFFECT, pickSuccessEffect, SUCCESS_EFFECTS } from '../success-effect.service';

describe('success effect service', () => {
  test('can pick every configured success effect when no previous effect is given', () => {
    const picked = new Set(
      SUCCESS_EFFECTS.map((_, index) => pickSuccessEffect(null, () => index / SUCCESS_EFFECTS.length))
    );
    expect([...picked]).toEqual([...SUCCESS_EFFECTS]);
  });

  test('never repeats the previous effect back-to-back across the random unit interval', () => {
    for (const previous of SUCCESS_EFFECTS) {
      for (let step = 0; step < 100; step++) {
        const result = pickSuccessEffect(previous, () => step / 100);
        expect(result).not.toBe(previous);
        expect(SUCCESS_EFFECTS).toContain(result);
      }
    }
  });

  test('handles edge-case random outputs safely without returning undefined', () => {
    for (const value of [-1, 0, 1, 2, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      const result = pickSuccessEffect(DEFAULT_SUCCESS_EFFECT, () => value);
      expect(SUCCESS_EFFECTS).toContain(result);
      expect(result).not.toBe(DEFAULT_SUCCESS_EFFECT);
    }
  });
});
