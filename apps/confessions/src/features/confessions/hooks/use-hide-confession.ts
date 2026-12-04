import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { removeMineConfession } from '../queries/mine-query';
import { hideErrorMessage, hideMine } from '../services/confessions.service';

export type HideConfessionModel = {
  open: boolean;
  pending: boolean;
  errorMessage?: string;
  onOpenChange: (open: boolean) => void;
  confirm: () => void;
};

export function useHideConfession(id: string): HideConfessionModel {
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: () => hideMine(id),
    onSuccess: () => {
      setOpen(false);
      removeMineConfession(client, id);
    }
  });

  return {
    open,
    pending: mutation.isPending,
    errorMessage: mutation.isError ? hideErrorMessage(mutation.error) : undefined,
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
