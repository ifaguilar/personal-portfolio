import { site } from "#/config/site.ts";

export const en = {
  a11y: {
    newTab: "(opens in a new tab)",
    skip: "Skip to content",
  },
  contactMe: "Contact me",
  cvDownload: "Download CV",
  email: "Email",
  meta: {
    title: `${site.name} · ${site.jobTitle}`,
    description:
      "Isaac Aguilar, a full‑stack software engineer in Tegucigalpa, Honduras (UTC−6), open to remote roles.",
  },
  nav: {
    top: "Back to top",
    home: "Home",
    projects: "Projects",
    experience: "Experience",
    stack: "Tech stack",
    about: "About",
    contact: "Contact",
  },
  tryAgain: "Try again",
};

export type Copy = typeof en;
