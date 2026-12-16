import { LitElement, css, html } from 'lit';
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

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('lovelace')) {
      this.toggleAttribute('edit-mode', Boolean((this.lovelace as { editMode?: boolean } | undefined)?.editMode));
    }
    if (changed.has('hass') || changed.has('lovelace')) {
      for (const card of this.cards) {
        (card as HTMLElement & { hass?: unknown }).hass = this.hass;
      }
    }
  }

  private renderRegion(region: Region, indexes: number[]): TemplateResult {
    return html`<div class="region ${region.replace('-', ' ')}">
      <div class="container">${indexes.map((i) => html`<div class="module">${this.cards[i]}</div>`)}</div>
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
      cursor: none;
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

    :host([edit-mode]) {
      cursor: auto;
    }

    :host([edit-mode]) .module {
      outline: 2px dashed rgba(255, 255, 255, 0.5);
      outline-offset: 4px;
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
      width: 100%;
      text-align: center;
    }

    .region.bar > .region {
      position: absolute;
    }

    .region.top.bar > .region {
      top: 0;
    }

    .region.bottom.bar > .region {
      bottom: 0;
    }

    .region.top.center,
    .region.bottom.center {
      left: 50%;
      transform: translateX(-50%);
    }

    .region.middle.center {
      top: 50%;
      width: 100%;
      text-align: center;
      transform: translateY(-50%);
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
