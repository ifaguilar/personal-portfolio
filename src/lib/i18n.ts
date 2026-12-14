import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from "astro:i18n";

export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const isLocale = (value: string | undefined): value is Locale =>
  locales.some((locale) => locale === value);

export const toLocale = (value: string | undefined): Locale =>
  isLocale(value) ? value : defaultLocale;

export const otherLocale = (locale: Locale): Locale =>
  locale === "en" ? "es" : "en";

export const intlLocale: Record<Locale, string> = {
  en: "en-US",
  es: "es-HN",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  es: "es_LA",
};

export const localeUrl = (locale: Locale, path = ""): string => {
  const url = new URL(getAbsoluteLocaleUrl(locale, path));
  if (!url.pathname.endsWith("/")) {
    url.pathname = `${url.pathname}/`;
  }
  return url.href;
};

export const localePath = (locale: Locale, path = ""): string => {
  const url = getRelativeLocaleUrl(locale, path);
  return url.endsWith("/") ? url : `${url}/`;
};

export const pathWithoutLocale = (pathname: string, locale: Locale): string => {
  const segments = pathname.split("/").filter(Boolean);
  if (locale !== defaultLocale && segments[0] === locale) {
    segments.shift();
  }
  return segments.join("/");
};

export const pick = <T>(copies: Record<Locale, T>, locale: Locale): T =>
  copies[locale];
