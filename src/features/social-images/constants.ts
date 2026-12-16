import { stackGroups } from "#/features/tech-stack/data/stack.ts";
import type { TechItem } from "#/features/tech-stack/types.ts";
import type { Locale } from "#/lib/i18n.ts";

export const openGraphSize = { width: 1200, height: 630 } as const;

const openGraphScale = 1.5;

const bannerSize = { width: 1584, height: 396 } as const;

const bannerScale = 1;

const githubBannerSize = { width: 2560, height: 640 } as const;

const githubScale = 2;

const techChipSize = { width: 800, height: 160 } as const;

const themes = ["light", "dark"] as const;

export const githubAssetBase =
  "https://raw.githubusercontent.com/ifaguilar/ifaguilar/main/assets/";

export const techChipHeight = 44;

export type SocialImage = {
  name: string;
  locale: Locale;
  theme: (typeof themes)[number];
  capture: "viewport" | "content";
  size: { width: number; height: number };
  scale: number;
  output: string;
} & (
  | { kind: "open-graph" | "linkedin-banner" | "github-banner" }
  | { kind: "tech-chip"; tech: TechItem }
);

export function techChipSlug(tech: TechItem): string {
  return tech.name
    .toLowerCase()
    .replaceAll(".", "")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");
}

const techItems = stackGroups.flatMap((group) => group.items);
const techSlugs = techItems.map(techChipSlug);

if (new Set(techSlugs).size !== techSlugs.length) {
  throw new Error("Two stack items share a chip file name.");
}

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
  ...themes.map((theme): SocialImage => ({
    name: `github-banner-${theme}`,
    locale: "en",
    kind: "github-banner",
    theme,
    capture: "content",
    size: githubBannerSize,
    scale: githubScale,
    output: `generated/github/assets/github-banner-${theme}.png`,
  })),
  ...techItems.flatMap((tech) =>
    themes.map((theme): SocialImage => ({
      name: `stack-${techChipSlug(tech)}-${theme}`,
      locale: "en",
      kind: "tech-chip",
      tech,
      theme,
      capture: "content",
      size: techChipSize,
      scale: githubScale,
      output: `generated/github/assets/stack-${techChipSlug(tech)}-${theme}.png`,
    })),
  ),
];

export function openGraphPath(locale: Locale): string {
  return `/social/og-${locale}.png`;
}
