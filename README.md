# Personal Portfolio

Source for [isaacaguilar.dev](https://isaacaguilar.dev), Isaac Aguilar's portfolio: projects, blog posts and a contact form.

## Stack

- [Astro 7](https://astro.build) with React 19 islands, MDX and the Netlify adapter
- Tailwind CSS 4 and shadcn/ui on Base UI
- Astro Actions and [Resend](https://resend.com) for the contact form
- Netlify edge functions for bot filtering and rate limiting
- TypeScript, oxlint and oxfmt

## Getting started

You need Node 26 and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev               # http://localhost:3000
```

| Variable                                   | Used for                                               |
| ------------------------------------------ | ------------------------------------------------------ |
| `PUBLIC_GITHUB_URL`, `PUBLIC_LINKEDIN_URL` | Social links in the header, footer and contact section |
| `PUBLIC_CONTACT_EMAIL`                     | Public contact address                                 |
| `RESEND_API_KEY`                           | Sending contact form email                             |
| `RESEND_FROM_EMAIL`                        | Sender address, on a domain verified in Resend         |
| `RESEND_TO_EMAIL`                          | Inbox that receives contact form messages              |

## Scripts

| Command                             | What it does                       |
| ----------------------------------- | ---------------------------------- |
| `pnpm dev`                          | Start the dev server               |
| `pnpm build`                        | Build for production into `dist/`  |
| `pnpm preview`                      | Serve the production build locally |
| `pnpm lint` / `pnpm lint:fix`       | Type-check and lint                |
| `pnpm format` / `pnpm format:check` | Format the code                    |

## Adding content

Projects and blog posts are Markdown or MDX files:

- Projects: `src/features/projects/content/`
- Blog posts: `src/features/blog/content/`

Their frontmatter is validated by the schemas in `src/content.config.ts`. For example, a project:

```yaml
---
title: My Project
description: One-line summary
featured: true
links:
  - type: github
    href: https://github.com/you/my-project
technologies: [Astro, TypeScript]
order: 1
---
```

## Deployment

Netlify builds the site from `netlify.toml` (`pnpm run build` on Node 26). Set the same environment variables in the Netlify site settings.

## License

[MIT](LICENSE)
