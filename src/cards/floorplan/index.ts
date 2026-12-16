import { FloorplanCard } from './floorplan-card';

if (!customElements.get('smart-mirror-floorplan')) {
  customElements.define('smart-mirror-floorplan', FloorplanCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'smart-mirror-floorplan',
  name: 'Smart Mirror Floorplan',
  description: 'Lights, doors and room highlights placed over a house drawing.',
  preview: true,
});
