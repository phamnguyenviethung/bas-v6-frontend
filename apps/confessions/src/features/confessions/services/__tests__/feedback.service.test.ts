import { describe, expect, mock, test } from 'bun:test';
import type { PublicFeedback } from '@bas/api/confessions';
import { FEEDBACK_MESSAGE_MAX } from '../../constants';
import { feedbackErrorMessage, submitFeedback, type FeedbackDependencies } from '../feedback.service';

const saved: PublicFeedback = {
  id: 'fb-1',
  rating: 5,
  message: 'Tuyệt vời',
  createdAt: '2026-12-07T10:00:00.000Z'
};

function makeDeps(createImpl?: FeedbackDependencies['create']): FeedbackDependencies {
  return {
    create: createImpl ?? mock(async () => saved)
  };
}

describe('feedback service', () => {
  test('submits rating without message when message is blank', async () => {
    const deps = makeDeps();
    const signal = new AbortController().signal;

    await expect(submitFeedback({ rating: 5, message: '   \n  ', signal }, deps)).resolves.toEqual(saved);
    expect(deps.create).toHaveBeenCalledWith({ rating: 5 }, signal);
  });

  test('trims non-empty message before calling API', async () => {
    const deps = makeDeps();

    await submitFeedback({ rating: 4, message: '  Giao diện dễ dùng  ' }, deps);
    expect(deps.create).toHaveBeenCalledWith({ rating: 4, message: 'Giao diện dễ dùng' }, undefined);
  });

  test('rejects invalid star rating and overlong message before calling API', async () => {
    const deps = makeDeps();

    await expect(submitFeedback({ rating: 0 }, deps)).rejects.toThrow('1 đến 5');
    await expect(submitFeedback({ rating: 6 }, deps)).rejects.toThrow('1 đến 5');
    await expect(submitFeedback({ rating: 4.5 }, deps)).rejects.toThrow('1 đến 5');
    await expect(submitFeedback({ rating: 5, message: 'a'.repeat(FEEDBACK_MESSAGE_MAX + 1) }, deps)).rejects.toThrow(
      '1.000'
    );
    expect(deps.create).not.toHaveBeenCalled();
  });

  test('maps HTTP statuses and local errors to Vietnamese messages', () => {
    expect(feedbackErrorMessage({ response: { status: 429 } })).toContain('nhiều lần');
    expect(feedbackErrorMessage({ response: { status: 422 } })).toContain('chưa hợp lệ');
    expect(feedbackErrorMessage({ response: { status: 503 } })).toContain('Chưa lưu được góp ý');
    expect(feedbackErrorMessage(new Error('Vui lòng chọn số sao từ 1 đến 5.'))).toBe(
      'Vui lòng chọn số sao từ 1 đến 5.'
    );
    expect(feedbackErrorMessage({ response: { status: 404 } })).toContain('Chưa kết nối được dịch vụ');
  });
});
