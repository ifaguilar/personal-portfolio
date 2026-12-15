import { ActionError, defineAction } from "astro:actions";
import { Resend } from "resend";

import { site } from "#/config/site.ts";
import { emailSubject } from "#/features/contact/constants.ts";
import { contactSchema } from "#/features/contact/schema.ts";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const contact = defineAction({
  accept: "form",
  input: contactSchema,
  handler: async ({ name, email, message }, context) => {
    const { error } = await resend.emails.send({
      from: `${site.name} <${import.meta.env.RESEND_FROM_EMAIL}>`,
      to: [import.meta.env.RESEND_TO_EMAIL],
      replyTo: email,
      subject: emailSubject,
      text: `Name: ${name}\n\nEmail: ${email}\n\nMessage: ${message}`,
    });

    if (error) {
      context.logger.error(
        `Resend rejected the contact email: ${error.name} (${error.statusCode ?? "no status"})`,
      );

      throw new ActionError({ code: "BAD_GATEWAY" });
    }
  },
});
