import { actions, isInputError } from "astro:actions";

import { isFieldErrorKey, isFieldName } from "#/features/contact/form-rules.ts";
import type { FieldKeys } from "#/features/contact/form-rules.ts";

export type SendOutcome = "sent" | "failed" | FieldKeys;

export async function sendContact(form: HTMLFormElement): Promise<SendOutcome> {
  try {
    const { error } = await actions.contact(new FormData(form));

    if (!error) {
      return "sent";
    }

    if (!isInputError(error)) {
      return "failed";
    }

    const keys: FieldKeys = {};

    for (const [name, messages] of Object.entries(error.fields)) {
      const key = messages?.[0];

      if (!isFieldName(name) || !key || !isFieldErrorKey(key)) {
        return "failed";
      }

      keys[name] = key;
    }

    return keys;
  } catch {
    return "failed";
  }
}
