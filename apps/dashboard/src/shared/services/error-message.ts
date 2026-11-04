import { getHttpStatus } from '@bas/utils';
export class DashboardApiError extends Error {
  constructor(
    public status: number,
    message = 'Request failed'
  ) {
    super(message);
  }
}
export function dashboardErrorStatus(error: unknown) {
  return error instanceof DashboardApiError ? error.status : getHttpStatus(error);
}
export function dashboardErrorMessage(error: unknown) {
  switch (dashboardErrorStatus(error)) {
    case 401:
      return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
    case 403:
      return 'Bạn không có quyền thực hiện thao tác này.';
    case 404:
      return 'Nội dung này không còn tồn tại. Hãy tải lại danh sách.';
    case 409:
      return 'Dữ liệu đã tồn tại hoặc vừa thay đổi. Vui lòng kiểm tra lại.';
    case 422:
    case 400:
      return 'Thông tin chưa hợp lệ. Vui lòng kiểm tra các trường bên dưới.';
    case 429:
      return 'Bạn thao tác quá nhanh. Hãy đợi một chút rồi thử lại.';
    default:
      return 'Chưa kết nối được dịch vụ. Vui lòng thử lại.';
  }
}
