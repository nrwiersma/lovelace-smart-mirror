import { WeatherCard } from './weather-card';

if (!customElements.get('smart-mirror-weather')) {
  customElements.define('smart-mirror-weather', WeatherCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'smart-mirror-weather',
  name: 'Smart Mirror Weather',
  description: 'Current weather and a daily forecast from a Home Assistant weather entity, for smart mirrors.',
  preview: true,
});
