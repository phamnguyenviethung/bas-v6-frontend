import type { ConfessionFormViewModel } from '../types';
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MIN_CONTENT_LENGTH } from '../constants';
import { apiErrorMessage } from '../services/api-error.service';
import { submitConfession, type SubmitConfessionInput } from '../services/confessions.service';
import { cacheSubmittedConfession } from '../queries/mine-query';
import { useAttachments } from './use-attachments';
import { useVisitorIdentity } from './use-visitor-identity';

export function useConfessionForm(): ConfessionFormViewModel {
  const [content, setContent] = useState('');
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const contentInput = useRef<HTMLTextAreaElement>(null);
  const controller = useRef<AbortController | null>(null);
  const submitting = useRef(false);
  const identity = useVisitorIdentity();
  const attachments = useAttachments();
  const queryClient = useQueryClient();

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (sent) successHeading.current?.focus();
  }, [sent]);

  const submission = useMutation({
    retry: false,
    mutationFn: (input: SubmitConfessionInput) => submitConfession(input),
    onSuccess: (confession, input) => {
      cacheSubmittedConfession(queryClient, input.visitorId, confession);
      setContent('');
      setTouched(false);
      attachments.clear();
      setSent(true);
    },
    onSettled: () => {
      submitting.current = false;
    }
  });

  const length = content.trim().length;
  const canSubmit =
    length >= MIN_CONTENT_LENGTH &&
    Boolean(identity.visitorId) &&
    !submission.isPending &&
    !attachments.isChecking &&
    !attachments.hasInvalidFiles;

  function submit() {
    if (!canSubmit || !identity.visitorId || submitting.current) return;
    submitting.current = true;
    controller.current = new AbortController();
    submission.mutate({
      content,
      visitorId: identity.visitorId,
      attachments: attachments.items,
      signal: controller.current.signal,
      onAttachmentChange: attachments.update,
      onUploadsInvalidated: attachments.invalidateUploads
    });
  }

  function changeContent(value: string) {
    setContent(value);
    if (submission.isError) submission.reset();
  }

  function writeAnother() {
    setSent(false);
    submission.reset();
    requestAnimationFrame(() => contentInput.current?.focus());
  }

  return {
    content,
    length,
    remainingCharacters: Math.max(0, MIN_CONTENT_LENGTH - length),
    tooShort: touched && content.length > 0 && length < MIN_CONTENT_LENGTH,
    minLength: MIN_CONTENT_LENGTH,
    sent,
    isPending: submission.isPending,
    errorMessage: submission.isError ? apiErrorMessage(submission.error) : undefined,
    canSubmit,
    contentInput,
    successHeading,
    identity,
    attachments,
    changeContent,
    blurContent: () => setTouched(true),
    submit,
    writeAnother
  };
}
