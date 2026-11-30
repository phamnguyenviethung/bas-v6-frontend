import { postApiAdminConfessionsByIdAiHighlight } from '@bas/api/dashboard';
import { formatDateTime } from '@bas/utils';
import type { AiHighlight, AiHighlightResult, ContentSegment } from '../types';

export const requestAiHighlight = (id: string) => postApiAdminConfessionsByIdAiHighlight(encodeURIComponent(id));

/** A saved result and a freshly generated one can both exist; the newer one wins. */
export function latestHighlight(saved?: AiHighlightResult | null, fresh?: AiHighlightResult | null) {
  if (!saved || !fresh) return saved ?? fresh ?? undefined;
  return Date.parse(fresh.updatedAt) >= Date.parse(saved.updatedAt) ? fresh : saved;
}

export function highlightUpdatedLabel(result: Pick<AiHighlightResult, 'updatedAt' | 'updatedBy'>) {
  const time = formatDateTime(result.updatedAt);
  return result.updatedBy ? `${result.updatedBy} · ${time}` : time;
}

export const highlightLabels: Record<AiHighlight['kind'], string> = {
  sensitive: 'Nhạy cảm / vi phạm',
  key: 'Ý chính'
};

export const highlightColors: Record<AiHighlight['kind'], string> = {
  sensitive: 'rgba(248, 113, 113, 0.55)',
  key: 'rgba(250, 204, 21, 0.5)'
};

export function splitContent(content: string, highlights: AiHighlight[]): ContentSegment[] {
  const ranges: { start: number; end: number; highlight: AiHighlight }[] = [];
  for (const highlight of highlights) {
    const start = highlight.text ? content.indexOf(highlight.text) : -1;
    if (start < 0) continue;
    const end = start + highlight.text.length;
    if (ranges.some((range) => start < range.end && end > range.start)) continue;
    ranges.push({ start, end, highlight });
  }
  ranges.sort((a, b) => a.start - b.start);
  const segments: ContentSegment[] = [];
  let cursor = 0;
  for (const { start, end, highlight } of ranges) {
    if (start > cursor) segments.push({ text: content.slice(cursor, start) });
    segments.push({ text: content.slice(start, end), highlight });
    cursor = end;
  }
  if (cursor < content.length) segments.push({ text: content.slice(cursor) });
  return segments.length ? segments : [{ text: content }];
}
