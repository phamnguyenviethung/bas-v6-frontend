import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { RouterContextProvider, createMemoryHistory, createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { SUCCESS_EFFECTS } from '../../services/success-effect.service';
import type { ConfessionFormViewModel } from '../../types';
import { ConfessionSentState } from '../confession-sent-state';

const noop = () => {};

function createFormModel(overrides: Partial<ConfessionFormViewModel> = {}): ConfessionFormViewModel {
  return {
    content: '',
    length: 0,
    remainingCharacters: 100,
    tooShort: false,
    minLength: 100,
    saveToMine: true,
    savedToMine: true,
    sent: true,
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
    writeAnother: noop,
    ...overrides
  };
}

function renderSentState(form: ConfessionFormViewModel) {
  const rootRoute = createRootRoute();
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/' });
  const mineRoute = createRoute({ getParentRoute: () => rootRoute, path: '/mine' });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, mineRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] })
  });
  return renderToStaticMarkup(
    <RouterContextProvider router={router}>
      <ConfessionSentState form={form} />
    </RouterContextProvider>
  );
}

describe('ConfessionSentState', () => {
  test('renders friendly confirmation without status badge or ID receipt, and omits optional copy from feedback', () => {
    const html = renderSentState(createFormModel());

    expect(html).toContain('Confession đã được gửi đi');
    expect(html).not.toContain('Đang chờ duyệt');
    expect(html).not.toContain('success-id-chip');
    expect(html).toContain('Xem confession của tôi');
    expect(html).toContain('Viết bài khác');
    expect(html).toContain('Trải nghiệm gửi bài hôm nay thế nào?');
    expect(html).toContain('inert=""');
    expect(html.toLowerCase()).not.toContain('không bắt buộc');
  });

  test('renders every randomized success effect variant cleanly', () => {
    for (const effect of SUCCESS_EFFECTS) {
      const html = renderSentState(createFormModel({ successEffect: effect }));
      expect(html).toContain(`data-effect="${effect}"`);
      expect(html).toContain('success-check-path');
      expect(html.toLowerCase()).not.toContain('không bắt buộc');
    }
  });

  test('reflects non-saved-to-mine copy, open feedback drawer, and submitted thank-you state', () => {
    const openFeedbackHtml = renderSentState(
      createFormModel({
        savedToMine: false,
        successEffect: 'paper-plane',
        feedback: {
          rating: 5,
          hoveredRating: null,
          message: '',
          maxLength: 1000,
          submitted: false,
          submittedRating: null,
          isPending: false,
          canSubmit: true,
          selectRating: noop,
          hoverRating: noop,
          changeMessage: noop,
          submit: noop
        }
      })
    );

    expect(openFeedbackHtml).toContain('không lưu trong “Của tôi”');
    expect(openFeedbackHtml).not.toContain('Xem confession của tôi');
    expect(openFeedbackHtml).toContain('data-effect="paper-plane"');
    expect(openFeedbackHtml).toContain('data-open="true"');
    expect(openFeedbackHtml).not.toContain('inert=""');
    expect(openFeedbackHtml).toContain('Rất thích!');
    expect(openFeedbackHtml.toLowerCase()).not.toContain('không bắt buộc');

    const submittedHtml = renderSentState(
      createFormModel({
        successEffect: 'starlight-arc',
        feedback: {
          rating: 4,
          hoveredRating: null,
          message: '',
          maxLength: 1000,
          submitted: true,
          submittedRating: 4,
          isPending: false,
          canSubmit: false,
          selectRating: noop,
          hoverRating: noop,
          changeMessage: noop,
          submit: noop
        }
      })
    );

    expect(submittedHtml).toContain('Cảm ơn bạn đã góp ý!');
    expect(submittedHtml).toContain('Đã đánh giá 4 trên 5 sao');
    expect(submittedHtml).toContain('Chia sẻ của bạn giúp BAS Confession ngày càng tốt hơn.');
  });
});
