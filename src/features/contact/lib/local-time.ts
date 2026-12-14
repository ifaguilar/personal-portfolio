const minutesPerHour = 60;

function atHour(hour: number): Date {
  const now = new Date();

  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    Math.round(hour * minutesPerHour),
  );
}

export function visitorOffset(): number {
  return -new Date().getTimezoneOffset() / minutesPerHour;
}

export function visitorZoneCity(): string {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return zone.split("/").at(-1)?.replaceAll("_", " ") ?? "";
}

export function nowHours(): number {
  const now = new Date();

  return now.getHours() + now.getMinutes() / minutesPerHour;
}

export function formatHourRange(
  locale: string,
  from: number,
  to: number,
  minutes = false,
): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    ...(minutes && { minute: "2-digit" }),
  }).formatRange(atHour(from), atHour(to));
}

export function formatClock(locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}
