import { GaugeCard } from './gauge-card';

if (!customElements.get('smart-mirror-gauge')) {
  customElements.define('smart-mirror-gauge', GaugeCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'smart-mirror-gauge',
  name: 'Smart Mirror Gauge',
  description: 'Configurable multi-bar arc gauge with a secondary bar, centre display and colour rules.',
  preview: true,
});
