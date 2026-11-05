import { createFileRoute } from '@tanstack/react-router';
import { CategoriesPage } from '@/features/categories';
export const Route = createFileRoute('/categories')({
  head: () => ({ meta: [{ title: 'Danh mục CFS — BAS Workspace' }] }),
  component: CategoriesPage
});
