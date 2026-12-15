import type { IconName, LogoName } from "#/components/ui/icons.ts";
import type { StackCopy } from "#/features/tech-stack/copy/en.ts";

export type TechImage =
  | ImageMetadata
  | { light: ImageMetadata; dark: ImageMetadata };

export type TechItem = { name: string } & (
  | { icon: IconName }
  | { logo: LogoName }
  | { image: TechImage }
);

export type StackGroup = {
  id: keyof StackCopy["groups"];
  items: readonly TechItem[];
};
