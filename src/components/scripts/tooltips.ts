const tipSelector = "[data-tip]";

function show(event: Event) {
  const { target } = event;
  if (target instanceof HTMLElement && target.matches(tipSelector)) {
    delete target.dataset.tipHidden;
  }
}

function hideOnEscape(event: KeyboardEvent) {
  if (event.key !== "Escape") {
    return;
  }

  for (const tip of document.querySelectorAll<HTMLElement>(tipSelector)) {
    if (tip.matches(":hover, :focus-visible")) {
      tip.dataset.tipHidden = "";
    }
  }
}

export function initTooltips() {
  document.addEventListener("pointerleave", show, { capture: true });
  document.addEventListener("blur", show, { capture: true });
  document.addEventListener("keydown", hideOnEscape);
}
