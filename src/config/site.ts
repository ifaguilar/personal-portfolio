const githubUrl = import.meta.env.PUBLIC_GITHUB_URL;
const sourceUrl = `${githubUrl}/personal-portfolio`;

export const site = {
  name: "Isaac Aguilar",
  jobTitle: "Full‑Stack Software Engineer",
  socialImage: "/og-image.png",
  email: import.meta.env.PUBLIC_CONTACT_EMAIL,
  cvPath: "/isaac-aguilar-cv.pdf",
  githubUrl,
  linkedinUrl: import.meta.env.PUBLIC_LINKEDIN_URL,
  reposUrl: `${githubUrl}?tab=repositories`,
  sourceUrl,
  issuesUrl: `${sourceUrl}/issues/new`,
  efSetUrl: "#",
} as const;
