# Personal Portfolio

Isaac Aguilar's portfolio site at https://isaacaguilar.dev: a home page (hero, projects, about, contact), project pages and blog posts written in Markdown/MDX, and a contact form that emails the owner.

## Principles

- **Static first:** pages are Astro; React islands only where something is interactive (navigation, theme menu).
- **Content in files:** projects and posts are Markdown/MDX content collections validated by Zod schemas.
- **Cheap to abuse-proof:** bot probes are 404'd by `netlify.toml` redirects and edge functions filter scanners and rate-limit before SSR runs.

## Tech stack

Astro 7 (Netlify adapter, MDX, React 19, sitemap), TypeScript 7, Tailwind CSS 4, shadcn/ui on Base UI, Astro Actions + Zod, Resend (email API), Netlify edge functions, oxlint, oxfmt, pnpm, Node 26.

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
  pages/              Astro file routes (index, projects/, blog/, 404, 500)
  features/<name>/    code grouped by feature: home sections, projects and blog content
  components/
    astro/            shared Astro components (header, footer, contact form)
    react/            interactive islands
    layouts/          page layouts
    ui/               shadcn components; don't hand-edit
  actions/            Astro Actions (contact form → Resend)
  config/constants.ts site-wide constants and nav/contact items
  content.config.ts   collection schemas
netlify/edge-functions/ bot filter and rate limit
```

## Conventions

- Named constants, strings included, live in `config/constants.ts` or the feature's `constants/`.
- Env vars are declared in `src/env.d.ts`; only `PUBLIC_` ones reach the client.
- Import from `src` through the `@/` alias.
- Comments only for a non-obvious why.
- Tailwind classes inline; a component for a repeated look, `cn()` for conditions.

## Workflow

- Branch from `dev` (`feat/`, `fix/`, `chore/`, `ci/`, `docs/`) and open PRs into `dev`. Conventional Commits.
- Before finishing, run `pnpm lint:fix` and `pnpm format`.
