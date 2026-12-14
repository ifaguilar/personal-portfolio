import { onSectionChange } from "@/features/dock/scripts/section-change";

export const initLanguageLink = (): void => {
  const link = document.querySelector<HTMLAnchorElement>(
    "[data-language-link]",
  );
  if (!link) {
    return;
  }
  onSectionChange((id) => {
    link.hash = id ?? "";
  });
};
