import { SiteLayout } from '@/shared/layouts/site-layout';
import { ThemeDecoration } from '@/shared/theme/theme-decoration';
import { ConfessionsHero } from '../components/confessions-hero';
import { ConfessionsFaq } from '../components/confessions-faq';
import { ComposerDecoration } from '../components/composer-decoration';
import { ConfessionFormView } from '../components/confession-form';
import { ConfessionCard } from '../components/confession-card';
import type { ConfessionFormViewModel, Confession } from '../types';
const noop = () => {};
const form: ConfessionFormViewModel = {
  content: '',
  length: 0,
  remainingCharacters: 100,
  tooShort: false,
  minLength: 100,
  saveToMine: true,
  savedToMine: true,
  sent: false,
  successEffect: 'ripple-bloom',
  isPending: false,
  canSubmit: false,
  cardRef: { current: null },
  contentInput: { current: null },
  successHeading: { current: null },
  identity: { status: 'ready', retry: noop },
  attachments: {
    items: [],
    galleryItems: [],
    selectionError: '',
    isChecking: false,
    canAdd: false,
    limit: 10,
    add: async () => {},
    remove: noop
  },
  feedback: {
    rating: null,
    hoveredRating: null,
    message: '',
    maxLength: 1000,
    submitted: false,
    submittedRating: null,
    isPending: false,
    canSubmit: false,
    selectRating: noop,
    hoverRating: noop,
    changeMessage: noop,
    submit: noop
  },
  changeContent: noop,
  changeSaveToMine: noop,
  blurContent: noop,
  submit: noop,
  writeAnother: noop
};
const sample: Confession = {
  id: 'preview-confession-sample',
  content:
    'Có những điều nhỏ xíu nhưng làm một ngày trở nên ấm áp hơn. Một lời hỏi thăm, một người chịu lắng nghe, hay một góc quen để kể chuyện. Chúc bạn luôn tìm thấy điều dịu dàng như thế.',
  status: 'pending',
  createdAt: '2026-12-01T09:00:00.000Z',
  media: [],
  statusAppliedAt: null,
  statusAppliedBy: { kind: 'system', nickname: null }
};
export function ThemePreviewPage() {
  return (
    <div
      className='theme-preview-page'
      onClickCapture={(event) => {
        if ((event.target as Element).closest('a:not([href^="#"])')) event.preventDefault();
      }}
    >
      <SiteLayout skipTo='confession-content' skipLabel='Đến form mẫu'>
        <main>
          <ConfessionsHero />
          <section className='share-section' aria-label='Form mẫu'>
            <div className='composer-area'>
              <ComposerDecoration />
              <ConfessionFormView form={form} preview />
            </div>
          </section>
          <ConfessionsFaq />
          <section className='mine-page' aria-labelledby='preview-mine-heading'>
            <div className='mine-heading'>
              <ThemeDecoration slot='mine' />
              <h1 id='preview-mine-heading'>Confession của tôi</h1>
              <p>Nội dung mẫu để xem màu sắc và trạng thái.</p>
            </div>
            <ConfessionCard confession={sample} />
          </section>
        </main>
      </SiteLayout>
    </div>
  );
}
