import {
  getApiAdminConfessionCategories,
  postApiAdminConfessionCategories,
  patchApiAdminConfessionCategoriesById,
  deleteApiAdminConfessionCategoriesById
} from '@bas/api/dashboard';
import { getCategoryIconEntry } from '../category-icons';
import { CATEGORY_STYLE_OPTIONS, normalizeHexColor } from '../category-styles';
import type { CategoryFieldError, CategoryStyle, CategoryValues } from '../types';

export class CategoryValidationError extends Error {
  constructor(
    public field: CategoryFieldError['field'],
    message: string
  ) {
    super(message);
  }
}

export function categoryPayload(values: CategoryValues) {
  const name = values.name.trim();
  const description = values.description.trim();
  const rawIcon = values.icon?.trim() || null;
  const rawColor = values.color?.trim() || null;
  const style: CategoryStyle | null = values.style ?? null;

  if (!name || name.length > 200) throw new CategoryValidationError('name', 'Tên danh mục cần từ 1 đến 200 ký tự.');
  if (description.length > 2000) throw new CategoryValidationError('description', 'Mô tả tối đa 2.000 ký tự.');
  if (rawIcon && !getCategoryIconEntry(rawIcon))
    throw new CategoryValidationError('icon', 'Biểu tượng danh mục không hợp lệ.');
  const color = rawColor ? normalizeHexColor(rawColor) : null;
  if (rawColor && !color) throw new CategoryValidationError('color', 'Mã màu phải đúng định dạng hex #RRGGBB.');
  if (style && !CATEGORY_STYLE_OPTIONS.some((option) => option.value === style))
    throw new CategoryValidationError('style', 'Kiểu hiển thị danh mục không hợp lệ.');

  return {
    name,
    description: description || null,
    icon: rawIcon,
    color,
    style,
    isActive: values.isActive
  };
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
