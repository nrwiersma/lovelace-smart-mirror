import { describe, expect, it } from 'vitest';
import { isSameSlot, moveCard } from './move';
import { regionOf } from './regions';

const card = (type: string, region?: string) => ({ type, view_layout: region ? { region } : undefined });
const types = (cards: Array<{ type: string }>) => cards.map((c) => c.type);

describe('moveCard', () => {
  it('moves a card into another region before an existing card', () => {
    const cards = [card('a', 'top-left'), card('b', 'top-right'), card('c', 'top-right')];

    const got = moveCard(cards, 0, 'top-right', 1);

    expect(types(got)).toEqual(['b', 'a', 'c']);
    expect(regionOf(got[1])).toBe('top-right');
  });

  it('appends after the last card of the region when the position is past the end', () => {
    const cards = [card('a', 'top-left'), card('b', 'top-right'), card('c', 'bottom-left')];

    const got = moveCard(cards, 0, 'top-right', 5);

    expect(types(got)).toEqual(['b', 'a', 'c']);
  });

  it('places a card into an empty region at the end of the list', () => {
    const cards = [card('a', 'top-left'), card('b', 'top-right')];

    const got = moveCard(cards, 0, 'bottom-center', 0);

    expect(types(got)).toEqual(['b', 'a']);
    expect(regionOf(got[1])).toBe('bottom-center');
  });

  it('reorders within the same region', () => {
    const cards = [card('a', 'top-left'), card('x', 'top-right'), card('b', 'top-left'), card('c', 'top-left')];

    const got = moveCard(cards, 0, 'top-left', 1);

    expect(types(got)).toEqual(['x', 'b', 'a', 'c']);
  });

  it('treats a card without a region as middle-center', () => {
    const cards = [card('a'), card('b', 'middle-center')];

    const got = moveCard(cards, 1, 'middle-center', 0);

    expect(types(got)).toEqual(['b', 'a']);
  });

  it('does not mutate the input', () => {
    const cards = [card('a', 'top-left'), card('b', 'top-right')];

    moveCard(cards, 0, 'top-right', 0);

    expect(types(cards)).toEqual(['a', 'b']);
    expect(regionOf(cards[0])).toBe('top-left');
  });

  it('returns the input for an invalid index', () => {
    const cards = [card('a')];

    expect(moveCard(cards, 3, 'top-left', 0)).toBe(cards);
  });
});

describe('isSameSlot', () => {
  it('detects a drop onto the current position', () => {
    const cards = [card('a', 'top-left'), card('b', 'top-left')];

    expect(isSameSlot(cards, 1, 'top-left', 1)).toBe(true);
    expect(isSameSlot(cards, 1, 'top-left', 0)).toBe(false);
    expect(isSameSlot(cards, 1, 'top-right', 1)).toBe(false);
  });
});
