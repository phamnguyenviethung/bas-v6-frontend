import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { categoriesKey, categoriesOptions } from '../queries/categories';
import { CategoryValidationError, removeCategory, saveCategory, toggleCategory } from '../services/categories.service';
import type { Category, CategoriesModel, CategoryValues } from '../types';
const empty: CategoryValues = {
  name: '',
  description: '',
  isActive: true,
  icon: null,
  color: null,
  style: null
};
export function useCategories(userId: string): CategoriesModel {
  const client = useQueryClient();
  const list = useQuery(categoriesOptions(userId));
  const [search, setSearch] = useState('');
  const [active, setActive] = useState('all');
  const [editing, setEditing] = useState<Category>();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(empty);
  const [deleting, setDeleting] = useState<Category>();
  const [notice, setNotice] = useState('');
  const refresh = async () => {
    await client.invalidateQueries({ queryKey: categoriesKey(userId) });
    await client.invalidateQueries({ queryKey: ['moderation', userId] });
  };
  const save = useMutation({
    mutationFn: saveCategory,
    onSuccess: async () => {
      setOpen(false);
      setNotice('Đã lưu danh mục.');
      await refresh();
    }
  });
  const toggle = useMutation({
    mutationFn: toggleCategory,
    onSuccess: async () => {
      setNotice('Đã cập nhật trạng thái danh mục.');
      await refresh();
    }
  });
  const remove = useMutation({
    mutationFn: removeCategory,
    onSuccess: async () => {
      setDeleting(undefined);
      setNotice('Đã xóa danh mục.');
      await refresh();
    }
  });
  const saving = save.isPending || toggle.isPending || remove.isPending;
  return {
    items: (list.data ?? []).filter(
      (item) =>
        item.name.toLocaleLowerCase('vi').includes(search.trim().toLocaleLowerCase('vi')) &&
        (active === 'all' || item.isActive === (active === 'true'))
    ),
    loading: list.isPending,
    refreshing: list.isFetching,
    error: list.isError ? dashboardErrorMessage(list.error) : undefined,
    notice,
    search,
    setSearch,
    active,
    setActive,
    refresh: () => {
      void refresh();
    },
    saving,
    edit: (category) => {
      setEditing(category);
      setValues(
        category
          ? {
              name: category.name,
              description: category.description ?? '',
              isActive: category.isActive,
              icon: category.icon ?? null,
              color: category.color ?? null,
              style: category.style ?? null
            }
          : empty
      );
      save.reset();
      setOpen(true);
    },
    toggle: (category) => {
      toggle.reset();
      toggle.mutate({ id: category.id, isActive: !category.isActive });
    },
    askDelete: (category) => {
      remove.reset();
      setDeleting(category);
    },
    deleting,
    cancelDelete: () => {
      if (!remove.isPending) setDeleting(undefined);
    },
    confirmDelete: () => {
      if (deleting && !saving) remove.mutate(deleting.id);
    },
    actionError: toggle.isError
      ? dashboardErrorMessage(toggle.error)
      : remove.isError
        ? dashboardErrorStatus(remove.error) === 409
          ? 'Danh mục đang được sử dụng. Hãy ngừng hoạt động thay vì xóa.'
          : dashboardErrorMessage(remove.error)
        : undefined,
    editor: {
      open,
      editing: Boolean(editing),
      values,
      setValues,
      close: () => {
        if (!save.isPending) setOpen(false);
      },
      saving: save.isPending,
      error:
        save.isError && !(save.error instanceof CategoryValidationError)
          ? dashboardErrorStatus(save.error) === 409
            ? 'Tên danh mục đã tồn tại. Hãy chọn tên khác.'
            : dashboardErrorMessage(save.error)
          : undefined,
      fieldError:
        save.error instanceof CategoryValidationError
          ? { field: save.error.field, message: save.error.message }
          : undefined,
      save: () => {
        if (!saving) save.mutate({ id: editing?.id, values });
      }
    }
  };
}
