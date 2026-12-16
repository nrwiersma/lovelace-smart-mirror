import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { markerPaint, roomPaint } from './colors';
import { collectEntities, ConfigError, normalizeConfig } from './config';
import { parseSize } from './size';
import { areaEntities, entityStatus, roomStatus } from './state';
import type { HomeAssistant, Room } from './types';

function hassOf(states: Record<string, string | { state: string; attributes: Record<string, unknown> }>): HomeAssistant {
  const out: HomeAssistant['states'] = {};
  for (const [k, v] of Object.entries(states)) {
    out[k] = typeof v === 'string' ? { state: v, attributes: {} } : v;
  }
  return { states: out };
}

const room = (extra: Partial<Room>): Room => ({
  name: 'r',
  points: [[0, 0], [1, 0], [1, 1]],
  kind: 'occupancy',
  mode: 'any',
  entities: [],
  color_rules: [],
  ...extra,
});

describe('config', () => {
  it('normalizes the example', () => {
    const cfg = normalizeConfig(parse(readFileSync('examples/floorplan.yaml', 'utf8')));

    expect(cfg.markers).toHaveLength(4);
    expect(cfg.markers[0]).toMatchObject({ kind: 'light', shape: 'circle', width: 10, height: 10 });
    expect(cfg.markers[2]).toMatchObject({ shape: 'rect', width: 40, height: 8 });
    expect(cfg.rooms[1].area).toBe('kitchen');
    expect(collectEntities(cfg)).toContain('binary_sensor.lounge_motion');
  });

  it('rejects invalid configs', () => {
    const tests = [
      { name: 'no floorplan', cfg: {} },
      { name: 'marker without entity', cfg: { floorplan: 'a.svg', markers: [{ x: 1, y: 1 }] } },
      { name: 'marker without position', cfg: { floorplan: 'a.svg', markers: [{ entity: 'light.a' }] } },
      { name: 'bad kind', cfg: { floorplan: 'a.svg', markers: [{ entity: 'light.a', x: 1, y: 1, kind: 'x' }] } },
      { name: 'short room', cfg: { floorplan: 'a.svg', rooms: [{ points: [[0, 0]], area: 'a' }] } },
      { name: 'room without source', cfg: { floorplan: 'a.svg', rooms: [{ points: [[0, 0], [1, 0], [1, 1]] }] } },
    ];

    for (const test of tests) {
      expect(() => normalizeConfig(test.cfg), test.name).toThrow(ConfigError);
    }
  });
});

describe('state', () => {
  it('maps entity states', () => {
    const hass = hassOf({ 'light.a': 'on', 'binary_sensor.b': 'open', 'light.c': 'off', 'light.d': 'unavailable' });

    expect(entityStatus(hass, 'light.a')).toBe('on');
    expect(entityStatus(hass, 'binary_sensor.b')).toBe('on');
    expect(entityStatus(hass, 'light.c')).toBe('off');
    expect(entityStatus(hass, 'light.d')).toBe('unavailable');
    expect(entityStatus(hass, 'light.missing')).toBe('unavailable');
  });

  it('aggregates room entities', () => {
    const hass = hassOf({ 'a.a': 'on', 'a.b': 'off', 'a.c': 'unavailable' });

    expect(roomStatus(hass, room({ entities: ['a.a', 'a.b'] }))).toBe('on');
    expect(roomStatus(hass, room({ entities: ['a.a', 'a.b'], mode: 'all' }))).toBe('off');
    expect(roomStatus(hass, room({ entities: ['a.a', 'a.c'], mode: 'all' }))).toBe('on');
    expect(roomStatus(hass, room({ entities: ['a.c'] }))).toBe('unavailable');
  });

  it('resolves area entities by kind', () => {
    const hass: HomeAssistant = {
      ...hassOf({
        'binary_sensor.motion': { state: 'on', attributes: { device_class: 'motion' } },
        'binary_sensor.door': { state: 'off', attributes: { device_class: 'door' } },
        'binary_sensor.other': { state: 'off', attributes: { device_class: 'motion' } },
        'light.lamp': 'on',
      }),
      entities: {
        'binary_sensor.motion': { entity_id: 'binary_sensor.motion', device_id: 'dev1' },
        'binary_sensor.door': { entity_id: 'binary_sensor.door', area_id: 'kitchen' },
        'binary_sensor.other': { entity_id: 'binary_sensor.other', area_id: 'garage' },
        'light.lamp': { entity_id: 'light.lamp', area_id: 'kitchen' },
      },
      devices: { dev1: { area_id: 'kitchen' } },
    };

    expect(areaEntities(hass, 'kitchen', 'occupancy')).toEqual(['binary_sensor.motion']);
    expect(areaEntities(hass, 'kitchen', 'door')).toEqual(['binary_sensor.door']);
    expect(areaEntities(hass, 'kitchen', 'light')).toEqual(['light.lamp']);
  });
});

describe('colors', () => {
  it('paints markers by status', () => {
    const hass = hassOf({ 'light.a': 'on' });

    expect(markerPaint('on', 'light', undefined, [], hass, 'light.a').fill).toContain('#ffd400');
    expect(markerPaint('on', 'light', '#fff', [], hass, 'light.a').fill).toBe('#fff');
    expect(markerPaint('off', 'light', undefined, [], hass, 'light.a').opacity).toBeLessThan(1);
    expect(markerPaint('unavailable', 'light', undefined, [], hass, 'light.a').fill).toContain('#c00000');
  });

  it('only highlights rooms that are on', () => {
    const hass = hassOf({});

    expect(roomPaint('off', 'occupancy', undefined, [], hass)).toBeUndefined();
    expect(roomPaint('unavailable', 'occupancy', undefined, [], hass)).toBeUndefined();
    expect(roomPaint('on', 'occupancy', undefined, [], hass)?.fill).toContain('#4caf50');
  });
});

describe('size', () => {
  it('reads the viewBox, then width and height', () => {
    expect(parseSize('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"/>')).toEqual({ width: 400, height: 300 });
    expect(parseSize('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"/>')).toEqual({ width: 200, height: 100 });
    expect(parseSize('nope')).toEqual({ width: 100, height: 100 });
  });
});
