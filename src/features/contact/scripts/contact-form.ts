import { checkField, fieldNames } from "#/features/contact/form-rules.ts";
import type {
  FieldErrorKey,
  FieldName,
} from "#/features/contact/form-rules.ts";

type Field = {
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

function checkAndRender(field: Field, messages: DOMStringMap): boolean {
  field.key = checkField(field.name, field.control.value);
  renderField(field, messages);

  return !field.key;
}

function setUpContactForm(
  form: HTMLFormElement,
  submit: HTMLElement,
  fields: Field[],
  messages: DOMStringMap,
): void {
  for (const field of fields) {
    field.control.addEventListener("input", () => {
      if (field.control.hasAttribute("aria-invalid")) {
        checkAndRender(field, messages);
      }
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (submit.getAttribute("aria-disabled") === "true") {
      return;
    }

    let firstInvalid: Field | undefined;

    for (const field of fields) {
      if (!checkAndRender(field, messages)) {
        firstInvalid ??= field;
      }
    }

    firstInvalid?.control.focus();
  });
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const submit = form?.querySelector<HTMLElement>("[data-submit]");

  if (!form || !submit) {
    return;
  }

  const fields = fieldNames
    .map((name) => findField(form, name))
    .filter((field) => field !== null);

  if (fields.length === fieldNames.length) {
    setUpContactForm(form, submit, fields, form.dataset);
  }
}
