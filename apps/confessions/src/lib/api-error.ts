export function apiStatus(error: unknown): number | undefined {
  if (
    error &&
    typeof error === 'object' &&
    'response' in error &&
    error.response &&
    typeof error.response === 'object' &&
    'status' in error.response &&
    typeof error.response.status === 'number'
  )
    return error.response.status;
  return undefined;
}
export function apiErrorMessage(error: unknown) {
  const status = apiStatus(error);
  if (status === 429)
    return 'Bạn đã gửi khá nhiều lời nhắn. Hãy đợi một chút rồi thử lại. Nội dung và tệp của bạn vẫn ở đây.';
  if (status === 422) return 'Nội dung hoặc tệp đính kèm chưa hợp lệ. Hãy kiểm tra rồi thử lại nhé.';
  if (status && status >= 500)
    return 'Dịch vụ đang gặp gián đoạn. Bạn thử lại sau một chút nhé. Nội dung và tệp vẫn được giữ lại.';
  if (error instanceof Error && !('response' in error) && error.message && error.name !== 'AxiosError')
    return error.message;
  return 'Chưa kết nối được dịch vụ. Bạn kiểm tra kết nối rồi thử lại nhé.';
}
