export function adjacentItemId<T extends { id: string }>(
  items: readonly T[],
  activeId: string | undefined,
  direction: -1 | 1
) {
  const index = items.findIndex((item) => item.id === activeId);
  if (index < 0) return undefined;
  return items[index + direction]?.id ?? activeId;
}
