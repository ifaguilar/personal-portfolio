import {
  ease,
  loadMotion,
  motionOkClass,
  prefersReducedMotion,
  reveal,
} from "#/lib/motion.ts";

type Motion = NonNullable<Awaited<ReturnType<typeof loadMotion>>>;

function clearRevealStyles(element: HTMLElement): void {
  requestAnimationFrame(() => {
    element.style.removeProperty("filter");
    element.style.removeProperty("transform");
  });
}

function revealBatch(motion: Motion, elements: HTMLElement[]): void {
  for (const [index, element] of elements.entries()) {
    void motion
      .animate(
        element,
        {
          opacity: [0, 1],
          filter: [`blur(${reveal.blur}px)`, "blur(0px)"],
          y: [reveal.y, 0],
        },
        { duration: reveal.duration, ease, delay: index * reveal.stagger },
      )
      .then(() => clearRevealStyles(element));
  }
}

export async function initReveal(): Promise<void> {
  const root = document.documentElement;
  const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];

  if (elements.length === 0 || prefersReducedMotion()) {
    return;
  }

  const motion = await loadMotion();

  if (!motion) {
    root.classList.remove(motionOkClass);
    return;
  }

  if (!root.classList.contains(motionOkClass)) {
    return;
  }

  let batch: HTMLElement[] = [];

  motion.inView(
    elements,
    (element) => {
      if (batch.length === 0) {
        queueMicrotask(() => {
          revealBatch(motion, batch);
          batch = [];
        });
      }

      if (element instanceof HTMLElement) {
        batch.push(element);
      }
    },
    { margin: reveal.margin },
  );
}
