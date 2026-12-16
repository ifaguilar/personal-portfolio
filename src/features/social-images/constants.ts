import type { Locale } from "#/lib/i18n.ts";

export const openGraphSize = { width: 1200, height: 630 } as const;

const openGraphScale = 1.5;

const bannerSize = { width: 1584, height: 396 } as const;

const bannerScale = 1.2;

export type SocialImage = {
  name: string;
  locale: Locale;
  align: "start" | "end";
  size: { width: number; height: number };
  scale: number;
  output: string;
};

export const socialImages: SocialImage[] = [
  {
    name: "og-en",
    locale: "en",
    align: "start",
    size: openGraphSize,
    scale: openGraphScale,
    output: "public/social/og-en.png",
  },
  {
    name: "og-es",
    locale: "es",
    align: "start",
    size: openGraphSize,
    scale: openGraphScale,
    output: "public/social/og-es.png",
  },
  {
    name: "linkedin-banner",
    locale: "en",
    align: "end",
    size: bannerSize,
    scale: bannerScale,
    output: "src/assets/brand/linkedin-banner.png",
  },
];

export function openGraphPath(locale: Locale): string {
  return `/social/og-${locale}.png`;
}
