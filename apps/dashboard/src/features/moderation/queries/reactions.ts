import type { InfiniteData, QueryClient } from '@tanstack/react-query';
import type { ModerationPage } from '../types';
import type { ReactionSummary } from '../reactions';

type Reactable = { id: string; reactions: ReactionSummary };

const isPages = (data: unknown): data is InfiniteData<ModerationPage> =>
  typeof data === 'object' && data !== null && 'pages' in data;
const isReactable = (data: unknown): data is Reactable =>
  typeof data === 'object' && data !== null && 'id' in data && 'reactions' in data;

export function patchCachedReactions(
  client: QueryClient,
  prefix: readonly unknown[],
  id: string,
  update: (summary: ReactionSummary) => ReactionSummary
) {
  const patch = <T extends Reactable>(item: T): T =>
    item.id === id ? { ...item, reactions: update(item.reactions) } : item;
  client.setQueriesData({ queryKey: prefix }, (data: unknown) => {
    if (isPages(data)) return { ...data, pages: data.pages.map((page) => ({ ...page, items: page.items.map(patch) })) };
    return isReactable(data) ? patch(data) : data;
  });
}
