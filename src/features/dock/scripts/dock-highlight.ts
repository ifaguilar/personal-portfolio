import type { SectionId } from "#/config/sections.ts";
import { onSectionChange } from "#/features/dock/scripts/section-change.ts";
import {
  durations,
  instant,
  loadMotion,
  prefersReducedMotion,
  spring,
} from "#/lib/motion.ts";

function trackSection(bar: HTMLElement, highlight: HTMLElement): void {
  let current: SectionId | null = null;
  let placed = false;

  async function place(id: SectionId | null, jump: boolean) {
    current = id;
    const reduce = prefersReducedMotion();
    const item =
      id === null ? null : bar.querySelector<HTMLElement>(`[data-nav="${id}"]`);
    const motion = await loadMotion();

    if (!motion) {
      highlight.style.opacity = item ? "1" : "0";

      if (item) {
        highlight.style.width = `${item.offsetWidth}px`;
        highlight.style.transform = `translateX(${item.offsetLeft}px)`;
      }

      return;
    }

    if (!item) {
      motion.animate(
        highlight,
        { opacity: 0 },
        reduce ? instant : { duration: durations.fade },
      );
      return;
    }

    motion.animate(
      highlight,
      { x: item.offsetLeft, width: item.offsetWidth, opacity: 1 },
      jump || reduce || !placed ? instant : spring,
    );

    placed = true;
  }

  onSectionChange((id) => void place(id, false));
  addEventListener("resize", () => void place(current, true));
}

export function initDockHighlight(): void {
  const bar = document.querySelector<HTMLElement>("[data-dock-bar]");
  const highlight = bar?.querySelector<HTMLElement>("[data-dock-highlight]");

  if (!bar || !highlight) {
    return;
  }

  void loadMotion();
  trackSection(bar, highlight);
}
