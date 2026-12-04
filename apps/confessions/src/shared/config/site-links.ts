/** Validate a public external URL so non-HTTP schemes can never enter an anchor href. */
export function normalizeWorkspaceUrl(raw?: string | null): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function readClientWorkspaceUrl(): string | null {
  return normalizeWorkspaceUrl(import.meta.env.VITE_WORKSPACE_URL);
}
