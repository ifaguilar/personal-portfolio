import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from "astro:i18n";

export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const intlLocale: Record<Locale, string> = {
  en: "en-US",
  es: "es-HN",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  es: "es_LA",
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function otherLocale(locale: Locale): Locale {
  if (locale === "en") {
    return "es";
  }

  return "en";
}

export function localeUrl(locale: Locale, path = ""): string {
  const url = new URL(getAbsoluteLocaleUrl(locale, path));

  if (!url.pathname.endsWith("/")) {
    url.pathname = `${url.pathname}/`;
  }

  return url.href;
}

export function localePath(locale: Locale, path = ""): string {
  const url = getRelativeLocaleUrl(locale, path);

  return url.endsWith("/") ? url : `${url}/`;
}

export function pathWithoutLocale(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);

  if (locale !== defaultLocale && segments[0] === locale) {
    segments.shift();
  }

  return segments.join("/");
}

export function pick<T>(copies: Record<Locale, T>, locale: Locale): T {
  return copies[locale];
}
