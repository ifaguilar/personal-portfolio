import { animate, stagger } from "motion";

import { ease, prefersReducedMotion, resultEntrance } from "#/lib/motion.ts";

export function playResultEntrance(view: HTMLElement): void {
  if (prefersReducedMotion()) {
    return;
  }

  animate(
    [...view.children],
    { opacity: [0, 1], y: [resultEntrance.y, 0] },
    {
      duration: resultEntrance.duration,
      ease,
      delay: stagger(resultEntrance.stagger),
    },
  );
}
