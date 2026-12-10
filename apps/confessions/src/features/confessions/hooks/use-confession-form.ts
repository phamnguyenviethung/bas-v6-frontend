import type { ConfessionFormViewModel } from '../types';
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCopyText } from '@bas/ui/hooks/use-copy-text';
import { MIN_CONTENT_LENGTH } from '../constants';
import { apiErrorMessage } from '../services/api-error.service';
import { submitConfession, type SubmitConfessionInput } from '../services/confessions.service';
import { cacheSubmittedConfession } from '../queries/mine-query';
import { useAttachments } from './use-attachments';
import { useConfessionFeedback } from './use-confession-feedback';
import { useVisitorIdentity } from './use-visitor-identity';

export function useConfessionForm(): ConfessionFormViewModel {
  const [content, setContent] = useState('');
  const [touched, setTouched] = useState(false);
  const [saveToMine, setSaveToMine] = useState(true);
  const [savedToMine, setSavedToMine] = useState(true);
  const [sent, setSent] = useState(false);
  const [sentConfessionId, setSentConfessionId] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const contentInput = useRef<HTMLTextAreaElement>(null);
  const controller = useRef<AbortController | null>(null);
  const submitting = useRef(false);
  const identity = useVisitorIdentity(saveToMine);
  const attachments = useAttachments();
  const feedbackController = useConfessionFeedback();
  const clipboard = useCopyText(sentConfessionId ?? '');
  const queryClient = useQueryClient();

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (!sent) return;
    const card = cardRef.current;
    if (card) {
      const { top } = card.getBoundingClientRect();
      if (top < 84 || top > window.innerHeight * 0.65) {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    }
    successHeading.current?.focus({ preventScroll: true });
  }, [sent]);

  const submission = useMutation({
    retry: false,
    mutationFn: (input: SubmitConfessionInput) => submitConfession(input),
    onSuccess: (confession, input) => {
      const wasSavedToMine = Boolean(input.saveToMine);
      if (wasSavedToMine) cacheSubmittedConfession(queryClient, confession);
      setSavedToMine(wasSavedToMine);
      setSentConfessionId(confession.id ?? null);
      setContent('');
      setTouched(false);
      attachments.clear();
      feedbackController.reset();
      setSent(true);
    },
    onSettled: () => {
      submitting.current = false;
    }
  });

  const length = content.trim().length;
  const canSubmit =
    length >= MIN_CONTENT_LENGTH &&
    (!saveToMine || identity.status === 'ready') &&
    !submission.isPending &&
    !attachments.isChecking &&
    !attachments.hasInvalidFiles;

  function submit() {
    if (!canSubmit || submitting.current) return;
    submitting.current = true;
    controller.current = new AbortController();
    submission.mutate({
      content,
      saveToMine,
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

  function changeSaveToMine(value: boolean) {
    setSaveToMine(value);
    if (submission.isError) submission.reset();
  }

  function writeAnother() {
    setSentConfessionId(null);
    feedbackController.reset();
    setSent(false);
    submission.reset();
    requestAnimationFrame(() => contentInput.current?.focus());
  }

  const { reset: _resetFeedback, ...feedback } = feedbackController;
  const sentReceipt = sentConfessionId
    ? {
        id: sentConfessionId,
        shortId: sentConfessionId.slice(0, 8),
        copied: clipboard.copied,
        copyError: clipboard.copyError,
        copy: () => {
          void clipboard.copy();
        }
      }
    : null;

  return {
    content,
    length,
    remainingCharacters: Math.max(0, MIN_CONTENT_LENGTH - length),
    tooShort: touched && content.length > 0 && length < MIN_CONTENT_LENGTH,
    minLength: MIN_CONTENT_LENGTH,
    saveToMine,
    savedToMine,
    sent,
    sentReceipt,
    isPending: submission.isPending,
    errorMessage: submission.isError ? apiErrorMessage(submission.error) : undefined,
    canSubmit,
    cardRef,
    contentInput,
    successHeading,
    identity,
    attachments,
    feedback,
    changeContent,
    changeSaveToMine,
    blurContent: () => setTouched(true),
    submit,
    writeAnother
  };
}
