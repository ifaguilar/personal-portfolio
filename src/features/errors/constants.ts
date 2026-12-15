export const errorCodes = {
  notFound: 404,
  serverError: 500,
} as const;

export type ErrorKind = keyof typeof errorCodes;
