import {
  ease,
  loadMotion,
  prefersReducedMotion,
  resultEntrance,
} from "#/lib/motion.ts";

export async function playResultEntrance(view: HTMLElement): Promise<void> {
  if (prefersReducedMotion()) {
    return;
  }

  const motion = await loadMotion();

  if (!motion) {
    return;
  }

  motion.animate(
    [...view.children],
    { opacity: [0, 1], y: [resultEntrance.y, 0] },
    {
      duration: resultEntrance.duration,
      ease,
      delay: motion.stagger(resultEntrance.stagger),
    },
  );
}
