import type { Company } from "#/features/experience/types.ts";

export const companies: readonly Company[] = [
  {
    id: "tcevaluator",
    name: "TCEvaluator",
    url: "https://tcevaluator.com/",
    sector: "EdTech",
    mark: {
      initials: "TC",
      from: "oklch(0.586 0.227 281.34)",
      to: "oklch(0.356 0.172 285.76)",
    },
    dates: { en: "May 2025 – Nov 2026", es: "may 2025 – nov 2026" },
    details: { en: "Remote · Contract", es: "Remoto · Contrato" },
    roles: [
      {
        title: "Senior Full‑Stack Engineering Lead",
        dates: { en: "May 2026 – Nov 2026", es: "may 2026 – nov 2026" },
        bullets: [
          {
            en: "Automated deployments for 6 services with reusable CI/CD pipelines in GitHub Actions, Docker, Caddy and AWS, cutting deploy time from up to 30 minutes of manual work to under 3, with no failed deploys.",
            es: "Automaticé los deploys de 6 servicios con pipelines de CI/CD reutilizables en GitHub Actions, Docker, Caddy y AWS. El tiempo de deploy bajó de hasta 30 minutos de trabajo manual a menos de 3, sin ningún deploy fallido.",
          },
          {
            en: "Built, end to end, a chat-based AI agent prototype that narrows thousands of colleges to a student's top 3, using LLM tool calling across 15+ database tools.",
            es: "Desarrollé de principio a fin un prototipo de agente de IA conversacional que, con tool calling de LLM sobre más de 15 herramientas de base de datos, reduce miles de universidades a las 3 mejores opciones de cada estudiante.",
          },
          {
            en: "Standardized AI-assisted development across all company repositories with shared agent context, rules, skills, hooks and settings, plus automated PR review and CI checks, helping cut the release cycle from monthly to weekly.",
            es: "Estandaricé el desarrollo asistido por IA en todos los repositorios de la empresa. Configuré contexto compartido para agentes, reglas, skills, hooks y configuraciones, junto con revisión automatizada de PRs y checks de CI, lo que ayudó a pasar de releases mensuales a semanales.",
          },
        ],
        tags: [
          "Node.js",
          "Python",
          "Docker",
          "GitHub Actions",
          "AWS",
          "Sentry",
        ],
      },
      {
        title: "Frontend Developer",
        dates: { en: "May 2025 – Apr 2026", es: "may 2025 – abr 2026" },
        bullets: [
          {
            en: "Launched TCEvaluator with its first university clients in January 2026 after 3 months as the sole engineer, fixing failing evaluations across the FastAPI service, Node.js API and React frontend.",
            es: "Lancé TCEvaluator con sus primeros clientes universitarios en enero de 2026, después de 3 meses como único ingeniero, corrigiendo las evaluaciones fallidas en el servicio en FastAPI, la API en Node.js y el frontend en React.",
          },
          {
            en: "Improved OCR extraction accuracy from 70% to 94% across transcripts, certificates and military records by benchmarking GPT, Claude and Gemini models and tuning their prompts.",
            es: "Mejoré la precisión de la extracción por OCR del 70% al 94% en historiales académicos, certificados y expedientes militares, comparando modelos GPT, Claude y Gemini y ajustando sus prompts.",
          },
          {
            en: "Cut AI evaluation time from 6–7 minutes to about 1 by redesigning the LLM extraction and course-matching pipeline with async, parallel processing.",
            es: "Reduje el tiempo de cada evaluación con IA de 6–7 minutos a cerca de 1, rediseñando con procesamiento asíncrono y en paralelo el pipeline de LLM que extrae y busca equivalencias de cursos.",
          },
        ],
        tags: [
          "React",
          "TypeScript",
          "FastAPI",
          "Node.js",
          "LLM APIs",
          "Figma",
        ],
      },
    ],
  },
  {
    id: "ingenieria-digital",
    name: { text: "Ingeniería Digital", lang: "es" },
    url: "https://www.ingenieria.digital/",
    sector: "HealthTech · InsurTech",
    mark: {
      initials: "ID",
      from: "oklch(0.7299 0.1323 225.24)",
      to: "oklch(0.384 0.175 272.99)",
    },
    dates: { en: "Sep 2023 – May 2025", es: "sep 2023 – may 2025" },
    details: {
      en: "On-site (Tegucigalpa) · Full‑time",
      es: "Presencial (Tegucigalpa) · Tiempo completo",
    },
    roles: [
      {
        title: "Junior Full‑Stack Developer",
        dates: { en: "Sep 2023 – May 2025", es: "sep 2023 – may 2025" },
        bullets: [
          {
            en: [
              "Modernized the ",
              { text: "Red Medicatel", lang: "es" },
              " app (5,000+ users): upgraded React 16 to 18, adopted TypeScript and Vite, and refactored about 70% of the code, raising Lighthouse scores from the 30s to the 70s and cutting build time from 10 minutes to under 3.",
            ],
            es: [
              "Modernicé la app de ",
              { text: "Red Medicatel", lang: "es" },
              " (más de 5,000 usuarios): actualicé de React 16 a 18, adopté TypeScript y Vite y refactoricé cerca del 70% del código. Los puntajes de Lighthouse subieron de entre 30 y 40 a entre 70 y 80, y el build bajó de 10 minutos a menos de 3.",
            ],
          },
          {
            en: "Co-developed a shared component library adopted by 4+ projects, cutting typical feature development from about 2 weeks to 1.",
            es: "Desarrollé en equipo una librería de componentes compartida que adoptaron más de 4 proyectos. Con ella, desarrollar una funcionalidad típica pasó de tomar unas 2 semanas a 1.",
          },
          {
            en: "Researched, designed and built a real-time video call and chat module with WebRTC and WebSockets for a telemedicine platform that reached production in 4 months.",
            es: "Investigué, diseñé y construí con WebRTC y WebSockets el módulo de videollamadas y chat en tiempo real de una plataforma de telemedicina que salió a producción en 4 meses.",
          },
        ],
        tags: [
          "React",
          "TypeScript",
          "Vite",
          "Storybook",
          "WebRTC",
          "Socket.IO",
          "AWS Lambda",
        ],
      },
    ],
  },
];
