import type { FloorplanConfig, Kind, Marker, Mode, Room, Shape } from './types';

export class ConfigError extends Error {}

const KINDS: Kind[] = ['light', 'door', 'window', 'occupancy', 'alert', 'custom'];
const SHAPES: Shape[] = ['circle', 'rect'];
const MODES: Mode[] = ['any', 'all'];
const DEFAULT_SIZE = 10;

type Raw = Record<string, any>;

function num(v: unknown, path: string): number {
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    throw new ConfigError(`${path} must be a number`);
  }
  return v;
}

function oneOf<T extends string>(v: unknown, options: T[], def: T, path: string): T {
  if (v === undefined) {
    return def;
  }
  if (!options.includes(v as T)) {
    throw new ConfigError(`${path} must be one of ${options.join(', ')}`);
  }
  return v as T;
}

function obj(v: unknown, path: string): Raw {
  if (!v || typeof v !== 'object' || Array.isArray(v)) {
    throw new ConfigError(`${path} must be an object`);
  }
  return v as Raw;
}

function marker(raw: unknown, i: number): Marker {
  const path = `markers[${i}]`;
  const m = obj(raw, path);
  if (typeof m.entity !== 'string' || m.entity === '') {
    throw new ConfigError(`${path}.entity is required`);
  }
  const size = m.size === undefined ? DEFAULT_SIZE : num(m.size, `${path}.size`);
  return {
    entity: m.entity,
    x: num(m.x, `${path}.x`),
    y: num(m.y, `${path}.y`),
    kind: oneOf(m.kind, KINDS, 'light', `${path}.kind`),
    shape: oneOf(m.shape, SHAPES, 'circle', `${path}.shape`),
    width: m.width === undefined ? size : num(m.width, `${path}.width`),
    height: m.height === undefined ? size : num(m.height, `${path}.height`),
    color: m.color,
    color_rules: m.color_rules ?? [],
    tap_action: m.tap_action,
  };
}

function room(raw: unknown, i: number): Room {
  const path = `rooms[${i}]`;
  const r = obj(raw, path);
  if (!Array.isArray(r.points) || r.points.length < 3) {
    throw new ConfigError(`${path}.points needs at least 3 points`);
  }
  const points = r.points.map((p: unknown, j: number): [number, number] => {
    if (!Array.isArray(p) || p.length !== 2) {
      throw new ConfigError(`${path}.points[${j}] must be [x, y]`);
    }
    return [num(p[0], `${path}.points[${j}][0]`), num(p[1], `${path}.points[${j}][1]`)];
  });
  const entities: string[] = r.entities ?? (r.entity ? [r.entity] : []);
  if (!Array.isArray(entities) || entities.some((e) => typeof e !== 'string')) {
    throw new ConfigError(`${path}.entities must be a list of entity ids`);
  }
  if (entities.length === 0 && !r.area) {
    throw new ConfigError(`${path} needs entities or an area`);
  }
  return {
    name: r.name ?? '',
    points,
    kind: oneOf(r.kind, KINDS, 'occupancy', `${path}.kind`),
    mode: oneOf(r.mode, MODES, 'any', `${path}.mode`),
    entities,
    area: r.area,
    color: r.color,
    color_rules: r.color_rules ?? [],
    tap_action: r.tap_action,
  };
}

export function normalizeConfig(input: unknown): FloorplanConfig {
  const c = obj(input, 'config');
  if (typeof c.floorplan !== 'string' || c.floorplan === '') {
    throw new ConfigError('floorplan is required');
  }
  const markers = c.markers ?? [];
  const rooms = c.rooms ?? [];
  if (!Array.isArray(markers) || !Array.isArray(rooms)) {
    throw new ConfigError('markers and rooms must be lists');
  }
  return {
    floorplan: c.floorplan,
    width: c.width === undefined ? undefined : num(c.width, 'width'),
    height: c.height === undefined ? undefined : num(c.height, 'height'),
    markers: markers.map(marker),
    rooms: rooms.map(room),
  };
}

export function collectEntities(c: FloorplanConfig): string[] {
  const ids = new Set<string>();
  for (const m of c.markers) {
    ids.add(m.entity);
    m.color_rules.forEach((r) => r.when.entity && ids.add(r.when.entity));
  }
  for (const r of c.rooms) {
    r.entities.forEach((e) => ids.add(e));
    r.color_rules.forEach((rule) => rule.when.entity && ids.add(rule.when.entity));
  }
  return [...ids];
}
