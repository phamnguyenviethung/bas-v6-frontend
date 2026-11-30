import { expect, test } from 'bun:test';
import { classificationPending, toggleCategoryId } from '../classification.service';
import { classificationLabels } from '../../classification.constants';
test('multi-category selection supports clear and never duplicates an ID', () => {
  expect(toggleCategoryId(['a'], 'a', true)).toEqual(['a']);
  expect(toggleCategoryId(['a'], 'b', true)).toEqual(['a', 'b']);
  expect(toggleCategoryId(['a'], 'a', false)).toEqual([]);
});
test('only active classification tasks need polling and all states have Vietnamese labels', () => {
  expect(classificationPending(undefined)).toBe(false);
  for (const status of ['unclassified', 'pending', 'processing', 'completed', 'failed', 'skipped', 'manual'] as const) {
    const classification = { status, source: null, attempts: 0, model: null, error: null, completedAt: null };
    expect(classificationPending({ classification })).toBe(['pending', 'processing'].includes(status));
    expect(classificationLabels[status]).toBeTruthy();
  }
});
