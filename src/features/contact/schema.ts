import { z } from "astro/zod";

import { emailPattern, limits } from "#/features/contact/form-rules.ts";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(limits.name.min, { error: "nameMissing" })
    .max(limits.name.max),
  email: z
    .string()
    .trim()
    .min(1, { error: "emailMissing", abort: true })
    .max(limits.email.max)
    .pipe(z.email({ pattern: emailPattern, error: "emailInvalid" })),
  message: z
    .string()
    .trim()
    .min(limits.message.min, { error: "messageShort" })
    .max(limits.message.max),
});
