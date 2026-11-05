import {
  putApiAdminConfessionsByIdCategories,
  postApiAdminConfessionsByIdClassificationRetry
} from '@bas/api/dashboard';
import type { ModerationConfession } from '../types';
export const classificationPending = (item?: Pick<ModerationConfession, 'classification'>) =>
  item?.classification?.status === 'pending' || item?.classification?.status === 'processing';
export const saveConfessionCategories = (input: { id: string; categoryIds: string[] }) =>
  putApiAdminConfessionsByIdCategories(encodeURIComponent(input.id), { categoryIds: input.categoryIds });
export const requestClassification = (id: string) =>
  postApiAdminConfessionsByIdClassificationRetry(encodeURIComponent(id));
export function toggleCategoryId(current: string[], id: string, checked: boolean) {
  return checked ? [...new Set([...current, id])] : current.filter((value) => value !== id);
}
