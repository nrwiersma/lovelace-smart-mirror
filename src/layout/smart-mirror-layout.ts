import { LitElement, css, html } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { isSameSlot, moveCard } from './move';
import { groupByRegion } from './regions';
import type { CardConfig, Region } from './regions';

interface ViewConfig {
  type: string;
  cards?: CardConfig[];
}

const REGION_LABELS: Record<Region, string> = {
  'top-left': 'Top left',
  'top-center': 'Top center',
  'top-right': 'Top right',
  'middle-center': 'Middle',
  'bottom-left': 'Bottom left',
  'bottom-center': 'Bottom center',
  'bottom-right': 'Bottom right',
};

const SORTABLE_OPTIONS = {
  delay: 100,
  delayOnTouchOnly: true,
  direction: 'vertical',
  invertedSwapThreshold: 0.7,
  group: 'smart-mirror-card',
};

const STAGE_LONG = 1920;
const STAGE_SHORT = 1080;
const ORIENTATION_KEY = 'smart-mirror-orientation';
const CHROME_HEIGHT = 200;

interface LovelaceLike {
  editMode?: boolean;
  config?: { views?: Array<Record<string, unknown>> };
  saveConfig?: (config: unknown) => Promise<void>;
}

interface SortableEvent extends Event {
  detail: { oldIndex: number; newIndex: number; index: number; data: unknown };
}

