import type { ColorRule, HomeAssistant as BaseHass } from '../gauge/types';

export type { ColorRule };

export type Kind = 'light' | 'door' | 'window' | 'occupancy' | 'alert' | 'custom';
export type Shape = 'circle' | 'rect';
export type Status = 'on' | 'off' | 'unavailable';
export type Mode = 'any' | 'all';

export interface RegistryEntity {
  entity_id: string;
  area_id?: string | null;
  device_id?: string | null;
}

export interface HomeAssistant extends BaseHass {
  entities?: Record<string, RegistryEntity | undefined>;
  devices?: Record<string, { area_id?: string | null } | undefined>;
}

export interface TapAction {
  action: string;
  [key: string]: unknown;
}

export interface Marker {
  entity: string;
  x: number;
  y: number;
  kind: Kind;
  shape: Shape;
  width: number;
  height: number;
  color?: string;
  color_rules: ColorRule[];
  tap_action?: TapAction;
}

export interface Room {
  name: string;
  points: [number, number][];
  kind: Kind;
  mode: Mode;
  entities: string[];
  area?: string;
  color?: string;
  color_rules: ColorRule[];
  tap_action?: TapAction;
}

export interface FloorplanConfig {
  floorplan: string;
  width?: number;
  height?: number;
  markers: Marker[];
  rooms: Room[];
}
