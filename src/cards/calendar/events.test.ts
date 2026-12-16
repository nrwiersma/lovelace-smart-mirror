import { describe, expect, it } from 'vitest';
import { mergeEvents, toEvents } from './events';

const now = new Date(2026, 11, 16, 8, 0);

describe('toEvents', () => {
  it('parses all-day and timed events', () => {
    const events = toEvents(
      [
        { summary: 'Holiday', start: { date: '2026-12-16' } },
        { summary: 'Meeting', start: { dateTime: '2026-12-18T09:30:00' } },
      ],
      now,
    );

    expect(events).toHaveLength(2);
    expect(events[0]).toMatchObject({ title: 'Holiday', isAllDay: true, isToday: true });
    expect(events[1]).toMatchObject({ title: 'Meeting', isAllDay: false, isToday: false });
    expect(events[1].start.getHours()).toBe(9);
  });

  it('accepts plain string times', () => {
    const events = toEvents([{ summary: 'A', start: '2026-12-17' }, { summary: 'B', start: '2026-12-16T10:00:00' }], now);

    expect(events[0]).toMatchObject({ isAllDay: true, isToday: false });
    expect(events[1]).toMatchObject({ isAllDay: false, isToday: true });
  });

  it('treats running multi-day events as today', () => {
    const events = toEvents([{ summary: 'Trip', start: { date: '2026-12-14' }, end: { date: '2026-12-20' } }], now);

    expect(events[0].isToday).toBe(true);
  });

  it('drops events with invalid times', () => {
    expect(toEvents([{ summary: 'Bad', start: 'nope' }], now)).toEqual([]);
  });
});

describe('mergeEvents', () => {
  const events = toEvents(
    [
      { summary: 'C', start: '2026-12-19' },
      { summary: 'A', start: '2026-12-16' },
      { summary: 'B', start: '2026-12-17' },
    ],
    now,
  );

  it('sorts by start', () => {
    expect(mergeEvents(events, 0).map((e) => e.title)).toEqual(['A', 'B', 'C']);
  });

  it('limits the count', () => {
    expect(mergeEvents(events, 2).map((e) => e.title)).toEqual(['A', 'B']);
  });
});
