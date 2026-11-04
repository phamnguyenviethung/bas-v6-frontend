import type { UploadSignature } from '@bas/api/confessions';
import type { MediaType, UploadedAsset } from '../types';

export function uploadMedia(
  file: File,
  type: MediaType,
  signature: UploadSignature,
  onProgress: (progress: number) => void,
  signal: AbortSignal
): Promise<UploadedAsset> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const abort = () => xhr.abort();
    const cleanup = () => signal.removeEventListener('abort', abort);
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloudName)}/${type}/upload`);
    xhr.timeout = 300_000;
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
    };
    xhr.onerror = xhr.ontimeout = () => {
      cleanup();
      reject(new Error('Tải tệp chưa thành công. Bạn thử lại nhé.'));
    };
    xhr.onabort = () => {
      cleanup();
      reject(new DOMException('Upload cancelled', 'AbortError'));
    };
    xhr.onload = () => {
      cleanup();
      try {
        const response: unknown = JSON.parse(xhr.responseText);
        if (
          xhr.status < 200 ||
          xhr.status >= 300 ||
          !response ||
          typeof response !== 'object' ||
          !('public_id' in response) ||
          typeof response.public_id !== 'string'
        )
          throw new Error('Invalid upload response');
        onProgress(100);
        resolve({ publicId: response.public_id, type });
      } catch {
        reject(new Error('Cloudinary chưa nhận được tệp. Bạn thử lại nhé.'));
      }
    };
    signal.addEventListener('abort', abort, { once: true });
    if (signal.aborted) {
      cleanup();
      reject(new DOMException('Upload cancelled', 'AbortError'));
      return;
    }
    const body = new FormData();
    body.append('file', file);
    body.append('api_key', signature.apiKey);
    body.append('timestamp', String(signature.timestamp));
    body.append('folder', signature.folder);
    body.append('signature', signature.signature);
    xhr.send(body);
  });
}
