import { resolveColor } from '../gauge/conditions';
import type { ColorRule, HomeAssistant, Kind, Status } from './types';

const ON_COLORS: Record<Kind, string> = {
  light: 'var(--smart-mirror-floorplan-light, #ffd400)',
  door: 'var(--smart-mirror-floorplan-door, #42a2dd)',
  window: 'var(--smart-mirror-floorplan-window, #42a2dd)',
  occupancy: 'var(--smart-mirror-floorplan-occupancy, #4caf50)',
  alert: 'var(--smart-mirror-floorplan-alert, #c00000)',
  custom: 'var(--smart-mirror-floorplan-custom, #ffffff)',
};

const OFF_COLOR = 'var(--smart-mirror-floorplan-off, #444444)';
const UNAVAILABLE_COLOR = 'var(--smart-mirror-floorplan-unavailable, #c00000)';

export interface Paint {
  fill: string;
  opacity: number;
}

// markerPaint returns the paint of a marker. Rules and an explicit colour apply only while the marker is on.
export function markerPaint(
  status: Status,
  kind: Kind,
  color: string | undefined,
  rules: ColorRule[],
  hass: HomeAssistant,
  entity: string,
): Paint {
  if (status === 'unavailable') {
    return { fill: UNAVAILABLE_COLOR, opacity: 1 };
  }
  if (status === 'off') {
    return { fill: OFF_COLOR, opacity: 0.6 };
  }
  return { fill: resolveColor(rules, color ?? ON_COLORS[kind], hass, entity), opacity: 1 };
}

// roomPaint returns the paint of a room. Rooms that are not on are not highlighted.
export function roomPaint(
  status: Status,
  kind: Kind,
  color: string | undefined,
  rules: ColorRule[],
  hass: HomeAssistant,
  entity?: string,
): Paint | undefined {
  if (status !== 'on') {
    return undefined;
  }
  return { fill: resolveColor(rules, color ?? ON_COLORS[kind], hass, entity), opacity: 0.35 };
}