export class SmartMirrorLayout extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    narrow: { attribute: false },
    index: { attribute: false },
    cards: { attribute: false },
    _config: { state: true },
    _scale: { state: true },
    _portrait: { state: true },
    _sortable: { state: true },
  };

  hass?: unknown;
  lovelace?: unknown;
  narrow?: boolean;
  index?: number;
  cards: HTMLElement[] = [];
  _config?: ViewConfig;
  _scale = 1;
  _portrait = localStorage.getItem(ORIENTATION_KEY) === 'portrait';
  _sortable = Boolean(customElements.get('ha-sortable'));

  private resizeObserver?: ResizeObserver;
  private pendingAdd?: { region: Region; count: number };
  private wrappers = new WeakMap<HTMLElement, HTMLElement & Record<string, unknown>>();

  setConfig(config: ViewConfig): void {
    this._config = config;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver = new ResizeObserver(() => this.updateScale());
    this.resizeObserver.observe(this);
    if (!this._sortable) {
      void customElements.whenDefined('ha-sortable').then(() => (this._sortable = true));
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  private lovelaceView(): LovelaceLike {
    return (this.lovelace as LovelaceLike | undefined) ?? {};
  }

  private editMode(): boolean {
    return Boolean(this.lovelaceView().editMode);
  }

  private stageSize(): { width: number; height: number } {
    return this._portrait ? { width: STAGE_SHORT, height: STAGE_LONG } : { width: STAGE_LONG, height: STAGE_SHORT };
  }

  private updateScale(): void {
    if (!this.editMode()) return;
    const { width, height } = this.stageSize();
    const scale = Math.min(this.clientWidth / width, (window.innerHeight - CHROME_HEIGHT) / height, 1);
    if (scale > 0 && Math.abs(scale - this._scale) > 0.001) this._scale = scale;
  }

  private toggleOrientation(): void {
    this._portrait = !this._portrait;
    localStorage.setItem(ORIENTATION_KEY, this._portrait ? 'portrait' : 'landscape');
    this.updateComplete.then(() => this.updateScale());
  }

  private editorLoaded = false;

  private loadEditor(): void {
    if (this.editorLoaded) return;
    this.editorLoaded = true;

    // hui-card-options and ha-sortable are only registered once an editable view has been created.
    for (const tag of ['hui-masonry-view', 'hui-sections-view']) {
      try {
        const loader = document.createElement(tag) as HTMLElement & {
          lovelace?: unknown;
          willUpdate?: (changed: Map<string, unknown>) => void;
        };
        loader.lovelace = { editMode: true };
        loader.willUpdate?.(new Map());
      } catch {
        // The element is not available in this version of Home Assistant.
      }
    }
  }

  private cardElement(index: number): HTMLElement {
    const card = this.cards[index] as HTMLElement & { editMode?: boolean };
    if (!this.editMode()) {
      card.editMode = false;
      return card;
    }

    let wrapper = this.wrappers.get(card);
    if (!wrapper) {
      wrapper = document.createElement('hui-card-options') as HTMLElement & Record<string, unknown>;
      this.wrappers.set(card, wrapper);
    }
    wrapper.hass = this.hass;
    wrapper.lovelace = this.lovelace;
    wrapper.path = [this.index, index];
    card.editMode = true;
    if (card.parentElement !== wrapper) wrapper.appendChild(card);
    return wrapper;
  }

  private saveCards(cards: CardConfig[]): void {
    const lovelace = this.lovelaceView();
    const views = lovelace.config?.views;
    if (!lovelace.config || !views || this.index === undefined) return;

    const next = views.map((view, i) => (i === this.index ? { ...view, cards } : view));
    void lovelace.saveConfig?.({ ...lovelace.config, views: next });
  }

  private currentCards(): CardConfig[] {
    return this._config?.cards ?? [];
  }

  private place(from: number | undefined, region: Region, position: number): void {
    const cards = this.currentCards();
    if (from === undefined || !Number.isInteger(from)) return;
    if (isSameSlot(cards, from, region, position)) return;
    this.saveCards(moveCard(cards, from, region, position));
  }

  private onMoved(region: Region, indexes: number[], ev: SortableEvent): void {
    ev.stopPropagation();
    const { oldIndex, newIndex } = ev.detail;
    this.place(indexes[oldIndex], region, newIndex);
  }

  private onAdded(region: Region, ev: SortableEvent): void {
    ev.stopPropagation();
    this.place(ev.detail.data as number, region, ev.detail.index);
  }

  private onRemoved(ev: Event): void {
    // The receiving region handles the move through item-added.
    ev.stopPropagation();
  }

  private addCard(region: Region): void {
    this.pendingAdd = { region, count: this.currentCards().length };
    this.dispatchEvent(new CustomEvent('ll-create-card'));
  }

  // The card picker appends the new card without a region, so it is placed in the region it was added from.
  private applyPendingAdd(): void {
    const pending = this.pendingAdd;
    if (!pending) return;

    const cards = this.currentCards();
    if (cards.length < pending.count) {
      this.pendingAdd = undefined;
      return;
    }
    if (cards.length === pending.count) return;

    this.pendingAdd = undefined;
    const last = cards.length - 1;
    if (cards[last]?.view_layout?.region) return;
    this.saveCards(moveCard(cards, last, pending.region, Number.POSITIVE_INFINITY));
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('lovelace')) {
      this.toggleAttribute('edit-mode', this.editMode());
      if (this.editMode()) {
        this.loadEditor();
        this.updateScale();
      } else {
        this.pendingAdd = undefined;
      }
    }
    if (changed.has('hass') || changed.has('lovelace')) {
      for (const card of this.cards) {
        (card as HTMLElement & { hass?: unknown }).hass = this.hass;
      }
    }
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('_config')) this.applyPendingAdd();
    if (changed.has('_portrait')) this.updateScale();
  }

  private renderModules(indexes: number[]): TemplateResult {
    if (!this.editMode()) {
      return html`${indexes.map((i) => html`<div class="module">${this.cardElement(i)}</div>`)}`;
    }
    return html`${repeat(
      indexes,
      (i) => this.cards[i],
      (i) => html`<div class="module" .sortableData=${i}>${this.cardElement(i)}</div>`,
    )}`;
  }

  private renderRegion(region: Region, indexes: number[]): TemplateResult {
    const classes = `region ${region.replace('-', ' ')}`;
    if (!this.editMode()) {
      return html`<div class=${classes}><div class="container">${this.renderModules(indexes)}</div></div>`;
    }

    const body = html`<div class="container">
      <div class="label">${REGION_LABELS[region]}</div>
      ${this.renderModules(indexes)}
      <button class="add" title="Add card to ${REGION_LABELS[region]}" @click=${() => this.addCard(region)}>
        <ha-icon .icon=${'mdi:plus'}></ha-icon>
      </button>
    </div>`;

    return html`<div class=${classes}>
      ${this._sortable
        ? html`<ha-sortable
            draggable-selector=".module"
            invert-swap
            .rollback=${false}
            .options=${SORTABLE_OPTIONS}
            @item-moved=${(ev: SortableEvent) => this.onMoved(region, indexes, ev)}
            @item-added=${(ev: SortableEvent) => this.onAdded(region, ev)}
            @item-removed=${this.onRemoved}
          >
            ${body}
          </ha-sortable>`
        : body}
    </div>`;
  }

  private renderStage(): TemplateResult {
    const groups = groupByRegion(this._config?.cards ?? []);
    const only = (region: Region) => groups[region].filter((i) => this.cards[i]);

    return html`
      <div class="region top bar">
        ${this.renderRegion('top-left', only('top-left'))}
        ${this.renderRegion('top-center', only('top-center'))}
        ${this.renderRegion('top-right', only('top-right'))}
      </div>
      ${this.renderRegion('middle-center', only('middle-center'))}
      <div class="region bottom bar">
        ${this.renderRegion('bottom-left', only('bottom-left'))}
        ${this.renderRegion('bottom-center', only('bottom-center'))}
        ${this.renderRegion('bottom-right', only('bottom-right'))}
      </div>
    `;
  }

  protected render(): TemplateResult {
    if (!this.editMode()) {
      return html`<div class="viewport"><div class="stage">${this.renderStage()}</div></div>`;
    }

    const { width, height } = this.stageSize();
    const scale = this._scale;

    return html`
      <div class="toolbar">
        <span>Drag cards between regions, or use + to add one to a region.</span>
        <button @click=${this.toggleOrientation}>${this._portrait ? 'Portrait' : 'Landscape'}</button>
      </div>
      <div class="viewport" style="width:${width * scale}px;height:${height * scale}px">
        <div class="stage" style="width:${width}px;height:${height}px;transform:scale(${scale})">
          ${this.renderStage()}
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      margin: 0 auto;
      height: calc(100vh - 120px);
      min-height: 100%;
      background: #000;
      color: #aaa;
      font-family: 'Roboto Condensed', Roboto, sans-serif;
      font-weight: 400;
      font-size: 2em;
      line-height: 1.5em;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      --ha-card-background: transparent;
      --card-background-color: transparent;
      --ha-card-box-shadow: none;
      --ha-card-border-width: 0;
      --ha-card-border-color: transparent;
      --ha-card-border-radius: 0;
      --ha-card-backdrop-filter: none;
      --primary-text-color: #fff;
      --secondary-text-color: #999;
    }

    .viewport {
      position: absolute;
      inset: 0;
    }

    .stage {
      position: absolute;
      inset: 0;
      transform-origin: top left;
    }

    :host([edit-mode]) {
      height: auto;
      min-height: 0;
      padding-bottom: 24px;
    }

    :host([edit-mode]) .viewport {
      position: relative;
      inset: auto;
      margin: 0 auto;
      overflow: hidden;
      outline: 1px solid #444;
    }

    :host([edit-mode]) .stage {
      inset: auto;
      top: 0;
      left: 0;
    }

    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 8px 16px;
      font-size: 14px;
      line-height: 20px;
      font-family: Roboto, sans-serif;
      color: #999;
    }

    .toolbar button {
      font: inherit;
      color: #fff;
      background: transparent;
      border: 1px solid #666;
      border-radius: 16px;
      padding: 4px 12px;
      cursor: pointer;
    }

    ha-sortable {
      display: contents;
    }

    :host([edit-mode]) .container {
      min-width: 240px;
      min-height: 120px;
      border: 2px dashed #555;
      border-radius: 8px;
      box-sizing: border-box;
    }

    :host([edit-mode]) .region.top .container,
    :host([edit-mode]) .region.bottom .container {
      margin: 8px;
    }

    .label {
      font-size: 20px;
      line-height: 28px;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: #777;
      padding: 4px 12px;
      pointer-events: none;
    }

    .add {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 64px;
      margin: 12px auto;
      font-size: 32px;
      color: #fff;
      background: transparent;
      border: 2px dashed #888;
      border-radius: 50%;
      cursor: pointer;
    }

    .add:hover {
      border-style: solid;
    }

    .sortable-ghost {
      opacity: 0.4;
    }

    .region {
      position: absolute;
    }

    .region.right {
      right: 0;
      text-align: right;
    }

    .region.left {
      text-align: left;
    }

    .region.top {
      top: 0;
    }

    .region.bottom {
      bottom: 0;
    }

    .region.bar {
      display: flex;
      width: 100%;
      text-align: center;
    }

    .region.top.bar {
      align-items: flex-start;
    }

    .region.bottom.bar {
      align-items: flex-end;
    }

    .region.bar > .region {
      position: static;
    }

    .region.bar > .region.center {
      flex: 1;
      min-width: 0;
    }

    .region.middle.center {
      top: 50%;
      width: 100%;
      text-align: center;
      transform: translateY(-50%);
    }

    .region.center .module > * {
      display: block;
      width: 100%;
    }

    .region.top .container {
      margin-bottom: 25px;
    }

    .region.bottom .container {
      margin-top: 25px;
    }

    .container:empty {
      margin: 0;
    }

    .module {
      margin-bottom: 30px;
    }

    .region.bottom .module {
      margin-top: 30px;
      margin-bottom: 0;
    }
  `;
}
