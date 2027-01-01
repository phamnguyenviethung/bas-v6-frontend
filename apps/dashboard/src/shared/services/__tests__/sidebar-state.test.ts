import { expect, test } from 'bun:test';
import {
  isEditableShortcutTarget,
  parseSidebarPreference,
  resolveSidebarCollapsed
} from '../sidebar-state';

test('parseSidebarPreference only accepts expanded or collapsed', () => {
  expect(parseSidebarPreference('expanded')).toBe('expanded');
  expect(parseSidebarPreference('collapsed')).toBe('collapsed');
  expect(parseSidebarPreference('other')).toBeNull();
  expect(parseSidebarPreference(null)).toBeNull();
});

test('resolveSidebarCollapsed adapts across mobile, compact desktop, and wide desktop', () => {
  expect(resolveSidebarCollapsed({ viewportWidth: 390, storedPreference: 'collapsed', compactOverride: true })).toBe(
    false
  );
  expect(resolveSidebarCollapsed({ viewportWidth: 900, storedPreference: 'collapsed', compactOverride: true })).toBe(
    false
  );

  expect(resolveSidebarCollapsed({ viewportWidth: 1100, storedPreference: 'expanded', compactOverride: null })).toBe(
    true
  );
  expect(resolveSidebarCollapsed({ viewportWidth: 1100, storedPreference: 'expanded', compactOverride: false })).toBe(
    false
  );

  expect(resolveSidebarCollapsed({ viewportWidth: 1440, storedPreference: null, compactOverride: true })).toBe(false);
  expect(resolveSidebarCollapsed({ viewportWidth: 1440, storedPreference: 'expanded', compactOverride: true })).toBe(
    false
  );
  expect(resolveSidebarCollapsed({ viewportWidth: 1440, storedPreference: 'collapsed', compactOverride: false })).toBe(
    true
  );
});

test('isEditableShortcutTarget protects inputs, textareas, and Tiptap editors from Cmd/Ctrl+B', () => {
  const prevElement = globalThis.Element;
  const prevHtmlElement = globalThis.HTMLElement;

  class MockElement {
    constructor(
      private selectorMatch: string | null,
      public isContentEditable = false
    ) {}
    closest(selector: string) {
      return this.selectorMatch && selector.includes(this.selectorMatch) ? this : null;
    }
  }

  (globalThis as unknown as { Element: unknown }).Element = MockElement;
  (globalThis as unknown as { HTMLElement: unknown }).HTMLElement = MockElement;

  try {
    expect(isEditableShortcutTarget(null)).toBe(false);
    expect(isEditableShortcutTarget(new MockElement(null))).toBe(false);
    expect(isEditableShortcutTarget(new MockElement('input'))).toBe(true);
    expect(isEditableShortcutTarget(new MockElement('textarea'))).toBe(true);
    expect(isEditableShortcutTarget(new MockElement('.ProseMirror'))).toBe(true);
    expect(isEditableShortcutTarget(new MockElement(null, true))).toBe(true);
  } finally {
    (globalThis as unknown as { Element: unknown }).Element = prevElement;
    (globalThis as unknown as { HTMLElement: unknown }).HTMLElement = prevHtmlElement;
  }
});
