import type { IconName, LogoName } from "@/components/ui/icons";
import type { StackCopy } from "@/features/tech-stack/copy/en";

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
