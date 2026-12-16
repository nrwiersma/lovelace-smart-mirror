import { LitElement, css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { groupByRegion } from './regions';
import type { CardConfig, Region } from './regions';

interface ViewConfig {
  type: string;
  cards?: CardConfig[];
}

export class SmartMirrorLayout extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    narrow: { attribute: false },
    index: { attribute: false },
    cards: { attribute: false },
    _config: { state: true },
  };

  hass?: unknown;
  lovelace?: unknown;
  narrow?: boolean;
  index?: number;
  cards: HTMLElement[] = [];
  _config?: ViewConfig;

  setConfig(config: ViewConfig): void {
    this._config = config;
  }

  private editMode(): boolean {
    return Boolean((this.lovelace as { editMode?: boolean } | undefined)?.editMode);
  }

  private editorLoaded = false;

  private loadEditor(): void {
    if (this.editorLoaded) return;
    this.editorLoaded = true;

    // hui-card-options is only registered once an editable view has been created.
    const loader = document.createElement('hui-masonry-view') as HTMLElement & {
      lovelace?: unknown;
      willUpdate?: (changed: Map<string, unknown>) => void;
    };
    loader.lovelace = { editMode: true };
    loader.willUpdate?.(new Map());
  }

  private cardElement(index: number): HTMLElement {
    const card = this.cards[index] as HTMLElement & { editMode?: boolean };
    if (!this.editMode()) {
      card.editMode = false;
      return card;
    }

    const wrapper = document.createElement('hui-card-options') as HTMLElement & Record<string, unknown>;
    wrapper.hass = this.hass;
    wrapper.lovelace = this.lovelace;
    wrapper.path = [this.index, index];
    card.editMode = true;
    wrapper.appendChild(card);
    return wrapper;
  }

  private addCard(): void {
    this.dispatchEvent(new CustomEvent('ll-create-card'));
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('lovelace')) {
      this.toggleAttribute('edit-mode', this.editMode());
      if (this.editMode()) this.loadEditor();
    }
    if (changed.has('hass') || changed.has('lovelace')) {
      for (const card of this.cards) {
        (card as HTMLElement & { hass?: unknown }).hass = this.hass;
      }
    }
  }

  private renderRegion(region: Region, indexes: number[]): TemplateResult {
    return html`<div class="region ${region.replace('-', ' ')}">
      <div class="container">${indexes.map((i) => html`<div class="module">${this.cardElement(i)}</div>`)}</div>
    </div>`;
  }

  protected render(): TemplateResult {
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
      ${this.editMode()
        ? html`<ha-fab .label=${'Add card'} extended @click=${this.addCard}>
            <ha-icon slot="icon" .icon=${'mdi:plus'}></ha-icon>
          </ha-fab>`
        : nothing}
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

    ha-fab {
      position: fixed;
      right: calc(16px + env(safe-area-inset-right));
      bottom: calc(16px + env(safe-area-inset-bottom));
      z-index: 1;
    }

    :host([edit-mode]) .region {
      min-width: 80px;
      min-height: 40px;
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
