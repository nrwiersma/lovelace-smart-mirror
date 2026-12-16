import { LitElement, css, html, nothing, svg } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import './editor';
import { markerPaint, roomPaint } from './colors';
import { ConfigError, collectEntities, normalizeConfig } from './config';
import { loadSize } from './size';
import type { Size } from './size';
import { entityStatus, roomEntities, roomStatus } from './state';
import type { FloorplanConfig, HomeAssistant, TapAction } from './types';

export class FloorplanCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _natural: { state: true },
  };

  hass?: HomeAssistant;
  _config?: FloorplanConfig;
  _natural?: Size;
  private _entities: string[] = [];

  static getStubConfig(): Record<string, unknown> {
    return { floorplan: '/local/house.svg', markers: [], rooms: [] };
  }

  static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement('smart-mirror-floorplan-editor');
  }

  setConfig(config: unknown): void {
    try {
      this._config = normalizeConfig(config);
    } catch (e) {
      if (e instanceof ConfigError) {
        throw new Error(e.message);
      }
      throw e;
    }
    this._entities = collectEntities(this._config);
    const c = this._config;
    if (c.width && c.height) {
      return;
    }
    loadSize(c.floorplan).then((s) => {
      if (this._config === c) {
        this._natural = s;
      }
    });
  }

  private _size(): Size | undefined {
    const c = this._config;
    if (!c) {
      return undefined;
    }
    const width = c.width || this._natural?.width;
    const height = c.height || this._natural?.height;
    return width && height ? { width, height } : undefined;
  }

  getCardSize(): number {
    return 6;
  }

  getGridOptions() {
    return { columns: 6, rows: 6, min_columns: 3, min_rows: 3 };
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) {
      return false;
    }
    if (changed.has('_config') || changed.has('_natural')) {
      return true;
    }
    const old = changed.get('hass') as HomeAssistant | undefined;
    if (!old || !this.hass) {
      return true;
    }
    // Area membership changes with the registries, so area rooms always follow the full state.
    if (this._config.rooms.some((r) => r.area) && (old.entities !== this.hass.entities || old.devices !== this.hass.devices)) {
      return true;
    }
    return this._entities.some((id) => old.states[id] !== this.hass!.states[id]);
  }

  protected render(): TemplateResult | typeof nothing {
    const size = this._size();
    if (!this._config || !this.hass || !size) {
      return nothing;
    }
    const c = this._config;
    const hass = this.hass;
    const { width, height } = size;
    return html`
      <ha-card>
        <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Floorplan">
          <image href=${c.floorplan} x="0" y="0" width=${width} height=${height} />
          ${c.rooms.map((r) => {
            const first = roomEntities(hass, r)[0];
            const paint = roomPaint(roomStatus(hass, r), r.kind, r.color, r.color_rules, hass, first);
            if (!paint) {
              return nothing;
            }
            return svg`<polygon points=${r.points.map((p) => p.join(',')).join(' ')} fill=${paint.fill}
              fill-opacity=${paint.opacity} @click=${() => this._tap(first, r.tap_action)} />`;
          })}
          ${c.markers.map((m) => {
            const status = entityStatus(hass, m.entity);
            const paint = markerPaint(status, m.kind, m.color, m.color_rules, hass, m.entity);
            const click = () => this._tap(m.entity, m.tap_action);
            return m.shape === 'circle'
              ? svg`<ellipse class=${status} cx=${m.x} cy=${m.y} rx=${m.width / 2} ry=${m.height / 2}
                  fill=${paint.fill} fill-opacity=${paint.opacity} @click=${click} />`
              : svg`<rect class=${status} x=${m.x - m.width / 2} y=${m.y - m.height / 2} width=${m.width}
                  height=${m.height} fill=${paint.fill} fill-opacity=${paint.opacity} @click=${click} />`;
          })}
        </svg>
      </ha-card>
    `;
  }

  private _tap(entity: string | undefined, tap?: TapAction): void {
    const action = tap ?? { action: 'more-info' };
    if (!entity || action.action === 'none') {
      return;
    }
    this.dispatchEvent(
      new CustomEvent('hass-action', {
        bubbles: true,
        composed: true,
        detail: { config: { entity, tap_action: action }, action: 'tap' },
      }),
    );
  }

  static styles = css`
    ha-card {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      box-sizing: border-box;
    }
    svg {
      width: 100%;
      height: 100%;
      max-height: 100%;
    }
    polygon,
    ellipse,
    rect {
      cursor: pointer;
    }
  `;
}
