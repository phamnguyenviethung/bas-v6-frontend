import {
  getApiConfessionsMine,
  postApiConfessions,
  postApiConfessionsMineByIdCancel,
  postApiConfessionsMineByIdHide,
  postApiConfessionsUploadSignature
} from '@bas/api/confessions';
import { getHttpStatus } from '@bas/utils';
import { MIN_CONTENT_LENGTH, SESSION_VISITOR } from '../constants';
import type { Attachment, UploadedAsset } from '../types';
import { apiErrorMessage } from './api-error.service';
import { uploadMedia } from './upload-media.service';

export function loadMine(cursor: string | undefined, signal: AbortSignal) {
  return getApiConfessionsMine({ cursor, limit: 10 }, signal);
}

export async function hideMine(id: string) {
  await postApiConfessionsMineByIdHide(id);
}

export async function cancelMine(id: string) {
  await postApiConfessionsMineByIdCancel(id);
}

export function mineActionErrorMessage(error: unknown) {
  const status = getHttpStatus(error);
  if (status === 404) return 'Không tìm thấy confession này. Có thể nó đã được ẩn trước đó.';
  if (status === 409) return 'Confession này đã được duyệt nên không thể huỷ nữa. Bạn tải lại trang để xem trạng thái mới nhé.';
  return apiErrorMessage(error);
}

export type SubmitConfessionInput = {
  content: string;
  saveToMine?: boolean;
  attachments: readonly Attachment[];
  signal: AbortSignal;
  onAttachmentChange: (id: string, patch: Partial<Attachment>) => void;
  onUploadsInvalidated: () => void;
};

// Inject I/O at the service boundary so upload/retry behavior can be tested without React or Cloudinary.
export type SubmissionDependencies = {
  sign: typeof postApiConfessionsUploadSignature;
  upload: typeof uploadMedia;
  create: typeof postApiConfessions;
};

const defaultDependencies: SubmissionDependencies = {
  sign: postApiConfessionsUploadSignature,
  upload: uploadMedia,
  create: postApiConfessions
};

export async function submitConfession(input: SubmitConfessionInput, dependencies = defaultDependencies) {
  const { content, saveToMine = true, attachments, signal, onAttachmentChange, onUploadsInvalidated } = input;
  if (content.trim().length < MIN_CONTENT_LENGTH) throw new Error('Nội dung cần ít nhất 100 ký tự.');
  if (attachments.some((item) => item.status === 'checking' || item.status === 'invalid'))
    throw new Error('Hãy kiểm tra các tệp đính kèm trước khi gửi.');

  const uploaded: (UploadedAsset | undefined)[] = attachments.map((item) => item.asset);
  let next = 0;
  let uploadFailed = false;

  // Two uploads at a time, preserving the user's order and reusing assets on upload retries.
  await Promise.all(
    Array.from({ length: Math.min(2, attachments.length) }, async () => {
      while (next < attachments.length && !signal.aborted) {
        const index = next++;
        const item = attachments[index];
        if (uploaded[index]) continue;
        onAttachmentChange(item.id, { status: 'uploading', error: undefined, progress: 0 });
        try {
          const signature = await dependencies.sign(signal);
          const asset = await dependencies.upload(
            item.file,
            item.type,
            signature,
            (progress) => onAttachmentChange(item.id, { progress }),
            signal
          );
          uploaded[index] = asset;
          onAttachmentChange(item.id, { status: 'uploaded', asset, progress: 100 });
        } catch (error) {
          uploadFailed = true;
          onAttachmentChange(item.id, { status: 'error', error: apiErrorMessage(error) });
        }
      }
    })
  );
  if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
  if (uploadFailed) throw new Error('Một số tệp chưa tải lên được. Bấm gửi lại để thử các tệp bị lỗi, hoặc bỏ tệp đó.');

  try {
    return await dependencies.create(
      {
        content: content.trim(),
        ...(saveToMine ? { visitorId: SESSION_VISITOR } : {}),
        media: uploaded
          .filter((item): item is UploadedAsset => Boolean(item))
          .map((asset, position) => ({ ...asset, position }))
      },
      signal
    );
  } catch (error) {
    // The backend may clean assets after verification/persistence errors; 429 keeps them reusable.
    if (getHttpStatus(error) !== 429) onUploadsInvalidated();
    throw error;
  }
}
