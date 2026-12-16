import { describe, expect, it } from 'vitest';
import { groupByRegion, regionOf } from './regions';

describe('regionOf', () => {
  it('uses the configured region', () => {
    expect(regionOf({ type: 'x', view_layout: { region: 'top-left' } })).toBe('top-left');
  });

  it('falls back to middle-center for missing or unknown regions', () => {
    expect(regionOf({ type: 'x' })).toBe('middle-center');
    expect(regionOf({ type: 'x', view_layout: { region: 'nowhere' } })).toBe('middle-center');
    expect(regionOf(undefined)).toBe('middle-center');
  });
});

describe('groupByRegion', () => {
  it('keeps config order within each region', () => {
    const groups = groupByRegion([
      { type: 'a', view_layout: { region: 'top-right' } },
      { type: 'b' },
      { type: 'c', view_layout: { region: 'top-right' } },
    ]);

    expect(groups['top-right']).toEqual([0, 2]);
    expect(groups['middle-center']).toEqual([1]);
    expect(groups['bottom-left']).toEqual([]);
  });
});
