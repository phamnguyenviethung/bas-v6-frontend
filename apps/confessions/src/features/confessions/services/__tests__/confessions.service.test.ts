import { describe, expect, mock, test } from 'bun:test';
import type { Confession, UploadSignature } from '@bas/api/confessions';
import type { Attachment } from '../../types';
import { submitConfession, type SubmissionDependencies, type SubmitConfessionInput } from '../confessions.service';

const signature: UploadSignature = {
  signature: 'signed',
  timestamp: 1,
  apiKey: 'public-key',
  cloudName: 'test',
  folder: 'confessions'
};
const confession: Confession = {
  id: 'created',
  content: 'x'.repeat(100),
  visitorId: 'visitor-a',
  status: 'pending',
  media: [],
  mediaCount: 0,
  ipHash: null,
  userAgent: null,
  createdAt: '2026-11-03T00:00:00.000Z',
  updatedAt: '2026-11-03T00:00:00.000Z'
};

function attachment(id: string): Attachment {
  return {
    id,
    file: new File(['image'], `${id}.png`, { type: 'image/png' }),
    type: 'image',
    preview: `blob:${id}`,
    progress: 0,
    status: 'ready'
  };
}

function fixture(files: Attachment[] = []) {
  const input: SubmitConfessionInput = {
    content: `  ${confession.content}  `,
    visitorId: 'visitor-a',
    attachments: files,
    signal: new AbortController().signal,
    onAttachmentChange: mock(() => {}),
    onUploadsInvalidated: mock(() => {})
  };
  const dependencies: SubmissionDependencies = {
    sign: mock(async () => signature),
    upload: mock(async (file, type) => ({ publicId: file.name, type })),
    create: mock(async () => confession)
  };
  return { input, dependencies };
}

describe('confession submission service', () => {
  test('sends trimmed text and identity without requiring upload, including content longer than 5,000 characters', async () => {
    const { input, dependencies } = fixture();
    input.content = ` ${'Nội dung dài. '.repeat(1000)} `;
    await expect(submitConfession(input, dependencies)).resolves.toEqual(confession);
    expect(dependencies.sign).not.toHaveBeenCalled();
    expect(dependencies.create).toHaveBeenCalledWith(
      {
        content: input.content.trim(),
        visitorId: 'visitor-a',
        media: []
      },
      input.signal
    );
  });

  test('uploads at most two files concurrently and preserves original positions when completion order differs', async () => {
    const { input, dependencies } = fixture([attachment('slow'), attachment('fast'), attachment('last')]);
    let releaseFirst!: () => void;
    const first = new Promise<void>((resolve) => {
      releaseFirst = resolve;
    });
    let active = 0;
    let maximum = 0;
    dependencies.upload = mock(async (file, type, _signature, onProgress) => {
      maximum = Math.max(maximum, ++active);
      if (file.name === 'slow.png') await first;
      if (file.name === 'last.png') releaseFirst();
      active--;
      onProgress(100);
      return { publicId: file.name, type };
    });
    await submitConfession(input, dependencies);
    expect(maximum).toBe(2);
    expect(dependencies.create).toHaveBeenCalledWith(
      {
        content: confession.content,
        visitorId: 'visitor-a',
        media: [
          { publicId: 'slow.png', type: 'image', position: 0 },
          { publicId: 'fast.png', type: 'image', position: 1 },
          { publicId: 'last.png', type: 'image', position: 2 }
        ]
      },
      input.signal
    );
  });

  test('retains successful assets after a file failure and uploads only failed files on retry', async () => {
    const files = [attachment('saved'), attachment('retry')];
    const { input, dependencies } = fixture(files);
    input.onAttachmentChange = (id, patch) => Object.assign(files.find((file) => file.id === id)!, patch);
    let fail = true;
    dependencies.upload = mock(async (file, type) => {
      if (file.name === 'retry.png' && fail) throw new Error('Upload failed');
      return { publicId: file.name, type };
    });
    await expect(submitConfession(input, dependencies)).rejects.toThrow('Một số tệp');
    expect(files[0].asset?.publicId).toBe('saved.png');
    expect(files[1].status).toBe('error');
    expect(dependencies.create).not.toHaveBeenCalled();
    expect(input.onUploadsInvalidated).not.toHaveBeenCalled();
    fail = false;
    await submitConfession(input, dependencies);
    expect(dependencies.upload).toHaveBeenCalledTimes(3);
    expect(dependencies.create).toHaveBeenCalledTimes(1);
  });

  for (const status of [422, 429, 500]) {
    test(`handles asset reuse after a ${status} API failure`, async () => {
      const { input, dependencies } = fixture();
      const error = { response: { status } };
      dependencies.create = mock(async () => {
        throw error;
      });
      await expect(submitConfession(input, dependencies)).rejects.toBe(error);
      expect(input.onUploadsInvalidated).toHaveBeenCalledTimes(status === 429 ? 0 : 1);
    });
  }

  test('omits visitorId when saveToMine is false, even without or with a visitorId', async () => {
    const { input, dependencies } = fixture();
    input.saveToMine = false;
    input.visitorId = undefined;
    await expect(submitConfession(input, dependencies)).resolves.toEqual(confession);
    expect(dependencies.create).toHaveBeenCalledWith(
      {
        content: confession.content,
        media: []
      },
      input.signal
    );

    input.visitorId = 'visitor-a';
    await expect(submitConfession(input, dependencies)).resolves.toEqual(confession);
    expect(dependencies.create).toHaveBeenLastCalledWith(
      {
        content: confession.content,
        media: []
      },
      input.signal
    );
  });

  test('does not send after cancellation or before valid identity/content/files', async () => {
    const { input, dependencies } = fixture();
    input.signal = AbortSignal.abort();
    await expect(submitConfession(input, dependencies)).rejects.toMatchObject({ name: 'AbortError' });
    input.signal = new AbortController().signal;
    input.visitorId = '';
    await expect(submitConfession(input, dependencies)).rejects.toThrow('Chưa thể gửi bài');
    input.visitorId = 'visitor-a';
    input.content = 'too short';
    await expect(submitConfession(input, dependencies)).rejects.toThrow('100 ký tự');
    input.content = confession.content;
    input.attachments = [{ ...attachment('bad'), status: 'invalid' }];
    await expect(submitConfession(input, dependencies)).rejects.toThrow('kiểm tra');
    expect(dependencies.create).not.toHaveBeenCalled();
    expect(dependencies.sign).not.toHaveBeenCalled();
  });
});
