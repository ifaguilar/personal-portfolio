import { checkField, fieldNames } from "#/features/contact/form-rules.ts";
import type {
  FieldErrorKey,
  FieldKeys,
  FieldName,
} from "#/features/contact/form-rules.ts";

export type Field = {
  control: HTMLInputElement | HTMLTextAreaElement;
  error: HTMLElement;
  text: HTMLElement;
  name: FieldName;
  key: FieldErrorKey | null;
};

function findField(form: HTMLFormElement, name: FieldName): Field | null {
  const control = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    `[data-field="${name}"]`,
  );
  const error = document.getElementById(`${name}-error`);
  const text = error?.querySelector<HTMLElement>("[data-error-text]");

  if (!control || !error || !text) {
    return null;
  }

  return { control, error, text, name, key: null };
}

export function findFields(form: HTMLFormElement): Field[] | null {
  const fields = fieldNames
    .map((name) => findField(form, name))
    .filter((field) => field !== null);

  return fields.length === fieldNames.length ? fields : null;
}

function renderField(field: Field, messages: DOMStringMap): void {
  const { control, error, text, key } = field;

  error.hidden = !key;
  text.textContent = key ? (messages[key] ?? "") : "";

  if (key) {
    control.setAttribute("aria-invalid", "true");
    control.setAttribute("aria-describedby", error.id);
  } else {
    control.removeAttribute("aria-invalid");
    control.removeAttribute("aria-describedby");
  }
}

export function recheckField(field: Field, messages: DOMStringMap): void {
  field.key = checkField(field.name, field.control.value);
  renderField(field, messages);
}

export function checkFields(fields: Field[]): FieldKeys {
  const keys: FieldKeys = {};

  for (const field of fields) {
    keys[field.name] = checkField(field.name, field.control.value) ?? undefined;
  }

  return keys;
}

export function showErrors(
  fields: Field[],
  keys: FieldKeys,
  messages: DOMStringMap,
): boolean {
  let firstInvalid: Field | undefined;

  for (const field of fields) {
    field.key = keys[field.name] ?? null;
    renderField(field, messages);

    if (field.key) {
      firstInvalid ??= field;
    }
  }

  firstInvalid?.control.focus();

  return firstInvalid !== undefined;
}
