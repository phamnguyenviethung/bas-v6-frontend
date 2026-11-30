import {
  getApiAdminConfessionCategories,
  postApiAdminConfessionCategories,
  patchApiAdminConfessionCategoriesById,
  deleteApiAdminConfessionCategoriesById
} from '@bas/api/dashboard';
import type { CategoryValues } from '../types';
export class CategoryValidationError extends Error {
  constructor(
    public field: 'name' | 'description',
    message: string
  ) {
    super(message);
  }
}
export function categoryPayload(values: CategoryValues) {
  const name = values.name.trim();
  const description = values.description.trim();
  if (!name || name.length > 200) throw new CategoryValidationError('name', 'Tên danh mục cần từ 1 đến 200 ký tự.');
  if (description.length > 2000) throw new CategoryValidationError('description', 'Mô tả tối đa 2.000 ký tự.');
  return { name, description: description || null, isActive: values.isActive };
}
export const loadCategories = async (signal?: AbortSignal) =>
  (await getApiAdminConfessionCategories(undefined, signal)).categories;
export const saveCategory = ({ id, values }: { id?: string; values: CategoryValues }) => {
  const payload = categoryPayload(values);
  return id
    ? patchApiAdminConfessionCategoriesById(encodeURIComponent(id), payload)
    : postApiAdminConfessionCategories(payload);
};
export const toggleCategory = ({ id, isActive }: { id: string; isActive: boolean }) =>
  patchApiAdminConfessionCategoriesById(encodeURIComponent(id), { isActive });
export const removeCategory = (id: string) => deleteApiAdminConfessionCategoriesById(encodeURIComponent(id));
