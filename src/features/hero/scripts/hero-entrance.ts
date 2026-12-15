import {
  ease,
  heroEntrance,
  loadMotion,
  motionOkClass,
  motionReadyAttribute,
  prefersReducedMotion,
} from "#/lib/motion.ts";

export async function initHeroEntrance(): Promise<void> {
  const root = document.documentElement;
  const text = document.querySelector("[data-hero-text]");

  if (!text || prefersReducedMotion()) {
    root.setAttribute(motionReadyAttribute, "");
    return;
  }

  const motion = await loadMotion();

  if (!motion) {
    root.classList.remove(motionOkClass);
    return;
  }

  root.setAttribute(motionReadyAttribute, "");
  motion.animate(
    [...text.children],
    { opacity: [0, 1], y: [heroEntrance.y, 0] },
    {
      duration: heroEntrance.duration,
      ease,
      delay: motion.stagger(heroEntrance.stagger, {
        startDelay: heroEntrance.startDelay,
      }),
    },
  );
}
