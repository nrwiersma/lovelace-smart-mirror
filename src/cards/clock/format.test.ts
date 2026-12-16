import { describe, expect, it } from 'vitest';
import { formatDate } from './format';

const date = new Date('2026-12-16T15:04:09Z');
const utc = { locale: 'en-US', timeZone: 'UTC' };

describe('formatDate', () => {
  it('formats 24 hour time', () => {
    expect(formatDate(date, 'HH:mm', utc)).toBe('15:04');
  });

  it('formats 12 hour time', () => {
    expect(formatDate(date, 'h:mm A', utc)).toBe('3:04 PM');
    expect(formatDate(new Date('2026-12-16T00:05:00Z'), 'hh:mm a', utc)).toBe('12:05 am');
  });

  it('formats the date', () => {
    expect(formatDate(date, 'dddd, MMMM D', utc)).toBe('Wednesday, December 16');
    expect(formatDate(date, 'ddd DD/MM/YYYY', utc)).toBe('Wed 16/12/2026');
  });

  it('applies the time zone', () => {
    expect(formatDate(date, 'HH:mm', { ...utc, timeZone: 'Africa/Johannesburg' })).toBe('17:04');
  });

  it('outputs bracketed text literally', () => {
    expect(formatDate(date, '[Day] D', utc)).toBe('Day 16');
  });
});
