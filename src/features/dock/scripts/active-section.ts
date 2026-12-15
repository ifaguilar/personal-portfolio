import { homeSectionId, sections } from "#/config/sections.ts";
import type { SectionId } from "#/config/sections.ts";
import { emitSectionChange } from "#/features/dock/scripts/section-change.ts";

const observerMargin = "-45% 0px -50% 0px";

function isSectionId(id: string): id is SectionId {
  return sections.some((section) => section.id === id);
}

export function initActiveSection(): void {
  const navItems = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
  const targets = [homeSectionId, ...sections.map(({ id }) => id)]
    .map((id) => document.getElementById(id))
    .filter((target) => target !== null);
  let current: string | null = null;

  function setActive(id: string) {
    if (id === current) {
      return;
    }

    current = id;

    for (const item of navItems) {
      if (item.dataset.nav === id) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    }

    emitSectionChange(isSectionId(id) ? id : null);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    { rootMargin: observerMargin },
  );

  for (const target of targets) {
    observer.observe(target);
  }
}
