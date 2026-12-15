import {
  defaultTheme,
  themeColors,
  themeStorageKey,
  themes,
} from "#/features/theme/constants.ts";
import type { Theme } from "#/features/theme/constants.ts";
import {
  durations,
  ease,
  loadMotion,
  prefersReducedMotion,
} from "#/lib/motion.ts";

const menuOffset = 8;
const menuScale = 0.96;

function isTheme(value: string | null | undefined): value is Theme {
  return themes.some((theme) => theme === value);
}

function setUpThemeMenu(button: HTMLElement, menu: HTMLElement): void {
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: dark)");
  const meta = document.querySelector('meta[name="theme-color"]');
  const icons = [...button.querySelectorAll<HTMLElement>("[data-theme-icon]")];
  const items = [...menu.querySelectorAll<HTMLElement>("[data-theme-option]")];
  const stored = localStorage.getItem(themeStorageKey);
  let preference: Theme = isTheme(stored) ? stored : defaultTheme;
  let applied = false;

  function label() {
    const current = items.find(
      (item) => item.dataset.themeOption === preference,
    );

    button.setAttribute(
      "aria-label",
      `${button.dataset.themeLabel}: ${current?.textContent.trim()}`,
    );
  }

  function apply() {
    const dark =
      preference === "dark" || (preference === "system" && media.matches);
    root.classList.toggle("dark", dark);
    meta?.setAttribute("content", dark ? themeColors.dark : themeColors.light);
    const icon = preference === "system" ? "system" : dark ? "dark" : "light";
    const instant = !applied;
    applied = true;

    for (const element of icons) {
      if (instant) {
        element.style.transition = "none";
      }

      element.setAttribute(
        "aria-hidden",
        String(element.dataset.themeIcon !== icon),
      );

      if (instant) {
        element.getBoundingClientRect();
        element.style.removeProperty("transition");
      }
    }

    for (const item of items) {
      item.setAttribute(
        "aria-checked",
        String(item.dataset.themeOption === preference),
      );
    }

    label();
  }

  function open() {
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    (
      items.find((item) => item.getAttribute("aria-checked") === "true") ??
      items[0]
    )?.focus();

    if (!prefersReducedMotion()) {
      void animateOpen();
    }
  }

  async function animateOpen() {
    const motion = await loadMotion();

    motion?.animate(
      menu,
      { opacity: [0, 1], y: [menuOffset, 0], scale: [menuScale, 1] },
      { duration: durations.menu, ease },
    );
  }

  function close(focusButton: boolean) {
    if (menu.hidden) {
      return;
    }

    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");

    if (focusButton) {
      button.focus();
    }
  }

  button.addEventListener("click", () => {
    if (menu.hidden) {
      open();
    } else {
      close(false);
    }
  });

  for (const item of items) {
    item.addEventListener("click", () => {
      const choice = item.dataset.themeOption;

      if (isTheme(choice)) {
        preference = choice;
        localStorage.setItem(themeStorageKey, preference);
        apply();
      }

      close(true);
    });
  }

  menu.addEventListener("keydown", (event) => {
    const index = items.findIndex((item) => item === document.activeElement);

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      items[(index + step + items.length) % items.length]?.focus();
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      items.at(event.key === "Home" ? 0 : -1)?.focus();
    }

    if (event.key === "Escape") {
      close(true);
    }

    if (event.key === "Tab") {
      close(false);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    const { target } = event;

    if (
      !menu.hidden &&
      target instanceof Node &&
      !menu.contains(target) &&
      !button.contains(target)
    ) {
      close(false);
    }
  });

  media.addEventListener("change", apply);
  apply();
}

export function initThemeMenu(): void {
  const button = document.querySelector<HTMLElement>("[data-theme-button]");
  const menuId = button?.getAttribute("aria-controls");
  const menu = menuId ? document.getElementById(menuId) : null;

  if (!button || !menu) {
    return;
  }

  setUpThemeMenu(button, menu);
}
