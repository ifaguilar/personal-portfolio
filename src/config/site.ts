const githubUrl = "https://github.com/ifaguilar";
const sourceUrl = `${githubUrl}/personal-portfolio`;

export const site = {
  name: "Isaac Aguilar",
  jobTitle: "Full‑Stack Software Engineer",
  socialImage: "/og-image.png",
  email: "hello@isaacaguilar.dev",
  cvPath: "/isaac-aguilar-cv.pdf",
  githubUrl,
  linkedinUrl: "https://www.linkedin.com/in/ifaguilar",
  reposUrl: `${githubUrl}?tab=repositories`,
  sourceUrl,
  issuesUrl: `${sourceUrl}/issues/new`,
  efSetUrl: "https://cert.efset.org/en/BdEZet",
  workHours: { start: 9, end: 17 },
  utcOffset: -6,
} as const;
