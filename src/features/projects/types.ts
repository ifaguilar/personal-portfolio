import type { ProjectsCopy } from "#/features/projects/copy/en.ts";
import type { Locale } from "#/lib/i18n.ts";

export type Category = keyof ProjectsCopy["categories"];

export type ProjectMark =
  | { image: ImageMetadata }
  | { initials: string; from: string; to: string };

export type Project = {
  id: string;
  name: string;
  color: string;
  category: Category;
  mark: ProjectMark;
  description: Record<Locale, string>;
  tags: readonly string[];
  siteUrl: string;
  repoUrl: string;
};

export type FeaturedId = "hooked" | "resume-builder" | "ledgerly";

export type FeaturedProject = Project & { id: FeaturedId };
