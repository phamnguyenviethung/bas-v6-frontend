export const profileNumber = (value: number) => value.toLocaleString('vi-VN');
export const profileDate = (value: string) =>
  new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh'
  }).format(new Date(value));
export const chartDate = (value: string) => value.slice(8, 10) + '/' + value.slice(5, 7);
