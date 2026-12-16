# Personal Portfolio

Isaac Aguilar's portfolio site at https://isaacaguilar.dev: a one-page site in English and Spanish (hero, projects, experience, tech stack, about, contact) and a contact form that emails the owner. It is live since Dec 2026; `main` deploys to Netlify and work branches off `dev`.

## Principles

- **Static first:** pages are Astro components; interactivity is small TypeScript modules in Astro `<script>` tags; no UI framework (no React, no Base UI). Motion animates what CSS can't, such as the dock highlight's spring, the hero entrance and the scroll reveals; it is loaded through `loadMotion()` in `lib/motion.ts`, never imported statically, so a failed load costs only the animation.
- **Content in files:** copy and structured content live in typed files next to their feature; MDX stays configured for future posts.
- **Cheap to abuse-proof:** bot probes are 404'd by `netlify.toml` redirects and edge functions filter scanners and rate-limit before SSR runs.

## Tech stack

Astro 7 (Netlify adapter, MDX, sitemap), TypeScript 7, Tailwind CSS 4, Motion, Astro Actions + Zod, Resend (email API), Netlify edge functions, oxlint, oxfmt, pnpm, Node 26.

## Commands

```bash
pnpm dev            # dev server on http://localhost:3000
pnpm build
pnpm preview
pnpm social         # re-render the OG images, LinkedIn banner and GitHub profile images and README (installed Chrome); run and commit after any hero copy or design change
pnpm lint           # runs astro sync first; type-checks .ts files, not .astro
pnpm lint:fix
pnpm format
pnpm format:check
```

Copy `.env.example` to `.env` for local work; the contact form needs the Resend variables.

## Structure

```
src/
  pages/              Astro file routes: `/` and `/es/` render the shared home page; 404, 500
  features/<name>/    code grouped by feature, one folder per section; `dock/` is the bottom nav, `theme/` its theme menu and the pre-paint theme script, `footer/` the site footer, `hero/` the hero and its entrance, `projects/` featured projects, project cards and the repository card, `experience/` the timeline of companies and roles, `tech-stack/` stack groups of tech chips, `about/` photo frame, intro, education and languages cards, `contact/` contact rows, copy button, hours card, the form with its shared rules (`form-rules.ts` for the browser, `schema.ts` for the Action) and the success and failure views, `errors/` the 404 and 500 pages in both languages (Spanish 404s for `/es/*` come from `netlify/edge-functions/spanish-not-found.ts`), `social-images/` the dev-only frame that `scripts/social-images.ts` screenshots into `public/social/` (committed, served), `generated/linkedin-banner.png` and `generated/github/` (git-ignored: the GitHub banner, a chip per stack item and the profile README, laid out like the `ifaguilar/ifaguilar` profile repo and copied there by hand)
  components/
    layouts/          base-layout (head), page-layout (skip link, dock, main, footer slot)
    ui/               shared components; icons.ts maps Lucide icons, brand icons and logos
    scripts/          shared browser scripts, each exporting an init function
    copy/             shared UI copy, `en.ts` and `es.ts` (typed against `en.ts`)
  actions/            the `contact` Action (form → Resend)
  config/             site.ts (name, title, email, CV path, links), sections.ts (section ids and icons)
  lib/                i18n.ts (locales, locale URLs, copy picker), motion.ts (reduced motion, ease, spring)
netlify/edge-functions/ bot filter and rate limit
```

## Conventions

- Named constants live in `config/` or the feature's `constants/`; UI copy lives in per-language files (`copy/en.ts`, `copy/es.ts`), never inline.
- Env vars are declared in `src/env.d.ts` and hold only server secrets (Resend); public values such as the email and social URLs are constants in `config/site.ts`.
- Import from `src` through the Node.js subpath import `#/` (`imports` in `package.json`), with the file extension: `#/config/site.ts`, `#/components/ui/icon.astro`.
- Recessed areas (inputs, photo frame, hours track) use the class pair `bg-recess shadow-recess`, not a component.
