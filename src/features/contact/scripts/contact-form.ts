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

type Labels = {
  idle: HTMLElement;
  sending: HTMLElement;
};

type Controls = {
  form: HTMLFormElement;
  submit: HTMLElement;
  labels: Labels;
  status: HTMLElement;
  fields: Field[];
  views: FormViews;
};

function setSending(controls: Controls, sending: boolean): void {
  const { submit, labels, status } = controls;

  if (sending) {
    submit.setAttribute("aria-disabled", "true");
  } else {
    submit.removeAttribute("aria-disabled");
  }

  labels.idle.setAttribute("aria-hidden", String(sending));
  labels.sending.setAttribute("aria-hidden", String(!sending));
  status.textContent = sending ? labels.sending.textContent.trim() : "";
}

async function submitForm(controls: Controls): Promise<void> {
  const { form, fields, views } = controls;

  if (showErrors(fields, checkFields(fields), form.dataset)) {
    return;
  }

  setSending(controls, true);
  const outcome = await sendContact(form);
  setSending(controls, false);

  if (typeof outcome === "object") {
    showErrors(fields, outcome, form.dataset);
  } else {
    showResult(views, outcome === "sent" ? "success" : "failure");
  }
}

function setUpContactForm(controls: Controls): void {
  const { form, submit, fields, views } = controls;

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
      void submitForm(controls);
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

function findLabels(submit: HTMLElement): Labels | null {
  const idle = submit.querySelector<HTMLElement>('[data-submit-label="idle"]');
  const sending = submit.querySelector<HTMLElement>(
    '[data-submit-label="sending"]',
  );

  return idle && sending ? { idle, sending } : null;
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const submit = form?.querySelector<HTMLElement>("[data-submit]");
  const labels = submit ? findLabels(submit) : null;
  const status = form?.querySelector<HTMLElement>("[data-form-status]");
  const fields = form ? findFields(form) : null;
  const views = findFormViews();

  if (form && submit && labels && status && fields && views) {
    setUpContactForm({ form, submit, labels, status, fields, views });
  }
}
