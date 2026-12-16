import './calendar-editor';
import { CalendarCard } from './calendar-card';

if (!customElements.get('smart-mirror-calendar')) {
  customElements.define('smart-mirror-calendar', CalendarCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'smart-mirror-calendar',
  name: 'Smart Mirror Calendar',
  description: 'Upcoming events from Home Assistant calendars, for smart mirrors.',
  preview: true,
});
