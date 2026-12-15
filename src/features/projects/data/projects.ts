import hooked from "#/assets/apps/hooked.svg";
import resumeBuilder from "#/assets/apps/resume-builder.svg";
import hookedDark from "#/assets/projects/hooked-dark.webp";
import hookedLight from "#/assets/projects/hooked-light.webp";
import resumeBuilderDark from "#/assets/projects/resume-builder-dark.webp";
import resumeBuilderLight from "#/assets/projects/resume-builder-light.webp";
import { site } from "#/config/site.ts";
import type { Project } from "#/features/projects/types.ts";

export const projects: readonly Project[] = [
  {
    id: "hooked",
    featured: true,
    screenshot: { light: hookedLight, dark: hookedDark },
    name: "Hooked",
    color: "var(--color-red-600)",
    category: "entertainment",
    mark: { image: hooked },
    description: {
      en: "Browse popular, trending and top-rated movies, TV shows and people, with data from TMDB. Every page is server-rendered and cached on the CDN, and the API token never reaches the browser.",
      es: "Explora películas, series y personas populares, en tendencia y mejor valoradas, con datos de TMDB. Cada página se renderiza en el servidor y se cachea en la CDN, y el token de la API nunca llega al navegador.",
    },
    tags: [
      "TanStack Start",
      "React",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Netlify",
    ],
    siteUrl: "https://ifaguilar-hooked.netlify.app/",
    repoUrl: `${site.githubUrl}/hooked`,
  },
  {
    id: "resume-builder",
    featured: true,
    screenshot: { light: resumeBuilderLight, dark: resumeBuilderDark },
    name: "Resume Builder",
    color: "var(--color-purple-700)",
    category: "productivity",
    mark: { image: resumeBuilder },
    description: {
      en: "A free, open-source resume builder that makes ATS-safe PDFs, checked word for word in CI. Fill in a form, watch the PDF update as you type, and keep your resume as a JSON Resume file. No account and no server: your data stays in your browser.",
      es: "Un creador de currículums gratuito y de código abierto que genera PDFs compatibles con ATS, verificados palabra por palabra en CI. Llena un formulario, mira el PDF actualizarse mientras escribes y guarda tu currículum como un archivo JSON Resume. Sin cuenta y sin servidor: tus datos se quedan en tu navegador.",
    },
    tags: [
      "React",
      "TanStack Router",
      "TypeScript",
      "React PDF",
      "Tailwind CSS",
      "Vite",
    ],
    siteUrl: "https://resume-builder.isaacaguilar.dev",
    repoUrl: `${site.githubUrl}/resume-builder`,
  },
];
