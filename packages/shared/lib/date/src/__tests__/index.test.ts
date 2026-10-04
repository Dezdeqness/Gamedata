import { lastDays, thisYear, nextMonths } from '../index';

beforeAll(() => {
  jest.useFakeTimers().setSystemTime(new Date('2026-06-15T12:00:00'));
});

afterAll(() => {
  jest.useRealTimers();
});

describe('date helpers', () => {
  it('lastDays returns [today - n, today]', () => {
    expect(lastDays(10)).toBe('2026-06-05,2026-06-15');
  });

  it('thisYear returns the whole current year', () => {
    expect(thisYear()).toBe('2026-01-01,2026-12-31');
  });

  it('nextMonths returns [tomorrow, today + n months]', () => {
    expect(nextMonths(6)).toBe('2026-06-16,2026-12-15');
  });

  it('pads single-digit month and day', () => {
    expect(thisYear()).toMatch(/^\d{4}-\d{2}-\d{2},\d{4}-\d{2}-\d{2}$/);
  });
});
