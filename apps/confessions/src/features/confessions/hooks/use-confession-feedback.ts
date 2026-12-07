import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FEEDBACK_MESSAGE_MAX } from '../constants';
import { feedbackErrorMessage, submitFeedback, type SubmitFeedbackInput } from '../services/feedback.service';
import type { ConfessionFeedbackViewModel } from '../types';

export type ConfessionFeedbackController = ConfessionFeedbackViewModel & {
  reset: () => void;
};

export function useConfessionFeedback(): ConfessionFeedbackController {
  const [rating, setRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [submittedRating, setSubmittedRating] = useState<number | null>(null);
  const controller = useRef<AbortController | null>(null);
  const submitting = useRef(false);

  useEffect(() => () => controller.current?.abort(), []);

  const mutation = useMutation({
    retry: false,
    mutationFn: (input: SubmitFeedbackInput) => submitFeedback(input),
    onSuccess: (saved) => {
      setSubmittedRating(saved.rating);
      setMessage('');
    },
    onSettled: () => {
      submitting.current = false;
    }
  });

  function selectRating(nextRating: number) {
    setRating(nextRating);
    if (mutation.isError) mutation.reset();
  }

  function changeMessage(value: string) {
    setMessage(value.slice(0, FEEDBACK_MESSAGE_MAX));
    if (mutation.isError) mutation.reset();
  }

  function submit() {
    if (rating === null || submitting.current || mutation.isPending || submittedRating !== null) return;
    submitting.current = true;
    controller.current?.abort();
    controller.current = new AbortController();
    mutation.mutate({
      rating,
      message,
      signal: controller.current.signal
    });
  }

  function reset() {
    controller.current?.abort();
    submitting.current = false;
    setRating(null);
    setHoveredRating(null);
    setMessage('');
    setSubmittedRating(null);
    mutation.reset();
  }

  return {
    rating,
    hoveredRating,
    message,
    maxLength: FEEDBACK_MESSAGE_MAX,
    submitted: submittedRating !== null,
    submittedRating,
    isPending: mutation.isPending,
    errorMessage: mutation.isError ? feedbackErrorMessage(mutation.error) : undefined,
    canSubmit: rating !== null && !mutation.isPending && submittedRating === null,
    selectRating,
    hoverRating: setHoveredRating,
    changeMessage,
    submit,
    reset
  };
}
