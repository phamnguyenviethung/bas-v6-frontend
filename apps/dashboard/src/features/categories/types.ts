import type { GetApiAdminConfessionCategories200 } from '@bas/api/dashboard';
export type Category = GetApiAdminConfessionCategories200['categories'][number];
export type CategoryStyle = NonNullable<Category['style']>;
export type CategoryVisual = {
  id?: string;
  name: string;
  isActive?: boolean;
  icon?: string | null;
  color?: string | null;
  style?: CategoryStyle | null;
};
export type CategoryValues = {
  name: string;
  description: string;
  isActive: boolean;
  icon: string | null;
  color: string | null;
  style: CategoryStyle | null;
};
export type CategoryFieldError = {
  field: 'name' | 'description' | 'icon' | 'color' | 'style';
  message: string;
};
export type CategoryEditorModel = {
  open: boolean;
  editing: boolean;
  values: CategoryValues;
  setValues: (values: CategoryValues) => void;
  close: () => void;
  save: () => void;
  saving: boolean;
  error?: string;
  fieldError?: CategoryFieldError;
};
export type CategoriesModel = {
  items: Category[];
  loading: boolean;
  refreshing: boolean;
  error?: string;
  notice: string;
  search: string;
  setSearch: (search: string) => void;
  active: string;
  setActive: (value: string) => void;
  refresh: () => void;
  edit: (category?: Category) => void;
  toggle: (category: Category) => void;
  askDelete: (category: Category) => void;
  deleting?: Category;
  cancelDelete: () => void;
  confirmDelete: () => void;
  saving: boolean;
  actionError?: string;
  editor: CategoryEditorModel;
};
