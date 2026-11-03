export const MAX_MEDIA = 10;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
export const MAX_VIDEO_DURATION = 60;
export type MediaType = 'image' | 'video';
export type UploadedAsset = { publicId: string; type: MediaType };
export type Attachment = {
  id: string;
  file: File;
  type: MediaType;
  preview: string;
  status: 'checking' | 'ready' | 'uploading' | 'uploaded' | 'error' | 'invalid';
  progress: number;
  error?: string;
  asset?: UploadedAsset;
};

export function fileValidationError(file: Pick<File, 'type' | 'size'>): string | undefined {
  if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) return 'Chỉ hỗ trợ tệp ảnh và video.';
  if (file.type.startsWith('image/') && file.size > MAX_IMAGE_BYTES) return 'Ảnh cần nhỏ hơn hoặc bằng 10 MB.';
  if (file.type.startsWith('video/') && file.size > MAX_VIDEO_BYTES) return 'Video cần nhỏ hơn hoặc bằng 100 MB.';
  if (file.size === 0) return 'Tệp đang trống. Bạn chọn tệp khác nhé.';
  return undefined;
}

export function checkVideoDuration(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const finish = (error?: Error) => {
      clearTimeout(timer);
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute('src');
      video.load();
      if (error) reject(error);
      else resolve();
    };
    const timer = setTimeout(() => finish(new Error('Chưa đọc được video. Bạn thử tệp khác nhé.')), 10_000);
    video.preload = 'metadata';
    video.onloadedmetadata = () =>
      finish(
        !Number.isFinite(video.duration) || video.duration > MAX_VIDEO_DURATION
          ? new Error('Video cần dài tối đa 60 giây.')
          : undefined
      );
    video.onerror = () => finish(new Error('Trình duyệt chưa đọc được định dạng video này.'));
    video.src = url;
  });
}

export function formatBytes(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
