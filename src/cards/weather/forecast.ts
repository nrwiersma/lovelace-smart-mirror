export interface ForecastEntry {
  datetime: string;
  condition?: string;
  temperature?: number;
  templow?: number;
  precipitation?: number;
}

export interface WeatherEntity {
  state: string;
  attributes: {
    temperature?: number;
    temperature_unit?: string;
    precipitation_unit?: string;
    supported_features?: number;
    forecast?: ForecastEntry[];
  };
}

export const FORECAST_DAILY = 1;

// Home Assistant conditions mapped to the bundled icon set in icons.ts.
const ICONS: Record<string, string> = {
  'clear-night': 'night-clear',
  cloudy: 'cloudy',
  exceptional: 'unknown',
  fog: 'fog',
  hail: 'sleet',
  lightning: 'tstorms',
  'lightning-rainy': 'tstorms',
  partlycloudy: 'partlycloudy',
  pouring: 'rain',
  rainy: 'rain',
  snowy: 'snow',
  'snowy-rainy': 'sleet',
  sunny: 'clear',
  windy: 'mostlycloudy',
  'windy-variant': 'mostlycloudy',
};

export function conditionIcon(condition: string | undefined): string {
  return (condition && ICONS[condition]) || 'unknown';
}

export function supportsDailyForecast(entity: WeatherEntity): boolean {
  return ((entity.attributes.supported_features ?? 0) & FORECAST_DAILY) !== 0;
}

export function roundTemp(value: number | undefined): string {
  return value === undefined ? '--' : String(Math.round(value));
}

export function paddedTemp(value: number | undefined): string {
  return value === undefined ? '--' : String(Math.round(value)).padStart(2, '0');
}

export interface WeatherView {
  today?: ForecastEntry;
  upcoming: ForecastEntry[];
}

// The first daily entry that is not in the past is treated as today; the rest are the forecast.
export function splitForecast(entries: ForecastEntry[], days: number, now: Date = new Date()): WeatherView {
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);

  const future = entries.filter((e) => {
    const t = new Date(e.datetime).getTime();
    return !Number.isNaN(t) && t >= startOfDay.getTime();
  });

  return { today: future[0], upcoming: future.slice(1, 1 + Math.max(days, 0)) };
}
