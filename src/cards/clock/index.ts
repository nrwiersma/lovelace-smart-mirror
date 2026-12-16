import { ClockCard } from './clock-card';

if (!customElements.get('smart-mirror-clock')) {
  customElements.define('smart-mirror-clock', ClockCard);
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'smart-mirror-clock',
  name: 'Smart Mirror Clock',
  description: 'A large time with the date underneath, for smart mirrors.',
});
