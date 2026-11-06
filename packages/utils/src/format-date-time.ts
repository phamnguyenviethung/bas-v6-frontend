const TIME_ZONE = 'Asia/Ho_Chi_Minh';
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIME_ZONE,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
});

function parts(value: string | Date) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, value])) as Record<
    'day' | 'month' | 'year' | 'hour' | 'minute',
    string
  >;
}

/** dd/mm/yyyy in Asia/Ho_Chi_Minh. */
export function formatDate(value: string | Date): string {
  const p = parts(value);
  return p ? `${p.day}/${p.month}/${p.year}` : '—';
}

/** dd/mm/yyyy HH:mm (24-hour) in Asia/Ho_Chi_Minh. */
export function formatDateTime(value: string | Date): string {
  const p = parts(value);
  return p ? `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute}` : '—';
}
