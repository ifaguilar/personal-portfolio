import {
  checkFields,
  findFields,
  recheckField,
  showErrors,
} from "#/features/contact/scripts/form-fields.ts";
import type { Field } from "#/features/contact/scripts/form-fields.ts";
import {
  findFormViews,
  showForm,
  showResult,
} from "#/features/contact/scripts/form-views.ts";
import type { FormViews } from "#/features/contact/scripts/form-views.ts";
import { sendContact } from "#/features/contact/scripts/send-contact.ts";

type Controls = {
  form: HTMLFormElement;
  submit: HTMLElement;
  label: HTMLElement;
  status: HTMLElement;
  fields: Field[];
  views: FormViews;
};

function setSending(controls: Controls, sending: boolean, idle: string): void {
  const { submit, label, status } = controls;
  const sendingLabel = submit.dataset.sending ?? "";

  if (sending) {
    submit.setAttribute("aria-disabled", "true");
  } else {
    submit.removeAttribute("aria-disabled");
  }

  label.textContent = sending ? sendingLabel : idle;
  status.textContent = sending ? sendingLabel : "";
}

async function submitForm(controls: Controls, idle: string): Promise<void> {
  const { form, fields, views } = controls;

  if (showErrors(fields, checkFields(fields), form.dataset)) {
    return;
  }

  setSending(controls, true, idle);
  const outcome = await sendContact(form);
  setSending(controls, false, idle);

  if (typeof outcome === "object") {
    showErrors(fields, outcome, form.dataset);
  } else {
    showResult(views, outcome === "sent" ? "success" : "failure");
  }
}

function setUpContactForm(controls: Controls): void {
  const { form, submit, label, fields, views } = controls;
  const idle = label.textContent;

  for (const field of fields) {
    field.control.addEventListener("input", () => {
      if (field.control.hasAttribute("aria-invalid")) {
        recheckField(field, form.dataset);
      }
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (submit.getAttribute("aria-disabled") !== "true") {
      void submitForm(controls, idle);
    }
  });

  views.results.failure
    .querySelector("[data-retry-form]")
    ?.addEventListener("click", () => {
      showForm(views);
      submit.focus();
    });

  views.results.success
    .querySelector("[data-reset-form]")
    ?.addEventListener("click", () => {
      form.reset();
      showErrors(fields, {}, form.dataset);
      showForm(views);
      fields[0]?.control.focus();
    });
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const submit = form?.querySelector<HTMLElement>("[data-submit]");
  const label = submit?.querySelector<HTMLElement>("[data-submit-label]");
  const status = form?.querySelector<HTMLElement>("[data-form-status]");
  const fields = form ? findFields(form) : null;
  const views = findFormViews();

  if (form && submit && label && status && fields && views) {
    setUpContactForm({ form, submit, label, status, fields, views });
  }
}
