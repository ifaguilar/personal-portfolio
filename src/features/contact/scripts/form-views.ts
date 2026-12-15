import { playResultEntrance } from "#/features/contact/scripts/result-entrance.ts";

export type ResultView = "success" | "failure";

export type FormViews = {
  form: HTMLElement;
  results: Record<ResultView, HTMLElement>;
};

export function findFormViews(): FormViews | null {
  const form = document.querySelector<HTMLElement>("[data-form-view]");
  const success = document.querySelector<HTMLElement>(
    '[data-result-view="success"]',
  );
  const failure = document.querySelector<HTMLElement>(
    '[data-result-view="failure"]',
  );

  if (!form || !success || !failure) {
    return null;
  }

  return { form, results: { success, failure } };
}

export function showResult(views: FormViews, view: ResultView): void {
  const result = views.results[view];

  views.form.hidden = true;
  views.results.success.hidden = view !== "success";
  views.results.failure.hidden = view !== "failure";
  result.querySelector("h3")?.focus();
  void playResultEntrance(result);
}

export function showForm(views: FormViews): void {
  views.results.success.hidden = true;
  views.results.failure.hidden = true;
  views.form.hidden = false;
}
