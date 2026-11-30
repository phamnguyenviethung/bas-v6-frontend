import { postApiStaffImport } from '@bas/api/dashboard';
import { DashboardApiError } from '@/shared/services/error-message';
export function parseStaffEmails(input: string) {
  const entries = input
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map((email) => email.toLowerCase());
  const emails = [...new Set(entries)];
  const invalid = emails.filter((email) => email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  const error = !emails.length
    ? 'Nhập ít nhất một email.'
    : emails.length > 100
      ? 'Mỗi lần import tối đa 100 email.'
      : invalid.length
        ? `Email chưa hợp lệ: ${invalid.slice(0, 3).join(', ')}${invalid.length > 3 ? '…' : ''}`
        : undefined;
  return { emails, duplicates: entries.length - emails.length, error };
}
export function importStaffEmails(input: string) {
  const parsed = parseStaffEmails(input);
  if (parsed.error) throw new DashboardApiError(422, parsed.error);
  return postApiStaffImport({ emails: parsed.emails });
}
