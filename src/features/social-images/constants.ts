import type { Locale } from "#/lib/i18n.ts";

export const openGraphSize = { width: 1200, height: 630 } as const;

const openGraphScale = 1.5;

const bannerSize = { width: 1584, height: 396 } as const;

const bannerScale = 1;

const githubBannerSize = { width: 2560, height: 640 } as const;

const githubScale = 2;

export type SocialImage = {
  name: string;
  locale: Locale;
  kind: "open-graph" | "linkedin-banner" | "github-banner";
  theme: "light" | "dark";
  capture: "viewport" | "content";
  size: { width: number; height: number };
  scale: number;
  output: string;
};

export const socialImages: SocialImage[] = [
  {
    name: "og-en",
    locale: "en",
    kind: "open-graph",
    theme: "dark",
    capture: "viewport",
    size: openGraphSize,
    scale: openGraphScale,
    output: "public/social/og-en.png",
  },
  {
    name: "og-es",
    locale: "es",
    kind: "open-graph",
    theme: "dark",
    capture: "viewport",
    size: openGraphSize,
    scale: openGraphScale,
    output: "public/social/og-es.png",
  },
  {
    name: "linkedin-banner",
    locale: "en",
    kind: "linkedin-banner",
    theme: "dark",
    capture: "viewport",
    size: bannerSize,
    scale: bannerScale,
    output: "generated/linkedin-banner.png",
  },
  ...(["light", "dark"] as const).map((theme): SocialImage => ({
    name: `github-banner-${theme}`,
    locale: "en",
    kind: "github-banner",
    theme,
    capture: "content",
    size: githubBannerSize,
    scale: githubScale,
    output: `generated/github/github-banner-${theme}.png`,
  })),
];

export function openGraphPath(locale: Locale): string {
  return `/social/og-${locale}.png`;
}
