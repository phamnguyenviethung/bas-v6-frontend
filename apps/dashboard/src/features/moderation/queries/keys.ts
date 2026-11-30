export const moderationKey = (userId: string) => ['moderation', userId] as const;
export const aiHighlightKey = (id: string) => ['moderation', 'ai-highlight', id] as const;
