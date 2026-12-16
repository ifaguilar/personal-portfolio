<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/brand/logo-full.svg">
    <img src="src/assets/brand/logo-full-light.svg" alt="Isaac Aguilar" width="240" height="42">
  </picture>
</h1>

<p align="center">
  Full‑stack software engineer designing, building and shipping web products.
</p>

<p align="center">
  <a href="https://isaacaguilar.dev"><strong>Visit isaacaguilar.dev</strong></a>
  ·
  <a href="https://isaacaguilar.dev/es/"><strong>Ver en español</strong></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.webp">
  <img src=".github/readme/home-light.webp" alt="The top of isaacaguilar.dev: the hero with the name, the tagline and the buttons to projects and contact">
</picture>

## What's on the site

One page, in English and Spanish:

- **Hero:** who I am, where I am and what I'm available for
- **Projects:** featured projects with light and dark screenshots, and a link to the rest on GitHub
- **Experience:** the companies and roles I've worked in
- **Tech stack:** the tools I use, grouped
- **About:** education and languages
- **Contact:** email with a copy button, my working hours shown in your time zone, and a contact form

A dock at the bottom moves between sections and switches the theme (light, dark or system) and the language. The 404 and 500 pages come in both languages too.

## How it's built

- **Static first.** Every page is an Astro component. There's no UI framework: interactivity is small TypeScript modules in `<script>` tags.
- **Motion only where CSS can't.** [Motion](https://motion.dev) animates the dock highlight, the hero entrance and the scroll reveals. It's loaded on demand, so a failed load costs only the animation, and the animations turn off when you prefer reduced motion.
- **One set of form rules.** The contact form checks its fields in the browser and again in an Astro Action, with the same rules, and sends the message through [Resend](https://resend.com).
- **Cheap to abuse-proof.** `netlify.toml` returns a 404 for common scanner paths, and Netlify edge functions block scanner user agents and limit each IP to 100 requests a minute, all before the server renders anything.
- **Social images from the real hero.** `pnpm social` screenshots the hero components into the Open Graph image for each language, so a shared link always matches the site.

## Stack

- [Astro 7](https://astro.build) with the Netlify adapter and sitemap, TypeScript 7
- [Tailwind CSS 4](https://tailwindcss.com), Lucide icons and the Outfit font
- [Motion](https://motion.dev) for animation
- Astro Actions, Zod and [Resend](https://resend.com) for the contact form
- [Netlify](https://www.netlify.com) hosting and edge functions
- [oxlint and oxfmt](https://oxc.rs) for linting and formatting

## Run it yourself

You need Node 26.13.1 or later and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev               # http://localhost:3000
```

| Variable            | Used for                                       |
| ------------------- | ---------------------------------------------- |
| `RESEND_API_KEY`    | Sending contact form email                     |
| `RESEND_FROM_EMAIL` | Sender address, on a domain verified in Resend |
| `RESEND_TO_EMAIL`   | Inbox that receives contact form messages      |

| Command                             | What it does                                                       |
| ----------------------------------- | ------------------------------------------------------------------ |
| `pnpm dev`                          | Start the dev server                                               |
| `pnpm build`                        | Build for production into `dist/`                                  |
| `pnpm preview`                      | Serve the production build locally                                 |
| `pnpm social`                       | Re-render the Open Graph images and LinkedIn banner (needs Chrome) |
| `pnpm lint` / `pnpm lint:fix`       | Type-check and lint                                                |
| `pnpm format` / `pnpm format:check` | Format the code                                                    |

Netlify builds the site from `netlify.toml`. Set the same environment variables in the Netlify site settings.

## Adding a project

Projects are one ordered list in `src/features/projects/data/projects.ts`, with each description in English and Spanish. A project with `featured: true` needs light and dark screenshots, and its type won't compile without them. Take them from the top of the project's home page at 1280 × 800 and device scale 2, save them as WebP at quality 90 and 1600 px wide, and put them in `src/assets/projects/`.

[AGENTS.md](AGENTS.md) describes the folder structure and the code conventions.

## License

[MIT](LICENSE)
