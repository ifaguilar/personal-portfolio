import type { Config, Context } from "@netlify/edge-functions";

const notFoundStatus = 404;

export default async (request: Request, context: Context) => {
  const response = await context.next();

  if (response.status !== notFoundStatus) {
    return response;
  }

  const page = await context.next(
    new Request(new URL("/es/404/", request.url)),
  );

  return new Response(page.body, {
    status: notFoundStatus,
    headers: page.headers,
  });
};

export const config: Config = {
  path: "/es/*",
};
