import { copyResetMs } from "#/features/contact/constants.ts";

type CopyState = "idle" | "copied" | "failed";

function setUpCopyButton(button: HTMLElement, status: HTMLElement): void {
  const icons = [...button.querySelectorAll<HTMLElement>("[data-copy-icon]")];
  let timer: ReturnType<typeof setTimeout> | undefined;

  function show(state: CopyState, message: string) {
    for (const icon of icons) {
      icon.setAttribute("aria-hidden", String(icon.dataset.copyIcon !== state));
    }

    button.toggleAttribute("data-copied", state === "copied");
    button.toggleAttribute("data-failed", state === "failed");
    status.textContent = message;

    if (state === "idle") {
      delete button.dataset.tipLabel;
    } else {
      button.dataset.tipLabel = message;
    }
  }

  async function copy() {
    const ok = await navigator.clipboard
      .writeText(button.dataset.copy ?? "")
      .then(
        () => true,
        () => false,
      );

    show(
      ok ? "copied" : "failed",
      (ok ? button.dataset.copiedLabel : button.dataset.failedLabel) ?? "",
    );
    clearTimeout(timer);
    timer = setTimeout(() => show("idle", ""), copyResetMs);
  }

  button.addEventListener("click", () => {
    void copy();
  });
}

export function initCopyEmail(): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-copy]")) {
    const status =
      button.parentElement?.querySelector<HTMLElement>("[data-copy-status]");

    if (status) {
      setUpCopyButton(button, status);
    }
  }
}
