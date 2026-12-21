import bashDark from "#/assets/logos/bash-dark.svg";
import bashLight from "#/assets/logos/bash-light.svg";
import claudeCode from "#/assets/logos/claude-code.svg";
import drizzleDark from "#/assets/logos/drizzle-dark.svg";
import drizzleLight from "#/assets/logos/drizzle-light.svg";
import fastapi from "#/assets/logos/fastapi.svg";
import figma from "#/assets/logos/figma.svg";
import gemini from "#/assets/logos/gemini.svg";
import git from "#/assets/logos/git.svg";
import mongodbDark from "#/assets/logos/mongodb-dark.svg";
import mongodbLight from "#/assets/logos/mongodb-light.svg";
import mysql from "#/assets/logos/mysql.svg";
import nextjsDark from "#/assets/logos/nextjs-dark.svg";
import nextjsLight from "#/assets/logos/nextjs-light.svg";
import nodejs from "#/assets/logos/nodejs.svg";
import oxc from "#/assets/logos/oxc.svg";
import pnpmDark from "#/assets/logos/pnpm-dark.svg";
import pnpmLight from "#/assets/logos/pnpm-light.svg";
import postgresql from "#/assets/logos/postgresql.svg";
import prismaDark from "#/assets/logos/prisma-dark.svg";
import prismaLight from "#/assets/logos/prisma-light.svg";
import python from "#/assets/logos/python.svg";
import reactDark from "#/assets/logos/react-dark.svg";
import reactLight from "#/assets/logos/react-light.svg";
import supabase from "#/assets/logos/supabase.svg";
import tailwindcss from "#/assets/logos/tailwindcss.svg";
import typescript from "#/assets/logos/typescript.svg";
import vite from "#/assets/logos/vite.svg";
import vitest from "#/assets/logos/vitest.svg";
import type { StackGroup } from "#/features/tech-stack/types.ts";

export const stackGroups: readonly StackGroup[] = [
  {
    id: "frontend",
    items: [
      { name: "TypeScript", image: typescript },
      { name: "Tailwind CSS", image: tailwindcss },
      { name: "React", image: { light: reactLight, dark: reactDark } },
      { name: "Astro", logo: "astro" },
      { name: "Vite", image: vite },
      { name: "Next.js", image: { light: nextjsLight, dark: nextjsDark } },
      { name: "TanStack Start", logo: "tanstack" },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", image: nodejs },
      { name: "Express", logo: "express" },
      { name: "Fastify", logo: "fastify" },
      { name: "Python", image: python },
      { name: "FastAPI", image: fastapi },
      { name: "REST APIs", icon: "globe" },
      { name: "WebSockets", icon: "plug" },
    ],
  },
  {
    id: "db",
    items: [
      { name: "PostgreSQL", image: postgresql },
      { name: "MySQL", image: mysql },
      { name: "MongoDB", image: { light: mongodbLight, dark: mongodbDark } },
      { name: "Prisma ORM", image: { light: prismaLight, dark: prismaDark } },
      {
        name: "Drizzle ORM",
        image: { light: drizzleLight, dark: drizzleDark },
      },
      { name: "SQLAlchemy", icon: "database" },
    ],
  },
  {
    id: "ai",
    items: [
      { name: "OpenAI API", logo: "openai" },
      { name: "Anthropic API", logo: "anthropic" },
      { name: "Gemini API", image: gemini },
      { name: "AI agents", icon: "bot" },
      { name: "Prompt engineering", icon: "message-square-text" },
    ],
  },
  {
    id: "cloud",
    items: [
      { name: "AWS", logo: "aws" },
      { name: "Docker", logo: "docker" },
      { name: "GitHub Actions", icon: "workflow" },
      { name: "Sentry", logo: "sentry" },
      { name: "Netlify", logo: "netlify" },
      { name: "Vercel", logo: "vercel" },
      { name: "Supabase", image: supabase },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Git", image: git },
      { name: "Vitest", image: vitest },
      { name: "Oxc", image: oxc },
      { name: "pnpm", image: { light: pnpmLight, dark: pnpmDark } },
      { name: "Claude Code", image: claudeCode },
      { name: "Codex", logo: "openai" },
      { name: "Figma", image: figma },
      { name: "Bash", image: { light: bashLight, dark: bashDark } },
    ],
  },
];
