import { LitElement, css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { loadSize } from './size';
import type { Size } from './size';

type Cfg = Record<string, any>;
type Tool = 'select' | 'marker' | 'room';
type Selection = { type: 'marker' | 'room'; index: number } | undefined;
type Drag = { type: 'marker' | 'vertex'; index: number; vertex?: number } | undefined;

const KINDS = ['light', 'door', 'window', 'occupancy', 'alert', 'custom'];

const select = (name: string, options: string[]) => ({
  name,
  selector: { select: { mode: 'dropdown', options: options.map((o) => ({ value: o, label: o })) } },
});
const number = (name: string) => ({ name, selector: { number: { mode: 'box', step: 'any' } } });

const GENERAL = [
  { name: 'floorplan', selector: { text: {} } },
  { type: 'grid', name: '', schema: [number('width'), number('height')] },
];

const MARKER = [
  { name: 'entity', selector: { entity: {} } },
  { type: 'grid', name: '', schema: [select('kind', KINDS), select('shape', ['circle', 'rect']), number('size'), number('width'), number('height'), number('x'), number('y')] },
];

const ROOM = [
  { name: 'name', selector: { text: {} } },
  { type: 'grid', name: '', schema: [select('kind', KINDS), select('mode', ['any', 'all'])] },
  { name: 'entities', selector: { entity: { multiple: true } } },
  { name: 'area', selector: { area: {} } },
];

const LABELS: Record<string, string> = {
  floorplan: 'House SVG URL',
  width: 'Width',
  height: 'Height',
  entity: 'Entity',
  entities: 'Entities',
  area: 'Area',
  kind: 'Kind',
  shape: 'Shape',
  size: 'Size',
  mode: 'Highlight when',
  name: 'Name',
  x: 'X',
  y: 'Y',
};

const prune = (v: Cfg): Cfg =>
  Object.fromEntries(
    Object.entries(v).filter(([, x]) => x !== undefined && x !== '' && !(Array.isArray(x) && x.length === 0)),
  );

export class FloorplanCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _natural: { state: true },
    _tool: { state: true },
    _sel: { state: true },
    _draft: { state: true },
  };

  hass?: unknown;
  _config: Cfg = {};
  _natural: Size = { width: 100, height: 100 };
  _tool: Tool = 'select';
  _sel: Selection;
  _draft: [number, number][] = [];
  private _drag: Drag;
  private _loaded = '';

  setConfig(config: Cfg): void {
    this._config = config;
    this._refreshSize();
  }

  private _refreshSize(): void {
    const url = this._config.floorplan as string | undefined;
    if (!url || url === this._loaded) {
      return;
    }
    this._loaded = url;
    loadSize(url).then((s) => {
      if (this._loaded === url) {
        this._natural = s;
      }
    });
  }

  private get _size(): Size {
    const c = this._config;
    return { width: c.width || this._natural.width, height: c.height || this._natural.height };
  }

  private _fire(config: Cfg): void {
    this._config = config;
    this._refreshSize();
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  private _label = (s: { name: string }): string => LABELS[s.name] ?? s.name;

  private _point(e: PointerEvent): [number, number] {
    const el = this.renderRoot.querySelector('svg.canvas') as SVGSVGElement;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM()!.inverse());
    return [Math.round(p.x), Math.round(p.y)];
  }

  private _down(e: PointerEvent): void {
    const [x, y] = this._point(e);
    if (this._tool === 'marker') {
      const markers = [...(this._config.markers ?? []), { entity: '', x, y, kind: 'light' }];
      this._fire({ ...this._config, markers });
      this._sel = { type: 'marker', index: markers.length - 1 };
      this._tool = 'select';
    } else if (this._tool === 'room') {
      this._draft = [...this._draft, [x, y]];
    } else {
      this._sel = undefined;
    }
  }

  private _startDrag(e: PointerEvent, drag: NonNullable<Drag>, sel: Selection): void {
    if (this._tool !== 'select') {
      return;
    }
    e.stopPropagation();
    this._drag = drag;
    this._sel = sel;
    (e.currentTarget as Element).closest('svg')!.setPointerCapture(e.pointerId);
  }

  private _selectRoom(e: PointerEvent, index: number): void {
    if (this._tool === 'select') {
      e.stopPropagation();
      this._sel = { type: 'room', index };
    }
  }

  private _move(e: PointerEvent): void {
    const d = this._drag;
    if (!d) {
      return;
    }
    const [x, y] = this._point(e);
    if (d.type === 'marker') {
      const markers = [...this._config.markers];
      markers[d.index] = { ...markers[d.index], x, y };
      this._fire({ ...this._config, markers });
      return;
    }
    const rooms = [...this._config.rooms];
    const points = [...rooms[d.index].points];
    points[d.vertex!] = [x, y];
    rooms[d.index] = { ...rooms[d.index], points };
    this._fire({ ...this._config, rooms });
  }

  private _finishRoom(): void {
    if (this._draft.length < 3) {
      return;
    }
    const rooms = [...(this._config.rooms ?? []), { name: '', kind: 'occupancy', points: this._draft, entities: [] }];
    this._fire({ ...this._config, rooms });
    this._sel = { type: 'room', index: rooms.length - 1 };
    this._draft = [];
    this._tool = 'select';
  }

  private _closeRoom = (e: PointerEvent): void => {
    e.stopPropagation();
    this._finishRoom();
  };

  private _undoPoint(): void {
    this._draft = this._draft.slice(0, -1);
  }

  private _setTool(tool: Tool): void {
    this._tool = tool;
    this._draft = [];
  }

  private _remove(): void {
    const s = this._sel;
    if (!s) {
      return;
    }
    const key = s.type === 'marker' ? 'markers' : 'rooms';
    this._fire({ ...this._config, [key]: this._config[key].filter((_: Cfg, i: number) => i !== s.index) });
    this._sel = undefined;
  }

  private _edit(key: 'markers' | 'rooms', index: number, value: Cfg): void {
    const list = [...this._config[key]];
    list[index] = prune(value);
    this._fire({ ...this._config, [key]: list });
  }

  private _canvas(): TemplateResult {
    const { width, height } = this._size;
    const unit = Math.max(width, height) / 100;
    const markers: Cfg[] = this._config.markers ?? [];
    const rooms: Cfg[] = this._config.rooms ?? [];
    const sel = this._sel;
    return html`
      <svg
        class="canvas ${this._tool}"
        viewBox="0 0 ${width} ${height}"
        @pointerdown=${this._down}
        @pointermove=${this._move}
        @pointerup=${() => (this._drag = undefined)}
      >
        ${this._config.floorplan
          ? svg`<image href=${this._config.floorplan} x="0" y="0" width=${width} height=${height} />`
          : nothing}
        ${rooms.map((r, i) => {
          const on = sel?.type === 'room' && sel.index === i;
          const pts = (r.points ?? []) as [number, number][];
          return svg`
            <polygon class="room ${on ? 'selected' : ''}" points=${pts.map((p) => p.join(',')).join(' ')}
              @pointerdown=${(e: PointerEvent) => this._selectRoom(e, i)} />
            ${on
              ? pts.map(
                  (p, v) => svg`<circle class="vertex" cx=${p[0]} cy=${p[1]} r=${unit * 1.5}
                    @pointerdown=${(e: PointerEvent) => this._startDrag(e, { type: 'vertex', index: i, vertex: v }, { type: 'room', index: i })} />`,
                )
              : nothing}`;
        })}
        ${markers.map((m, i) => {
          const size = (m.size ?? 10) as number;
          const w = (m.width ?? size) as number;
          const h = (m.height ?? size) as number;
          const on = sel?.type === 'marker' && sel.index === i;
          const down = (e: PointerEvent) => this._startDrag(e, { type: 'marker', index: i }, { type: 'marker', index: i });
          const rect = (m.shape ?? (m.kind === 'door' || m.kind === 'window' ? 'rect' : 'circle')) === 'rect';
          return rect
            ? svg`<rect class="marker ${on ? 'selected' : ''}" x=${m.x - w / 2} y=${m.y - h / 2} width=${w} height=${h} @pointerdown=${down} />`
            : svg`<ellipse class="marker ${on ? 'selected' : ''}" cx=${m.x} cy=${m.y} rx=${w / 2} ry=${h / 2} @pointerdown=${down} />`;
        })}
        ${this._draft.length > 0
          ? svg`<polyline class="draft" points=${this._draft.map((p) => p.join(',')).join(' ')} />
              ${this._draft.map(
                (p, v) => svg`<circle class="vertex ${v === 0 && this._draft.length >= 3 ? 'close' : ''}" cx=${p[0]} cy=${p[1]} r=${unit * 1.5}
                  @pointerdown=${v === 0 && this._draft.length >= 3 ? this._closeRoom : nothing} />`,
              )}`
          : nothing}
      </svg>
    `;
  }

  private _details(): TemplateResult | typeof nothing {
    const s = this._sel;
    if (!s) {
      return nothing;
    }
    const key = s.type === 'marker' ? 'markers' : 'rooms';
    const item = this._config[key]?.[s.index];
    if (!item) {
      return nothing;
    }
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${item}
        .schema=${s.type === 'marker' ? MARKER : ROOM}
        .computeLabel=${this._label}
        @value-changed=${(e: CustomEvent) => this._edit(key, s.index, { ...item, ...e.detail.value })}
      ></ha-form>
      <button class="danger" @click=${this._remove}>Delete ${s.type}</button>
    `;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass) {
      return nothing;
    }
    const tools: [Tool, string][] = [
      ['select', 'Select / move'],
      ['marker', 'Add marker'],
      ['room', 'Draw room'],
    ];
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${GENERAL}
        .computeLabel=${this._label}
        @value-changed=${(e: CustomEvent) => this._fire(prune({ ...this._config, ...e.detail.value }))}
      ></ha-form>
      <div class="tools">
        ${tools.map(
          ([t, label]) => html`<button class=${this._tool === t ? 'active' : ''} @click=${() => this._setTool(t)}>${label}</button>`,
        )}
        ${this._tool === 'room'
          ? html`<button ?disabled=${this._draft.length === 0} @click=${this._undoPoint}>Undo point</button>
              <button class="active" ?disabled=${this._draft.length < 3} @click=${this._finishRoom}>Finish room</button>`
          : nothing}
      </div>
      <p class="hint">
        ${this._tool === 'marker'
          ? 'Click the plan to place a marker.'
          : this._tool === 'room'
            ? `Click each corner of the room, then press Finish room or click the first point to close it. (${this._draft.length} placed, at least 3 needed)`
            : 'Select to edit. Drag markers and room corners to move them.'}
      </p>
      ${this._canvas()} ${this._details()}
    `;
  }

  static styles = css`
    .canvas {
      width: 100%;
      background: #222;
      touch-action: none;
      user-select: none;
    }
    .canvas.marker,
    .canvas.room {
      cursor: crosshair;
    }
    .tools {
      display: flex;
      gap: 8px;
      margin: 12px 0 4px;
    }
    .hint {
      margin: 4px 0 8px;
      color: var(--secondary-text-color);
    }
    button {
      padding: 6px 12px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    button.active {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    button.danger {
      margin-top: 8px;
      color: var(--error-color, #c00);
    }
    .marker {
      fill: #ffd400;
      stroke: #000;
      stroke-width: 0.5;
      cursor: move;
    }
    .room {
      fill: #4caf50;
      fill-opacity: 0.3;
      stroke: #4caf50;
      cursor: pointer;
    }
    .selected {
      stroke: #fff;
      stroke-width: 1;
    }
    .vertex {
      fill: #fff;
      stroke: #000;
      cursor: move;
    }
    .vertex.close {
      fill: #4caf50;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .draft {
      fill: none;
      stroke: #fff;
      stroke-dasharray: 3;
    }
  `;
}

if (!customElements.get('smart-mirror-floorplan-editor')) {
  customElements.define('smart-mirror-floorplan-editor', FloorplanCardEditor);
}
