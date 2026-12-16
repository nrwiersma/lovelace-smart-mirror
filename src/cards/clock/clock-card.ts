import { LitElement, css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { formatDate } from './format';

export interface ClockCardConfig {
  type: string;
  time_format?: string;
  date_format?: string;
  time_zone?: string;
}

interface Hass {
  locale?: { language?: string };
}

const DEFAULT_TIME_FORMAT = 'HH:mm';
const DEFAULT_DATE_FORMAT = 'dddd, MMMM D';

export class ClockCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _now: { state: true },
  };

  hass?: Hass;
  _config?: ClockCardConfig;
  _now = new Date();
  private _timer?: number;

  static getStubConfig(): Record<string, unknown> {
    return {};
  }

  setConfig(config: ClockCardConfig): void {
    if (config.time_zone) {
      try {
        new Intl.DateTimeFormat(undefined, { timeZone: config.time_zone });
      } catch {
        throw new Error(`Invalid time_zone: ${config.time_zone}`);
      }
    }
    this._config = config;
  }

  getCardSize(): number {
    return 2;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._now = new Date();
    this._timer = window.setInterval(() => (this._now = new Date()), 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this._config) return nothing;

    const options = { locale: this.hass?.locale?.language, timeZone: this._config.time_zone };
    return html`
      <div class="clock">
        <div class="time">${formatDate(this._now, this._config.time_format ?? DEFAULT_TIME_FORMAT, options)}</div>
        <div class="date">${formatDate(this._now, this._config.date_format ?? DEFAULT_DATE_FORMAT, options)}</div>
      </div>
    `;
  }

  // Fonts are not bundled; the stacks fall back to common system fonts.
  static styles = css`
    :host {
      display: block;
      font-size: 30px;
      line-height: 35px;
      font-weight: 300;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    .time {
      color: #fff;
      font-family: var(--smart-mirror-time-font, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: 95px;
      line-height: 95px;
      letter-spacing: 0;
    }

    .date {
      color: #ccc;
    }
  `;
}
