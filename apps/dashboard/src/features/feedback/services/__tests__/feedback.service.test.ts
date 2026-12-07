import { describe, expect, test } from 'bun:test';
import { FEEDBACK_PAGE_SIZE, feedbackListParams, formatAverageRating, ratingSharePercent } from '../feedback.service';

describe('dashboard feedback service', () => {
  test('maps filters to API pagination and query parameters', () => {
    expect(
      feedbackListParams({
        search: '   ',
        rating: 'all',
        hasMessage: 'all',
        page: 1
      })
    ).toEqual({
      limit: FEEDBACK_PAGE_SIZE,
      offset: 0
    });

    expect(
      feedbackListParams({
        search: '  gửi ảnh  ',
        rating: '5',
        hasMessage: 'true',
        page: 3
      })
    ).toEqual({
      limit: FEEDBACK_PAGE_SIZE,
      offset: 40,
      rating: 5,
      hasMessage: true,
      search: 'gửi ảnh'
    });

    expect(
      feedbackListParams({
        search: '',
        rating: '2',
        hasMessage: 'false',
        page: 2
      })
    ).toEqual({
      limit: FEEDBACK_PAGE_SIZE,
      offset: 20,
      rating: 2,
      hasMessage: false
    });
  });

  test('formats average ratings and calculates percentage shares safely', () => {
    expect(formatAverageRating(null)).toBe('—');
    expect(formatAverageRating(undefined)).toBe('—');
    expect(formatAverageRating(4.5)).toBe('4,5');
    expect(formatAverageRating(5)).toBe('5,0');

    expect(ratingSharePercent(0, 0)).toBe(0);
    expect(ratingSharePercent(3, 4)).toBe(75);
    expect(ratingSharePercent(1, 3)).toBe(33);
  });
});
