import type { APIRoute, GetStaticPaths } from "astro";

import { socialImages } from "#/features/social-images/constants.ts";

export const getStaticPaths = (() => {
  if (import.meta.env.PROD) {
    return [];
  }

  return [{ params: { list: "images" } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = () => Response.json(socialImages);
