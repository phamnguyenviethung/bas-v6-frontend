export async function copyText(text: string, write?: (text: string) => Promise<void>): Promise<void> {
  if (write) return write(text);
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) throw new Error('Clipboard is unavailable');
  await navigator.clipboard.writeText(text);
}
