import type { APIRoute, GetStaticPaths } from "astro";

import { githubReadme } from "#/features/social-images/github-readme.ts";

export const getStaticPaths = (() => {
  if (import.meta.env.PROD) {
    return [];
  }

  return [{ params: { file: "README" } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("The site URL is not configured.");
  }

  return new Response(`${githubReadme(site)}\n`, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};
