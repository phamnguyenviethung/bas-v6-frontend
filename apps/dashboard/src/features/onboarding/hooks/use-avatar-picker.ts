import { useState } from 'react';
import { avatarStyles } from '@/shared/config/avatar-catalog';
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
export function useAvatarPicker() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('Tất cả');
  const [limit, setLimit] = useState(12);
  const filtered = avatarStyles.filter(
    (item) => (group === 'Tất cả' || item.group === group) && normalize(item.label).includes(normalize(search.trim()))
  );
  return {
    open,
    setOpen,
    search,
    group,
    setSearch: (value: string) => {
      setSearch(value);
      setLimit(12);
    },
    setGroup: (value: string) => {
      if (value) {
        setGroup(value);
        setLimit(12);
      }
    },
    items: filtered.slice(0, limit),
    hasMore: limit < filtered.length,
    count: filtered.length,
    showMore: () => setLimit((value) => value + 12)
  };
}
