import { LitElement, css, html, nothing } from 'lit';
import './weather-editor';
import type { PropertyValues, TemplateResult } from 'lit';
import { ICON_URLS } from './icons';
import { conditionIcon, paddedTemp, roundTemp, splitForecast, supportsDailyForecast } from './forecast';
import type { ForecastEntry, WeatherEntity } from './forecast';

export interface WeatherCardConfig {
  type: string;
  entity: string;
  forecast_days?: number;
  show_details?: boolean;
}

interface Hass {
  states: Record<string, WeatherEntity | undefined>;
  locale?: { language?: string };
  connection: {
    subscribeMessage(cb: (msg: { forecast: ForecastEntry[] }) => void, msg: Record<string, unknown>): Promise<() => void>;
  };
}

const DEFAULT_FORECAST_DAYS = 3;

export class WeatherCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _forecast: { state: true },
  };

  hass?: Hass;
  _config?: WeatherCardConfig;
  _forecast: ForecastEntry[] = [];
  private _unsubscribe?: Promise<() => void>;
  private _subscribedTo?: string;

  static getStubConfig(hass?: Hass): Record<string, unknown> {
    const entity = Object.keys(hass?.states ?? {}).find((id) => id.startsWith('weather.'));
    return { entity: entity ?? '' };
  }

  static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement('smart-mirror-weather-editor');
  }

  setConfig(config: WeatherCardConfig): void {
    if (!config.entity) throw new Error('entity is required');
    this._config = config;
  }

  getCardSize(): number {
    return 3;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.subscribe();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubscribe();
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('hass') || changed.has('_config')) this.subscribe();
  }

  private entity(): WeatherEntity | undefined {
    return this._config ? this.hass?.states[this._config.entity] : undefined;
  }

  private subscribe(): void {
    const entity = this.entity();
    const id = this._config?.entity;
    if (!this.isConnected || !this.hass || !entity || !id) return;
    if (this._subscribedTo === id) return;

    this.unsubscribe();
    this._subscribedTo = id;

    if (!supportsDailyForecast(entity)) {
      this._forecast = entity.attributes.forecast ?? [];
      return;
    }

    this._unsubscribe = this.hass.connection.subscribeMessage(
      (msg) => (this._forecast = msg.forecast ?? []),
      { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: id },
    );
  }

  private unsubscribe(): void {
    this._unsubscribe?.then((fn) => fn()).catch(() => undefined);
    this._unsubscribe = undefined;
    this._subscribedTo = undefined;
  }

  private dayName(entry: ForecastEntry): string {
    return new Date(entry.datetime).toLocaleDateString(this.hass?.locale?.language, { weekday: 'long' });
  }

  protected render(): TemplateResult | typeof nothing {
    const config = this._config;
    const entity = this.entity();
    if (!config) return nothing;
    if (!entity) return html`<div class="error">Entity not found: ${config.entity}</div>`;

    const { today, upcoming } = splitForecast(this._forecast, config.forecast_days ?? DEFAULT_FORECAST_DAYS);
    const unit = entity.attributes.temperature_unit ?? '';
    const rainUnit = entity.attributes.precipitation_unit ?? 'mm';
    const showDetails = config.show_details ?? true;

    return html`
      <div class="weather">
        <div class="current">
          <img class="icon" src=${ICON_URLS[conditionIcon(entity.state)]} alt=${entity.state} />
          <span class="temp">${paddedTemp(entity.attributes.temperature)}<sup>&deg;</sup></span>
          ${showDetails && today
            ? html`<span class="info">
                <div><span class="type">Max:</span> ${roundTemp(today.temperature)}<span class="unit">${unit}</span></div>
                <div><span class="type">Min:</span> ${roundTemp(today.templow)}<span class="unit">${unit}</span></div>
                <div>
                  <span class="type">Rain:</span> ${Math.round(today.precipitation ?? 0)}<span class="unit">${rainUnit}</span>
                </div>
              </span>`
            : nothing}
        </div>
        ${upcoming.length
          ? html`<div class="forecast">
              ${upcoming.map(
                (entry) => html`<span>
                  <div class="day">${this.dayName(entry)}</div>
                  <img class="icon" src=${ICON_URLS[conditionIcon(entry.condition)]} alt=${entry.condition ?? ""} />
                  <div class="temp-range">
                    ${roundTemp(entry.temperature)}<sup>&deg;</sup> - ${roundTemp(entry.templow)}<sup>&deg;</sup>
                  </div>
                </span>`,
              )}
            </div>`
          : nothing}
      </div>
    `;
  }

  // Fonts are not bundled; the stacks fall back to common system fonts.
  static styles = css`
    :host {
      display: block;
      color: #ccc;
      font-size: 22px;
      line-height: 30px;
      font-weight: 300;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    .icon {
      width: 80px;
      height: 80px;
      vertical-align: middle;
    }

    .temp {
      color: #fff;
      font-family: var(--smart-mirror-time-font, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: 95px;
      line-height: 95px;
      margin-right: 10px;
      vertical-align: middle;
    }

    .temp sup {
      font-size: 30px;
      font-weight: 400;
      line-height: 30px;
      position: relative;
      top: -15px;
    }

    .info {
      display: inline-block;
      text-align: left;
      vertical-align: middle;
    }

    .info .type {
      display: inline-block;
      font-weight: 400;
      text-transform: uppercase;
      width: 60px;
    }

    .weather {
      display: flex;
      flex-direction: column;
    }

    .forecast {
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
    }

    .forecast > span {
      margin: 0 15px;
      text-align: center;
    }

    .forecast .icon {
      width: 60px;
      height: 60px;
    }

    .day,
    .temp-range {
      font-size: 20px;
      line-height: 25px;
    }

    .error {
      color: #f55;
    }
  `;
}
