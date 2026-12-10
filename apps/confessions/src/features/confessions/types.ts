import type { RefObject } from 'react';
export type { Confession, ConfessionPage, ConfessionMediaItem } from '@bas/api/confessions';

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

export type VisitorIdentity = {
  status: 'idle' | 'pending' | 'ready' | 'error';
  retry: () => void;
};

/** UI contract: the picker can render without depending on a React hook implementation. */
export type AttachmentsViewModel = {
  items: Attachment[];
  galleryItems: GalleryMedia[];
  selectionError: string;
  isChecking: boolean;
  canAdd: boolean;
  limit: number;
  add: (files: File[]) => Promise<void>;
  remove: (id: string) => void;
};

export type GalleryMedia = {
  id: string;
  src: string;
  title: string;
  type: MediaType;
  sizeLabel: string;
  status?: Attachment['status'];
  progress?: number;
  error?: string;
};

export type { MediaViewerModel as MediaLightboxModel } from '@bas/ui/hooks/use-media-viewer';

export type FaqRevealState = 'idle' | 'waiting' | 'revealed';

export interface NotFoundExcuse {
  id: string;
  code: string;
  statusLabel: string;
  badgeVariant: 'secondary' | 'info' | 'warning' | 'violet';
  message: string;
}

export interface NotFoundViewModel {
  displayPath: string;
  excuse: NotFoundExcuse;
  clickCount: number;
  pokeCount: number;
  counterNote: string;
  pokeReaction: string;
  cycleExcuse: () => void;
  pokeEmblem: () => void;
}

export interface ConfessionFeedbackViewModel {
  rating: number | null;
  hoveredRating: number | null;
  message: string;
  maxLength: number;
  submitted: boolean;
  submittedRating: number | null;
  isPending: boolean;
  errorMessage?: string;
  canSubmit: boolean;
  selectRating: (rating: number) => void;
  hoverRating: (rating: number | null) => void;
  changeMessage: (value: string) => void;
  submit: () => void;
}

export interface SentConfessionReceipt {
  id: string;
  shortId: string;
  copied: boolean;
  copyError?: string;
  copy: () => void;
}

export interface ConfessionFormViewModel {
  content: string;
  length: number;
  remainingCharacters: number;
  tooShort: boolean;
  minLength: number;
  saveToMine: boolean;
  savedToMine: boolean;
  sent: boolean;
  sentReceipt: SentConfessionReceipt | null;
  isPending: boolean;
  errorMessage?: string;
  canSubmit: boolean;
  cardRef: RefObject<HTMLDivElement | null>;
  contentInput: RefObject<HTMLTextAreaElement | null>;
  successHeading: RefObject<HTMLHeadingElement | null>;
  identity: VisitorIdentity;
  attachments: AttachmentsViewModel;
  feedback: ConfessionFeedbackViewModel;
  changeContent: (value: string) => void;
  changeSaveToMine: (value: boolean) => void;
  blurContent: () => void;
  submit: () => void;
  writeAnother: () => void;
}
