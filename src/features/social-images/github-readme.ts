import { site } from "#/config/site.ts";
import { en as about } from "#/features/about/copy/en.ts";
import {
  githubAssetBase,
  techChipHeight,
  techChipSlug,
} from "#/features/social-images/constants.ts";
import { en as social } from "#/features/social-images/copy/en.ts";
import { en as stack } from "#/features/tech-stack/copy/en.ts";
import { stackGroups } from "#/features/tech-stack/data/stack.ts";

function escapeAttribute(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

function themedPicture(name: string, alt: string, attributes = ""): string {
  const source = `<source media="(prefers-color-scheme: dark)" srcset="${githubAssetBase}${name}-dark.png">`;
  const image = `<img src="${githubAssetBase}${name}-light.png" alt="${escapeAttribute(alt)}"${attributes}>`;

  return `<picture>${source}${image}</picture>`;
}

export function githubReadme(siteUrl: URL): string {
  const banner = themedPicture(
    "github-banner",
    `${site.jobTitle}. ${social.tagline}`,
  );
  const groups = stackGroups.map((group) => {
    const chips = group.items
      .map((tech) =>
        themedPicture(
          `stack-${techChipSlug(tech)}`,
          tech.name,
          ` height="${techChipHeight}"`,
        ),
      )
      .join("");

    return `### ${stack.groups[group.id]}\n\n${chips}`;
  });

  return [
    `<a href="${siteUrl.href}">${banner}</a>`,
    `## ${about.title}`,
    about.p1,
    about.p2,
    `**${about.nowLabel}** ${about.now}`,
    `## ${stack.title}`,
    ...groups,
  ].join("\n\n");
}
