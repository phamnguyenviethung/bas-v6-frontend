import { queryOptions } from '@tanstack/react-query';
import { loadCategories } from '../services/categories.service';
export const categoriesKey = (userId: string) => ['dashboard', userId, 'confession-categories'] as const;
export const categoriesOptions = (userId: string) =>
  queryOptions({ queryKey: categoriesKey(userId), queryFn: ({ signal }) => loadCategories(signal) });
