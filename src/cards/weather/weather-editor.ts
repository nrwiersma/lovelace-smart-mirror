import { LitElement, html } from 'lit';
import type { TemplateResult } from 'lit';
import type { WeatherCardConfig } from './weather-card';

const SCHEMA = [
  { name: 'entity', required: true, selector: { entity: { domain: 'weather' } } },
  { name: 'forecast_days', selector: { number: { min: 0, max: 6, mode: 'box' } } },
  { name: 'show_details', selector: { boolean: {} } },
];

const LABELS: Record<string, string> = {
  entity: 'Weather entity',
  forecast_days: 'Forecast days',
  show_details: 'Show max, min and rain',
};

export class WeatherCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  hass?: unknown;
  _config?: WeatherCardConfig;

  setConfig(config: WeatherCardConfig): void {
    this._config = config;
  }

  private changed(ev: CustomEvent<{ value: WeatherCardConfig }>): void {
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config: ev.detail.value }, bubbles: true, composed: true }),
    );
  }

  protected render(): TemplateResult {
    const data = { forecast_days: 3, show_details: true, ...this._config };

    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${SCHEMA}
      .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
}

if (!customElements.get('smart-mirror-weather-editor')) {
  customElements.define('smart-mirror-weather-editor', WeatherCardEditor);
}
