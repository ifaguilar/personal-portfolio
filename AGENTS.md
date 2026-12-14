# Personal Portfolio

Isaac Aguilar's portfolio site at https://isaacaguilar.dev: a one-page site in English and Spanish (hero, projects, experience, tech stack, about, contact) and a contact form that emails the owner. It is being ported from an approved HTML prototype; until the port lands, the pages on `dev` are bare.

## Principles

- **Static first:** pages are Astro components; interactivity is small TypeScript modules in Astro `<script>` tags, no UI framework.
- **Content in files:** copy and structured content live in typed files next to their feature; MDX stays configured for future posts.
- **Cheap to abuse-proof:** bot probes are 404'd by `netlify.toml` redirects and edge functions filter scanners and rate-limit before SSR runs.

## Tech stack

Astro 7 (Netlify adapter, MDX, sitemap), TypeScript 7, Tailwind CSS 4, Astro Actions + Zod, Resend (email API), Netlify edge functions, oxlint, oxfmt, pnpm, Node 26.

## Commands

```bash
pnpm dev            # dev server on http://localhost:3000
pnpm build
pnpm preview
pnpm lint           # runs astro sync first, includes type checking
pnpm lint:fix
pnpm format
pnpm format:check
```

Copy `.env.example` to `.env` for local work; the contact form needs the Resend variables.

## Structure

```
src/
  pages/              Astro file routes (index, 404, 500)
  features/<name>/    code grouped by feature, one folder per section
  components/
    layouts/          page layouts
  actions/            Astro Actions (contact form → Resend)
  config/constants.ts site-wide constants and nav/contact items
netlify/edge-functions/ bot filter and rate limit
```

## Conventions

- Named constants, strings included, live in `config/constants.ts` or the feature's `constants/`.
- Env vars are declared in `src/env.d.ts`; only `PUBLIC_` ones reach the client.
- Import from `src` through the `@/` alias.
