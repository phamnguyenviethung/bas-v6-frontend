import { expect, test } from 'bun:test';
import { categoryPayload } from '../categories.service';

test('category forms normalize names, descriptions, and visual customization fields', () => {
  expect(
    categoryPayload({
      name: ' Học tập ',
      description: '  ',
      icon: ' school ',
      color: ' #4F46E5 ',
      style: 'tinted',
      isActive: false
    })
  ).toEqual({
    name: 'Học tập',
    description: null,
    icon: 'school',
    color: '#4f46e5',
    style: 'tinted',
    isActive: false
  });

  expect(
    categoryPayload({
      name: 'Mặc định',
      description: '',
      icon: null,
      color: null,
      style: null,
      isActive: true
    })
  ).toEqual({
    name: 'Mặc định',
    description: null,
    icon: null,
    color: null,
    style: null,
    isActive: true
  });

  expect(() =>
    categoryPayload({ name: ' ', description: '', icon: null, color: null, style: null, isActive: true })
  ).toThrow();
  expect(() =>
    categoryPayload({ name: 'a', description: 'x'.repeat(2001), icon: null, color: null, style: null, isActive: true })
  ).toThrow();
  expect(() =>
    categoryPayload({ name: 'a', description: '', icon: 'invalid-icon', color: null, style: null, isActive: true })
  ).toThrow();
  expect(() =>
    categoryPayload({ name: 'a', description: '', icon: null, color: 'red', style: null, isActive: true })
  ).toThrow();
});
