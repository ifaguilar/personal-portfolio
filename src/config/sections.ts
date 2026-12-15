import type { LucideIconName } from "#/components/ui/icons.ts";

export const sections = [
  { id: "projects", icon: "layout-grid" },
  { id: "experience", icon: "briefcase" },
  { id: "stack", icon: "layers" },
  { id: "about", icon: "user" },
  { id: "contact", icon: "mail" },
] as const satisfies readonly { id: string; icon: LucideIconName }[];

export type SectionId = (typeof sections)[number]["id"];

export const homeSectionId = "home";
