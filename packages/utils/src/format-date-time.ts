export function formatDateTime(value: string | Date, locale = 'vi-VN', timeZone = 'Asia/Ho_Chi_Minh'): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short', timeZone }).format(date);
}
