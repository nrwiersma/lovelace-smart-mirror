import { LitElement, css, html, nothing } from 'lit';
import type { PropertyValues, TemplateResult } from 'lit';
import { mergeEvents, toEvents } from './events';
import type { CalendarEvent, RawEvent } from './events';

export interface CalendarCardConfig {
  type: string;
  entities: string[];
  max_days?: number;
  max_events?: number;
}

interface Hass {
  states: Record<string, unknown>;
  locale?: { language?: string };
  callApi<T>(method: 'GET', path: string): Promise<T>;
}

const DEFAULT_MAX_DAYS = 5;
const DEFAULT_MAX_EVENTS = 20;
const REFRESH_MS = 30 * 60 * 1000;
const RENDER_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export class CalendarCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _events: { state: true },
    _now: { state: true },
  };

  hass?: Hass;
  _config?: CalendarCardConfig;
  _events: RawEvent[] = [];
  _now = new Date();
  private _refreshTimer?: number;
  private _renderTimer?: number;
  private _loadedKey?: string;

  static getStubConfig(hass?: Hass): Record<string, unknown> {
    const entity = Object.keys(hass?.states ?? {}).find((id) => id.startsWith('calendar.'));
    return { entities: entity ? [entity] : [] };
  }

  static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement('smart-mirror-calendar-editor');
  }

  setConfig(config: CalendarCardConfig): void {
    const entities = typeof config.entities === 'string' ? [config.entities] : config.entities;
    if (!entities?.length) throw new Error('entities is required');
    this._config = { ...config, entities };
    this._loadedKey = undefined;
  }

  getCardSize(): number {
    return 4;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._refreshTimer = window.setInterval(() => this.load(true), REFRESH_MS);
    this._renderTimer = window.setInterval(() => (this._now = new Date()), RENDER_MS);
    this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._refreshTimer);
    window.clearInterval(this._renderTimer);
  }

  protected updated(changed: PropertyValues): void {
    if (changed.has('hass') || changed.has('_config')) this.load();
  }

  private async load(force = false): Promise<void> {
    const config = this._config;
    if (!this.isConnected || !this.hass || !config) return;

    const key = config.entities.join(',') + `|${config.max_days ?? DEFAULT_MAX_DAYS}`;
    if (!force && this._loadedKey === key) return;
    this._loadedKey = key;

    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(start.getTime() + ((config.max_days ?? DEFAULT_MAX_DAYS) + 1) * DAY_MS);
    const query = `?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;

    try {
      const results = await Promise.all(
        config.entities.map((id) => this.hass!.callApi<RawEvent[]>('GET', `calendars/${id}${query}`)),
      );
      this._events = results.flat();
    } catch {
      // Keep showing the last known events; the next change or refresh retries.
      this._loadedKey = undefined;
    }
  }

  private dateLabel(event: CalendarEvent): string {
    const locale = this.hass?.locale?.language;
    const date = event.start.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
    if (event.isAllDay) return date;

    const time = event.start.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return `${date} ${time}`;
  }

  protected render(): TemplateResult | typeof nothing {
    const config = this._config;
    if (!config) return nothing;

    const events = mergeEvents(toEvents(this._events, this._now), config.max_events ?? DEFAULT_MAX_EVENTS);
    if (!events.length) return html`<div class="empty">No upcoming events</div>`;

    const locale = this.hass?.locale?.language;

    return html`<table>
      ${events.map(
        (event) => html`<tr class=${event.isToday ? 'today' : ''}>
          <td class="dow">${event.start.toLocaleDateString(locale, { weekday: 'short' })}</td>
          <td class="date">${this.dateLabel(event)}</td>
          <td class="sep">|</td>
          <td class="title">${event.title}</td>
        </tr>`,
      )}
    </table>`;
  }

  static styles = css`
    :host {
      display: block;
      text-align: left;
      font-size: 20px;
      line-height: 24px;
      font-family: var(--smart-mirror-date-font, 'Roboto Condensed', 'Arial Narrow', Roboto, sans-serif);
    }

    table {
      border-collapse: separate;
      border-spacing: 0 8px;
    }

    td {
      padding: 0;
      white-space: nowrap;
    }

    .dow {
      color: #888;
      font-size: 14px;
      padding-right: 6px;
    }

    .today .dow {
      font-size: 20px;
    }

    .date {
      color: #fff;
    }

    .sep {
      color: #ccc;
      padding: 0 8px;
    }

    .title {
      color: #ccc;
      white-space: normal;
    }

    .empty {
      color: #888;
      font-size: 18px;
    }
  `;
}
