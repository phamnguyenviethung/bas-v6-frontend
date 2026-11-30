import { formatDate } from '@bas/utils';
export const profileNumber = (value: number) => value.toLocaleString('vi-VN');
export const profileDate = (value: string) => formatDate(value);
export const chartDate = (value: string) => value.slice(8, 10) + '/' + value.slice(5, 7);
export const chartDay = (value: string) => value.slice(8, 10) + '/' + value.slice(5, 7) + '/' + value.slice(0, 4);
