import { describe, expect, it } from 'vitest';
import { conditionIcon, paddedTemp, splitForecast, supportsDailyForecast } from './forecast';

describe('conditionIcon', () => {
  it('maps known conditions', () => {
    expect(conditionIcon('sunny')).toBe('clear');
    expect(conditionIcon('clear-night')).toBe('night-clear');
  });

  it('falls back for unknown conditions', () => {
    expect(conditionIcon('mystery')).toBe('unknown');
    expect(conditionIcon(undefined)).toBe('unknown');
  });
});

describe('supportsDailyForecast', () => {
  it('checks the feature flag', () => {
    expect(supportsDailyForecast({ state: 'sunny', attributes: { supported_features: 1 } })).toBe(true);
    expect(supportsDailyForecast({ state: 'sunny', attributes: { supported_features: 2 } })).toBe(false);
    expect(supportsDailyForecast({ state: 'sunny', attributes: {} })).toBe(false);
  });
});

describe('paddedTemp', () => {
  it('rounds and pads', () => {
    expect(paddedTemp(7.4)).toBe('07');
    expect(paddedTemp(21.6)).toBe('22');
    expect(paddedTemp(undefined)).toBe('--');
  });
});

describe('splitForecast', () => {
  const entries = [
    { datetime: '2026-12-15T12:00:00' },
    { datetime: '2026-12-16T12:00:00' },
    { datetime: '2026-12-17T12:00:00' },
    { datetime: '2026-12-18T12:00:00' },
    { datetime: '2026-12-19T12:00:00' },
  ];
  const now = new Date('2026-12-16T08:00:00');

  it('skips past days and splits today from the rest', () => {
    const view = splitForecast(entries, 2, now);

    expect(view.today?.datetime).toBe('2026-12-16T12:00:00');
    expect(view.upcoming.map((e) => e.datetime)).toEqual(['2026-12-17T12:00:00', '2026-12-18T12:00:00']);
  });

  it('handles an empty forecast', () => {
    expect(splitForecast([], 3, now)).toEqual({ today: undefined, upcoming: [] });
  });
});
