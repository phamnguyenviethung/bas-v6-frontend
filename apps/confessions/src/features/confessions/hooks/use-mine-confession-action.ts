import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { removeMineConfession } from '../queries/mine-query';
import { cancelMine, hideMine, mineActionErrorMessage } from '../services/confessions.service';

export type MineConfessionActionModel = {
  open: boolean;
  pending: boolean;
  errorMessage?: string;
  onOpenChange: (open: boolean) => void;
  confirm: () => void;
};

const actions = { hide: hideMine, cancel: cancelMine } as const;
export type MineConfessionAction = keyof typeof actions;

export function useMineConfessionAction(id: string, action: MineConfessionAction): MineConfessionActionModel {
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: () => actions[action](id),
    onSuccess: () => {
      setOpen(false);
      removeMineConfession(client, id);
    }
  });

  return {
    open,
    pending: mutation.isPending,
    errorMessage: mutation.isError ? mineActionErrorMessage(mutation.error) : undefined,
    onOpenChange: (next) => {
      if (mutation.isPending) return;
      setOpen(next);
      if (!next) mutation.reset();
    },
    confirm: () => {
      if (!mutation.isPending) mutation.mutate();
    }
  };
}
