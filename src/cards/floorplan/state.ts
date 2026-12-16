import type { HomeAssistant, Kind, Room, Status } from './types';

const ON = ['on', 'open', 'home', 'occupied', 'unlocked'];
const UNAVAILABLE = ['unavailable', 'unknown'];

const DEVICE_CLASSES: Partial<Record<Kind, string[]>> = {
  occupancy: ['motion', 'occupancy', 'presence'],
  door: ['door', 'garage_door', 'opening'],
  window: ['window', 'opening'],
  alert: ['smoke', 'moisture', 'gas', 'carbon_monoxide', 'safety', 'problem', 'tamper'],
};

export function entityStatus(hass: HomeAssistant, entity: string): Status {
  const s = hass.states[entity];
  if (!s || UNAVAILABLE.includes(s.state)) {
    return 'unavailable';
  }
  return ON.includes(s.state) ? 'on' : 'off';
}

// areaEntities returns the entities of an area that suit the kind of highlight.
export function areaEntities(hass: HomeAssistant, area: string, kind: Kind): string[] {
  const out: string[] = [];
  for (const [id, reg] of Object.entries(hass.entities ?? {})) {
    if (!reg) {
      continue;
    }
    const areaId = reg.area_id ?? (reg.device_id ? hass.devices?.[reg.device_id]?.area_id : undefined);
    if (areaId !== area) {
      continue;
    }
    const domain = id.split('.')[0];
    if (kind === 'light') {
      if (domain === 'light') out.push(id);
      continue;
    }
    if (kind === 'custom') {
      out.push(id);
      continue;
    }
    const classes = DEVICE_CLASSES[kind] ?? [];
    const dc = hass.states[id]?.attributes.device_class as string | undefined;
    const cover = domain === 'cover' && (kind === 'door' || kind === 'window');
    if ((domain === 'binary_sensor' && dc && classes.includes(dc)) || (cover && (!dc || classes.includes(dc)))) {
      out.push(id);
    }
  }
  return out;
}

export function roomEntities(hass: HomeAssistant, room: Room): string[] {
  const ids = new Set(room.entities);
  if (room.area) {
    areaEntities(hass, room.area, room.kind).forEach((e) => ids.add(e));
  }
  return [...ids];
}

// roomStatus aggregates the entities of a room. Unavailable entities are ignored unless all are.
export function roomStatus(hass: HomeAssistant, room: Room): Status {
  const statuses = roomEntities(hass, room)
    .map((e) => entityStatus(hass, e))
    .filter((s) => s !== 'unavailable');
  if (statuses.length === 0) {
    return 'unavailable';
  }
  const on = room.mode === 'all' ? statuses.every((s) => s === 'on') : statuses.some((s) => s === 'on');
  return on ? 'on' : 'off';
}
