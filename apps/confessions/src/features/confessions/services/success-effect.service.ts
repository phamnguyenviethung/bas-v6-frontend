import type { SuccessEffectId } from '../types';

export const SUCCESS_EFFECTS: readonly SuccessEffectId[] = [
  'ripple-bloom',
  'paper-plane',
  'soft-confetti',
  'envelope-seal',
  'starlight-arc',
  'petal-drift'
];

export const DEFAULT_SUCCESS_EFFECT: SuccessEffectId = 'ripple-bloom';

export function pickSuccessEffect(
  previous?: SuccessEffectId | null,
  random: () => number = Math.random
): SuccessEffectId {
  const candidates = previous ? SUCCESS_EFFECTS.filter((effect) => effect !== previous) : SUCCESS_EFFECTS;
  const raw = random();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999999) : 0;
  return candidates[Math.floor(clamped * candidates.length)] ?? DEFAULT_SUCCESS_EFFECT;
}
