import { expect, test } from 'bun:test';
import { fileValidationError } from '../attachment-validation.service';
import { MAX_IMAGE_BYTES, MAX_VIDEO_BYTES } from '../../constants';

test('validates actual image/video size boundaries and unsupported types', () => {
  expect(fileValidationError({ type: 'image/png', size: MAX_IMAGE_BYTES })).toBeUndefined();
  expect(fileValidationError({ type: 'image/png', size: MAX_IMAGE_BYTES + 1 })).toContain('10 MB');
  expect(fileValidationError({ type: 'video/mp4', size: MAX_VIDEO_BYTES })).toBeUndefined();
  expect(fileValidationError({ type: 'video/mp4', size: MAX_VIDEO_BYTES + 1 })).toContain('100 MB');
  expect(fileValidationError({ type: 'text/plain', size: 100 })).toContain('ảnh và video');
  expect(fileValidationError({ type: 'image/png', size: 0 })).toContain('trống');
});
