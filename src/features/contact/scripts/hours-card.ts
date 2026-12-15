import { site } from "#/config/site.ts";
import { hoursRefreshMs } from "#/features/contact/constants.ts";
import {
  formatClock,
  formatHourRange,
  nowHours,
  visitorOffset,
  visitorZoneCity,
} from "#/features/contact/lib/local-time.ts";
import {
  dayHours,
  overlapWindows,
  utcLabel,
} from "#/features/contact/lib/overlap.ts";
import type { HourWindow } from "#/features/contact/lib/overlap.ts";

const percent = 100;
const tenths = 10;
const half = 2;

type HoursParts = {
  card: HTMLElement;
  body: HTMLElement;
  summary: HTMLElement;
  wrap: HTMLElement;
  pill: HTMLElement;
  track: HTMLElement;
  yourTime: HTMLElement;
};

function clone(card: HTMLElement, name: string): HTMLElement {
  const template = card.querySelector<HTMLTemplateElement>(
    `template[data-segment="${name}"]`,
  );
  const node = template?.content.firstElementChild?.cloneNode(true);

  if (!(node instanceof HTMLElement)) {
    throw new Error(`Missing hours template: ${name}`);
  }

  return node;
}

function toPercent(hours: number): string {
  return `${(hours / dayHours) * percent}%`;
}

function segment(card: HTMLElement, kind: string, [start, end]: HourWindow) {
  const element = clone(card, kind);
  element.style.left = toPercent(start);
  element.style.width = toPercent(end - start);

  return element;
}

function summaryText(
  card: HTMLElement,
  locale: string,
  shift: number,
  overlaps: HourWindow[],
  total: number,
): string {
  const first = overlaps.at(0);
  const last = overlaps.at(-1);

  if (shift === 0) {
    return card.dataset.same ?? "";
  }

  if (!first || !last) {
    return card.dataset.none ?? "";
  }

  const [from] = first;
  const [, to] = last;
  const minutes = !Number.isInteger(from) || !Number.isInteger(to);
  const range = formatHourRange(locale, from, to, minutes);

  return (card.dataset.overlapText ?? "")
    .replace("{h}", String(Math.round(total * tenths) / tenths))
    .replace("{range}", range);
}

function render(parts: HoursParts): void {
  const { card, body, summary, wrap, pill, track, yourTime } = parts;
  const locale = card.dataset.locale ?? "en-US";
  const offset = visitorOffset();
  const overlap = overlapWindows(offset, site.utcOffset, site.workHours);
  const now = nowHours();
  const marker = clone(card, "now");
  marker.style.left = toPercent(now);

  body.hidden = false;
  track.replaceChildren(
    ...overlap.yours.map((window) => segment(card, "you", window)),
    ...overlap.mine.map((window) => segment(card, "me", window)),
    ...overlap.overlaps.map((window) => segment(card, "both", window)),
    marker,
  );

  for (const item of card.querySelectorAll<HTMLElement>("[data-legend]")) {
    const kind = item.dataset.legend;
    item.hidden =
      (kind === "both" && !overlap.showBoth) ||
      (kind === "me" && !overlap.showMe) ||
      (kind === "you" && !overlap.showYou);
  }

  summary.textContent = summaryText(
    card,
    locale,
    overlap.shift,
    overlap.overlaps,
    overlap.total,
  );

  const city = visitorZoneCity();
  const label = utcLabel(offset);
  const zone = city ? `${label} (${city})` : label;
  yourTime.textContent = (card.dataset.yourTime ?? "").replace("{tz}", zone);

  pill.textContent = `${card.dataset.now ?? ""} · ${formatClock(locale)}`;
  const width = wrap.clientWidth;
  const halfPill = pill.offsetWidth / half;
  const x = (now / dayHours) * width;
  pill.style.left = `${Math.min(Math.max(x, halfPill), width - halfPill)}px`;
}

export function initHoursCard(): void {
  const card = document.querySelector<HTMLElement>("[data-overlap]");
  const body = card?.querySelector<HTMLElement>("[data-overlap-body]");
  const summary = card?.querySelector<HTMLElement>("[data-overlap-summary]");
  const wrap = card?.querySelector<HTMLElement>("[data-track-wrap]");
  const pill = card?.querySelector<HTMLElement>("[data-now-pill]");
  const track = card?.querySelector<HTMLElement>("[data-track]");
  const yourTime = card?.querySelector<HTMLElement>("[data-your-time-line]");

  if (!card || !body || !summary || !wrap || !pill || !track || !yourTime) {
    return;
  }

  const parts = { card, body, summary, wrap, pill, track, yourTime };

  render(parts);
  setInterval(() => render(parts), hoursRefreshMs);
  addEventListener("resize", () => render(parts));
  void document.fonts.ready.then(() => render(parts));
}
