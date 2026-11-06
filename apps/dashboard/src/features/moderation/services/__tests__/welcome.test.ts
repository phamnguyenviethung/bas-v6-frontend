import { expect, test } from 'bun:test';
import {
  pickWelcome,
  previousWelcomeLang,
  rememberWelcomeLang,
  welcomeGreetings,
  welcomeName
} from '../welcome.service';

test('nickname is preferred and the account name is the fallback', () => {
  const user = (nickname: string | null) => ({ name: 'Nguyễn Hưng', profile: { nickname } }) as never;
  expect(welcomeName(user('Hung'))).toBe('Hung');
  expect(welcomeName(user('  '))).toBe('Nguyễn Hưng');
  expect(welcomeName(user(null))).toBe('Nguyễn Hưng');
});

test('every greeting is unique and the random value selects across the whole list', () => {
  expect(new Set(welcomeGreetings.map((greeting) => greeting.lang)).size).toBe(welcomeGreetings.length);
  expect(pickWelcome(() => 0).greeting).toBe(welcomeGreetings[0]!);
  expect(pickWelcome(() => 0.999999).greeting).toBe(welcomeGreetings.at(-1)!);
});

test('the previous language is never repeated', () => {
  for (const { lang } of welcomeGreetings)
    for (const value of [0, 0.5, 0.999999]) expect(pickWelcome(() => value, lang).greeting.lang).not.toBe(lang);
});

test('remembering the language tolerates unavailable storage', () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value)
  };
  expect(previousWelcomeLang(storage)).toBeNull();
  rememberWelcomeLang('ja', storage);
  expect(previousWelcomeLang(storage)).toBe('ja');
  const broken = {
    getItem: () => {
      throw new Error('denied');
    },
    setItem: () => {
      throw new Error('denied');
    }
  };
  expect(previousWelcomeLang(broken)).toBeNull();
  expect(() => rememberWelcomeLang('ja', broken)).not.toThrow();
});
