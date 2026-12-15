import { animate, stagger } from "motion";

import {
  ease,
  heroEntrance,
  motionReadyAttribute,
  prefersReducedMotion,
} from "#/lib/motion.ts";

export function initHeroEntrance(): void {
  document.documentElement.setAttribute(motionReadyAttribute, "");

  const text = document.querySelector("[data-hero-text]");

  if (!text || prefersReducedMotion()) {
    return;
  }

  animate(
    [...text.children],
    { opacity: [0, 1], y: [heroEntrance.y, 0] },
    {
      duration: heroEntrance.duration,
      ease,
      delay: stagger(heroEntrance.stagger, {
        startDelay: heroEntrance.startDelay,
      }),
    },
  );
}
