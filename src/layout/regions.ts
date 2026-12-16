export const REGIONS = [
  'top-left',
  'top-center',
  'top-right',
  'middle-center',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const;

export type Region = (typeof REGIONS)[number];

export const DEFAULT_REGION: Region = 'middle-center';

export interface CardConfig {
  type: string;
  view_layout?: { region?: string };
}

export function regionOf(config: CardConfig | undefined): Region {
  const region = config?.view_layout?.region;
  return (REGIONS as readonly string[]).includes(region ?? '') ? (region as Region) : DEFAULT_REGION;
}

// Groups card indexes by region, preserving config order within each region.
export function groupByRegion(configs: Array<CardConfig | undefined>): Record<Region, number[]> {
  const groups = Object.fromEntries(REGIONS.map((r) => [r, [] as number[]])) as Record<Region, number[]>;
  configs.forEach((config, index) => groups[regionOf(config)].push(index));
  return groups;
}
