import { postApiFeedback } from '@bas/api/confessions';
import { getHttpStatus } from '@bas/utils';
import { FEEDBACK_MESSAGE_MAX } from '../constants';

export type SubmitFeedbackInput = {
  rating: number;
  message?: string;
  signal?: AbortSignal;
};

export type FeedbackDependencies = {
  create: typeof postApiFeedback;
};

const defaultDependencies: FeedbackDependencies = {
  create: postApiFeedback
};

export function feedbackErrorMessage(error: unknown) {
  const status = getHttpStatus(error);
  if (status === 429) return 'Bạn đã gửi góp ý hơi nhiều lần. Hãy đợi một chút rồi thử lại nhé.';
  if (status === 422) return 'Đánh giá hoặc lời nhắn chưa hợp lệ. Hãy kiểm tra rồi thử lại nhé.';
  if (status && status >= 500) return 'Chưa lưu được góp ý lúc này. Bạn thử gửi lại sau một chút nhé.';
  if (error instanceof Error && !('response' in error) && error.message && error.name !== 'AxiosError') {
    return error.message;
  }
  return 'Chưa kết nối được dịch vụ. Bạn kiểm tra kết nối rồi thử lại nhé.';
}

export async function submitFeedback(input: SubmitFeedbackInput, dependencies = defaultDependencies) {
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    throw new Error('Vui lòng chọn số sao từ 1 đến 5.');
  }
  const trimmed = input.message?.trim() ?? '';
  if (trimmed.length > FEEDBACK_MESSAGE_MAX) {
    throw new Error('Lời nhắn góp ý tối đa 1.000 ký tự.');
  }

  return dependencies.create(
    trimmed ? { rating: input.rating, message: trimmed } : { rating: input.rating },
    input.signal
  );
}
