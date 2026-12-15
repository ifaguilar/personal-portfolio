import type { Locale } from "#/lib/i18n.ts";

export type Phrase = string | { text: string; lang: Locale };

export type Role = {
  title: string;
  dates: Record<Locale, string>;
  bullets: readonly Record<Locale, string | readonly Phrase[]>[];
  tags: readonly string[];
};

export type CompanyMark = {
  initials: string;
  from: string;
  to: string;
};

export type Company = {
  id: string;
  name: Phrase;
  url: string;
  sector: string;
  mark: CompanyMark;
  dates: Record<Locale, string>;
  details: Record<Locale, string>;
  roles: readonly Role[];
};
