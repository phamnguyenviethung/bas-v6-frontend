import type { DashboardUser } from '@/shared/types';
import type { WelcomeGreeting } from '../types';

export const welcomeGreetings: readonly WelcomeGreeting[] = [
  { lang: 'vi', language: 'Tiếng Việt', text: 'Xin chào' },
  { lang: 'en', language: 'English', text: 'Hello' },
  { lang: 'ja', language: '日本語', text: 'こんにちは' },
  { lang: 'ko', language: '한국어', text: '안녕하세요' },
  { lang: 'zh', language: '中文', text: '你好' },
  { lang: 'fr', language: 'Français', text: 'Bonjour' },
  { lang: 'es', language: 'Español', text: '¡Hola' },
  { lang: 'de', language: 'Deutsch', text: 'Hallo' },
  { lang: 'it', language: 'Italiano', text: 'Ciao' },
  { lang: 'pt', language: 'Português', text: 'Olá' },
  { lang: 'ru', language: 'Русский', text: 'Привет' },
  { lang: 'th', language: 'ภาษาไทย', text: 'สวัสดี' },
  { lang: 'hi', language: 'हिन्दी', text: 'नमस्ते' },
  { lang: 'ar', language: 'العربية', text: 'مرحباً', dir: 'rtl' },
  { lang: 'id', language: 'Bahasa Indonesia', text: 'Halo' },
  { lang: 'tr', language: 'Türkçe', text: 'Merhaba' },
  { lang: 'el', language: 'Ελληνικά', text: 'Γεια σου' },
  { lang: 'sv', language: 'Svenska', text: 'Hej' },
  { lang: 'sw', language: 'Kiswahili', text: 'Jambo' },
  { lang: 'haw', language: 'ʻŌlelo Hawaiʻi', text: 'Aloha' }
];

export const welcomeLines = [
  'Hôm nay lại có thêm vài dòng tâm sự đang chờ bạn.',
  'Mỗi bài duyệt xong là thêm một người được lắng nghe.',
  'Pha cho mình ly nước, rồi mình cùng đọc nhé.',
  'Cảm ơn bạn vì đã giữ cho góc nhỏ này luôn dễ thương.',
  'Chút nhẹ nhàng, chút tinh tế, bài nào cũng xứng đáng được đọc kỹ.',
  'Hàng chờ đang đợi bạn, không gấp, cứ từ từ thôi.'
];

const STORAGE_KEY = 'bas:dashboard:welcome-lang';

export function welcomeName(user: Pick<DashboardUser, 'name' | 'profile'>) {
  return user.profile.nickname?.trim() || user.name;
}

export function pickWelcome(random: () => number = Math.random, previousLang?: string | null) {
  const pool = welcomeGreetings.filter((greeting) => greeting.lang !== previousLang);
  const pick = <T>(items: readonly T[]) => items[Math.min(items.length - 1, Math.floor(random() * items.length))]!;
  return { greeting: pick(pool), line: pick(welcomeLines) };
}

export function previousWelcomeLang(storage: Pick<Storage, 'getItem'> | undefined = safeStorage()) {
  try {
    return storage?.getItem(STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
}

export function rememberWelcomeLang(lang: string, storage: Pick<Storage, 'setItem'> | undefined = safeStorage()) {
  try {
    storage?.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable: repeating a greeting is harmless */
  }
}

function safeStorage() {
  try {
    return typeof window === 'undefined' ? undefined : window.sessionStorage;
  } catch {
    return undefined;
  }
}
