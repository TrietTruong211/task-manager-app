import { describe, it, expect } from 'vitest';
import formatDate from './formatDate';

describe('formatDate', () => {
  it('formats a date to long format with year, month, and day', () => {
    const testDate = new Date(2023, 9, 15); // October 15, 2023
    const formattedDate = formatDate(testDate);
    expect(formattedDate).toBe('October 15, 2023');
  });

  it('handles invalid date input', () => {
    const invalidDate = new Date(NaN);
    const formattedDate = formatDate(invalidDate);
    expect(formattedDate).toBe('');
  });
});
