import { getApiFaqs } from '@bas/api/confessions';
import { isBasicRichTextDocument, type BasicRichTextDocument } from '@bas/utils';
export type PublicFaq = { id: string; question: string; answer: BasicRichTextDocument };
export type PublicFaqs = { items: PublicFaq[] };
export function parsePublicFaqs(value: unknown): PublicFaqs {
  if (!value || typeof value !== 'object' || !('items' in value) || !Array.isArray(value.items))
    throw new Error('FAQ unavailable');
  const ids = new Set<string>();
  const items = value.items.map((item: unknown): PublicFaq => {
    if (
      !item ||
      typeof item !== 'object' ||
      !('id' in item) ||
      typeof item.id !== 'string' ||
      ids.has(item.id) ||
      !('question' in item) ||
      typeof item.question !== 'string' ||
      !('answer' in item) ||
      !isBasicRichTextDocument(item.answer)
    )
      throw new Error('FAQ unavailable');
    ids.add(item.id);
    return { id: item.id, question: item.question, answer: item.answer };
  });
  return { items };
}
export async function loadPublicFaqs(signal?: AbortSignal) {
  return parsePublicFaqs(await getApiFaqs(signal));
}
