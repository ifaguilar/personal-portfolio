import hooked from "#/assets/apps/hooked.svg";
import resumeBuilder from "#/assets/apps/resume-builder.svg";
import { site } from "#/config/site.ts";
import type { FeaturedProject, Project } from "#/features/projects/types.ts";

const placeholderUrl = "https://example.com";

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: "hooked",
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
  {
    id: "ledgerly",
    name: "Ledgerly",
    color: "var(--color-emerald-600)",
    category: "finance",
    mark: {
      initials: "L",
      from: "var(--color-emerald-500)",
      to: "var(--color-emerald-700)",
    },
    description: {
      en: "A personal finance dashboard that syncs accounts, sorts transactions with your own rules, and forecasts next month's cash flow.",
      es: "Un dashboard de finanzas personales que sincroniza cuentas, clasifica transacciones con tus propias reglas y proyecta el flujo de caja del próximo mes.",
    },
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "tRPC",
      "Tailwind CSS",
    ],
    siteUrl: placeholderUrl,
    repoUrl: site.githubUrl,
  },
];

export const moreProjects: readonly Project[] = [
  {
    id: "pulse",
    name: "Pulse",
    color: "var(--color-yellow-500)",
    category: "devops",
    mark: {
      initials: "P",
      from: "var(--color-yellow-400)",
      to: "var(--color-yellow-700)",
    },
    description: {
      en: "An uptime monitor that checks endpoints every minute and posts incidents to Slack.",
      es: "Un monitor de disponibilidad que revisa endpoints cada minuto y publica incidentes en Slack.",
    },
    tags: ["Node.js", "PostgreSQL", "Docker", "GitHub Actions"],
    siteUrl: placeholderUrl,
    repoUrl: site.githubUrl,
  },
  {
    id: "cartly",
    name: "Cartly",
    color: "var(--color-orange-600)",
    category: "ecommerce",
    mark: {
      initials: "C",
      from: "var(--color-orange-400)",
      to: "var(--color-orange-700)",
    },
    description: {
      en: "A headless storefront with a cart that survives refreshes and a Stripe test-mode checkout.",
      es: "Una tienda headless con un carrito que sobrevive a las recargas y un checkout de Stripe en modo de prueba.",
    },
    tags: ["Next.js", "Stripe", "MongoDB", "Vercel"],
    siteUrl: placeholderUrl,
    repoUrl: site.githubUrl,
  },
];
