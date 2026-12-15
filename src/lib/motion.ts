type Motion = typeof import("#/lib/motion-api.ts");

let motion: Promise<Motion | null> | undefined;

export function loadMotion(): Promise<Motion | null> {
  motion ??= import("#/lib/motion-api.ts").catch(() => null);

  return motion;
}

export function prefersReducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const easeOutQuint = { x1: 0.22, y1: 1, x2: 0.36, y2: 1 };

export const ease = [
  easeOutQuint.x1,
  easeOutQuint.y1,
  easeOutQuint.x2,
  easeOutQuint.y2,
] as const;

export const spring = { type: "spring", stiffness: 380, damping: 34 } as const;

export const instant = { duration: 0 } as const;

export const durations = {
  fade: 0.2,
  menu: 0.22,
} as const;

export const heroEntrance = {
  y: 14,
  duration: 0.55,
  stagger: 0.06,
  startDelay: 0.1,
} as const;

export const resultEntrance = {
  y: 12,
  duration: 0.5,
  stagger: 0.06,
} as const;

export const reveal = {
  y: 12,
  blur: 8,
  duration: 0.6,
  stagger: 0.06,
  margin: "0px 0px -15% 0px",
} as const;

export const motionOkClass = "motion-ok";

export const motionReadyAttribute = "data-motion-ready";

export const motionFailSafeMs = 3000;
