export interface FormatOptions {
  locale?: string;
  timeZone?: string;
}

// Tokens are matched longest first; text in [brackets] is output literally.
const TOKEN = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|m|ss|s|A|a/g;

export function formatDate(date: Date, format: string, options: FormatOptions = {}): string {
  const { locale, timeZone } = options;
  const parts = (opts: Intl.DateTimeFormatOptions): Record<string, string> => {
    const out: Record<string, string> = {};
    for (const p of new Intl.DateTimeFormat(locale, { timeZone, hourCycle: 'h23', ...opts }).formatToParts(date)) {
      out[p.type] = p.value;
    }
    return out;
  };
  const pad = (v: string) => v.padStart(2, '0');

  const numeric = parts({ year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const hour = Number(numeric.hour) % 24;
  const hour12 = String(hour % 12 || 12);
  const pm = hour >= 12;

  return format.replace(TOKEN, (token, literal?: string) => {
    switch (token) {
      case 'YYYY':
        return numeric.year;
      case 'YY':
        return numeric.year.slice(-2);
      case 'MMMM':
        return parts({ month: 'long' }).month;
      case 'MMM':
        return parts({ month: 'short' }).month;
      case 'MM':
        return pad(numeric.month);
      case 'M':
        return numeric.month;
      case 'dddd':
        return parts({ weekday: 'long' }).weekday;
      case 'ddd':
        return parts({ weekday: 'short' }).weekday;
      case 'DD':
        return pad(numeric.day);
      case 'D':
        return numeric.day;
      case 'HH':
        return pad(String(hour));
      case 'H':
        return String(hour);
      case 'hh':
        return pad(hour12);
      case 'h':
        return hour12;
      case 'mm':
        return pad(numeric.minute);
      case 'm':
        return numeric.minute;
      case 'ss':
        return pad(numeric.second);
      case 's':
        return numeric.second;
      case 'A':
        return pm ? 'PM' : 'AM';
      case 'a':
        return pm ? 'pm' : 'am';
      default:
        return literal ?? token;
    }
  });
}
