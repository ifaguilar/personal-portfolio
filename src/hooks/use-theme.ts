import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const listeners = new Set<() => void>();

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark" || value === "system";
}

function readTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY);
  return isTheme(stored) ? stored : "system";
}

// Keep in sync with the anti-flash script in base-layout.astro, which can't import this module.
function applyTheme(theme: Theme) {
  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle("dark", isDark);
}

function setTheme(theme: Theme) {
  localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme);
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY);

  function handleSystemChange() {
    if (readTheme() === "system") {
      applyTheme("system");
    }
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyTheme(readTheme());
      onChange();
    }
  }

  listeners.add(onChange);
  media.addEventListener("change", handleSystemChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(onChange);
    media.removeEventListener("change", handleSystemChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): Theme | undefined {
  return undefined;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);

  return {
    theme,
    setTheme,
  };
}
