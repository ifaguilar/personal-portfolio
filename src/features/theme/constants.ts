export const themeStorageKey = "theme";

export const themes = ["light", "dark", "system"] as const;

export type Theme = (typeof themes)[number];

export const defaultTheme: Theme = "system";

export const themeColors = {
  light: "#fafafa",
  dark: "#0a0a0a",
} as const;
