import { site } from "@/config/site";

export const en = {
  a11y: {
    newTab: "(opens in a new tab)",
  },
  meta: {
    title: `${site.name} · ${site.jobTitle}`,
    description:
      "Isaac Aguilar, a full‑stack software engineer in Tegucigalpa, Honduras (UTC−6), open to remote roles.",
  },
};

export type Copy = typeof en;
