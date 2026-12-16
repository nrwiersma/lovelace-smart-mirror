import { LitElement, html } from 'lit';
import type { TemplateResult } from 'lit';
import type { CalendarCardConfig } from './calendar-card';

const SCHEMA = [
  { name: 'entities', required: true, selector: { entity: { domain: 'calendar', multiple: true } } },
  { name: 'max_days', selector: { number: { min: 1, max: 31, mode: 'box' } } },
  { name: 'max_events', selector: { number: { min: 1, max: 100, mode: 'box' } } },
];

const LABELS: Record<string, string> = {
  entities: 'Calendars',
  max_days: 'Days to show',
  max_events: 'Maximum events',
};

export class CalendarCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  hass?: unknown;
  _config?: CalendarCardConfig;

  setConfig(config: CalendarCardConfig): void {
    this._config = config;
  }

  private changed(ev: CustomEvent<{ value: CalendarCardConfig }>): void {
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config: ev.detail.value }, bubbles: true, composed: true }),
    );
  }

  protected render(): TemplateResult {
    const data = { max_days: 5, max_events: 20, ...this._config };

    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${SCHEMA}
      .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
}

if (!customElements.get('smart-mirror-calendar-editor')) {
  customElements.define('smart-mirror-calendar-editor', CalendarCardEditor);
}
