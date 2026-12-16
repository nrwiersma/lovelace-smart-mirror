import { groupByRegion, regionOf } from './regions';
import type { CardConfig, Region } from './regions';

// Moves the card at index `from` into `region` at `position` among that region's
// cards, and returns a new list. A position past the end appends to the region.
export function moveCard<T extends CardConfig>(cards: T[], from: number, region: Region, position: number): T[] {
  if (from < 0 || from >= cards.length) return cards;

  const moved = { ...cards[from], view_layout: { ...cards[from].view_layout, region } };
  const rest = cards.filter((_, i) => i !== from);
  const target = groupByRegion(rest)[region];

  let insertAt = rest.length;
  if (position < target.length) {
    insertAt = target[Math.max(position, 0)];
  } else if (target.length > 0) {
    insertAt = target[target.length - 1] + 1;
  }

  const next = [...rest];
  next.splice(insertAt, 0, moved);
  return next;
}

export function isSameSlot(cards: CardConfig[], from: number, region: Region, position: number): boolean {
  if (regionOf(cards[from]) !== region) return false;
  return groupByRegion(cards)[region].indexOf(from) === position;
}
