import { animate } from "motion";

import type { SectionId } from "#/config/sections.ts";
import { onSectionChange } from "#/features/dock/scripts/section-change.ts";
import {
  durations,
  instant,
  prefersReducedMotion,
  spring,
} from "#/lib/motion.ts";

function trackSection(bar: HTMLElement, highlight: HTMLElement): void {
  let current: SectionId | null = null;
  let placed = false;

  function place(id: SectionId | null, jump: boolean) {
    current = id;
    const reduce = prefersReducedMotion();
    const item =
      id === null ? null : bar.querySelector<HTMLElement>(`[data-nav="${id}"]`);

    if (!item) {
      animate(
        highlight,
        { opacity: 0 },
        reduce ? instant : { duration: durations.fade },
      );
      return;
    }

    animate(
      highlight,
      { x: item.offsetLeft, width: item.offsetWidth, opacity: 1 },
      jump || reduce || !placed ? instant : spring,
    );

    placed = true;
  }

  onSectionChange((id) => place(id, false));
  addEventListener("resize", () => place(current, true));
}

export function initDockHighlight(): void {
  const bar = document.querySelector<HTMLElement>("[data-dock-bar]");
  const highlight = bar?.querySelector<HTMLElement>("[data-dock-highlight]");

  if (!bar || !highlight) {
    return;
  }

  trackSection(bar, highlight);
}
