import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage } from '@/shared/services/error-message';
import { importStaffEmails, parseStaffEmails } from '../services/staff-import.service';
import type { StaffImportModel } from '../types';
export function useStaffImport(userId: string): StaffImportModel {
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const parsed = parseStaffEmails(input);
  const mutation = useMutation({
    mutationFn: importStaffEmails,
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['staff', userId] });
    }
  });
  return {
    open,
    show: () => {
      setInput('');
      setSubmitted(false);
      mutation.reset();
      setOpen(true);
    },
    close: () => {
      if (!mutation.isPending) setOpen(false);
    },
    input,
    setInput: (value) => {
      if (!mutation.isPending) {
        setInput(value);
        setSubmitted(false);
        mutation.reset();
      }
    },
    count: parsed.emails.length,
    duplicates: parsed.duplicates,
    error: submitted ? parsed.error : undefined,
    pending: mutation.isPending,
    saveError: mutation.isError ? dashboardErrorMessage(mutation.error) : undefined,
    result: mutation.data,
    submit: () => {
      setSubmitted(true);
      if (!parsed.error && !mutation.isPending) mutation.mutate(input);
    }
  };
}
