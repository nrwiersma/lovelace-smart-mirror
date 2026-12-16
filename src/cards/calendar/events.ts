export type RawEventTime = string | { date?: string; dateTime?: string };

export interface RawEvent {
  summary?: string;
  start: RawEventTime;
  end?: RawEventTime;
}

export interface CalendarEvent {
  title: string;
  start: Date;
  isAllDay: boolean;
  isToday: boolean;
}

interface ParsedTime {
  date: Date;
  isAllDay: boolean;
}

function parseTime(time: RawEventTime): ParsedTime {
  const value = typeof time === 'string' ? time : (time.dateTime ?? time.date ?? '');

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (dateOnly) {
    return { date: new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3])), isAllDay: true };
  }

  return { date: new Date(value), isAllDay: false };
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

// Events that began before today but are still running (multi-day) count as today.
export function toEvents(raw: RawEvent[], now: Date): CalendarEvent[] {
  const today = startOfDay(now);

  return raw
    .map((event) => {
      const start = parseTime(event.start);
      return {
        title: event.summary ?? '',
        start: start.date,
        isAllDay: start.isAllDay,
        isToday: startOfDay(start.date) <= today,
      };
    })
    .filter((event) => !Number.isNaN(event.start.getTime()));
}

export function mergeEvents(events: CalendarEvent[], maxEvents: number): CalendarEvent[] {
  const sorted = [...events].sort((a, b) => a.start.getTime() - b.start.getTime());
  return maxEvents > 0 ? sorted.slice(0, maxEvents) : sorted;
}
