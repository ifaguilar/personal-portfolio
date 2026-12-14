export const dayHours = 24;

const minutesPerHour = 60;

const minuteDigits = 2;

export type HourWindow = readonly [number, number];

export type Overlap = {
  shift: number;
  mine: HourWindow[];
  yours: HourWindow[];
  overlaps: HourWindow[];
  total: number;
  showBoth: boolean;
  showMe: boolean;
  showYou: boolean;
};

function wrapHour(hour: number): number {
  return ((hour % dayHours) + dayHours) % dayHours;
}

function covered(windows: readonly HourWindow[]): number {
  return windows.reduce((sum, [start, end]) => sum + end - start, 0);
}

export function splitWindow(start: number, length: number): HourWindow[] {
  if (start + length <= dayHours) {
    return [[start, start + length]];
  }

  return [
    [start, dayHours],
    [0, start + length - dayHours],
  ];
}

export function overlapWindows(
  visitorOffset: number,
  myOffset: number,
  hours: { start: number; end: number },
): Overlap {
  const shift = visitorOffset - myOffset;
  const mine = splitWindow(
    wrapHour(hours.start + shift),
    hours.end - hours.start,
  );
  const yours: HourWindow[] = [[hours.start, hours.end]];
  const overlaps: HourWindow[] = [];

  for (const [a, b] of mine) {
    for (const [c, d] of yours) {
      const start = Math.max(a, c);
      const end = Math.min(b, d);

      if (end > start) {
        overlaps.push([start, end]);
      }
    }
  }

  const total = covered(overlaps);

  return {
    shift,
    mine,
    yours,
    overlaps,
    total,
    showBoth: total > 0,
    showMe: covered(mine) !== total,
    showYou: covered(yours) !== total,
  };
}

export function utcLabel(offset: number): string {
  const sign = offset >= 0 ? "+" : "−";
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * minutesPerHour);
  const suffix = minutes
    ? `:${String(minutes).padStart(minuteDigits, "0")}`
    : "";

  return `UTC${sign}${hours}${suffix}`;
}
