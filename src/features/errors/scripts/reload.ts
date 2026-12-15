export function initReload(): void {
  for (const button of document.querySelectorAll("[data-reload]")) {
    button.addEventListener("click", () => {
      location.reload();
    });
  }
}
