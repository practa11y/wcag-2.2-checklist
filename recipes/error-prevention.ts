import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const ERROR_PREVENTION_LIMITATIONS = [
  "This recipe looks for payment, legal, delete, or test-submit actions and for review, confirm, or undo mechanisms.",
  "Whether a transaction is actually reversible, and whether a confirmation is sufficient, needs a process walkthrough.",
  "Ordinary save actions are out of scope. The criterion applies to legal commitments, financial transactions, user-controllable data changes or deletions, and test responses.",
  "This check is not legal advice.",
];

const SERIOUS_ACTION =
  /\b(pay|payment|purchase|checkout|donate|place order|confirm and pay|delete|remove account|close account|submit (exam|test|answers)|sign contract|agree and)\b/i;
const REVIEW_OR_CONFIRM =
  /\b(review|check your|confirm|change |edit |undo|cancel|are you sure|recover)\b/i;

export async function checkErrorPrevention(page: Page): Promise<RecipeResult> {
  const snapshot = await page.evaluate(
    ({ seriousSource, reviewSource }) => {
      const serious = new RegExp(seriousSource, "i");
      const review = new RegExp(reviewSource, "i");
      const text = (document.body?.innerText ?? "").replace(/\s+/g, " ").trim();
      const controls = [...document.querySelectorAll("button, a, input[type='submit']")].map(
        (element) => {
          const label =
            (element instanceof HTMLInputElement ? element.value : element.textContent) ?? "";
          return label.replace(/\s+/g, " ").trim();
        },
      );
      const seriousControls = controls.filter((label) => serious.test(label));
      const reviewSignals = [
        ...controls.filter((label) => review.test(label)),
        ...[...document.querySelectorAll("h1, h2, legend, label")].map((element) =>
          (element.textContent ?? "").replace(/\s+/g, " ").trim(),
        ),
      ].filter((label) => review.test(label));
      const confirmCheckbox = Boolean(
        document.querySelector("input[type='checkbox'][name*='confirm' i], input[type='checkbox'][id*='confirm' i]"),
      );
      const changeLinks = [...document.querySelectorAll("a")].filter((link) =>
        /^change\b/i.test((link.textContent ?? "").trim()),
      ).length;

      return {
        text,
        seriousControls,
        reviewSignals,
        confirmCheckbox,
        changeLinks,
        looksSerious: serious.test(text) || seriousControls.length > 0,
      };
    },
    { seriousSource: SERIOUS_ACTION.source, reviewSource: REVIEW_OR_CONFIRM.source },
  );

  const findings: RecipeFinding[] = [];

  if (!snapshot.looksSerious) {
    findings.push({
      criterion: "3.3.4",
      status: "manual-review",
      selector: "body",
      message:
        "No legal, financial, delete, or test-submit action was detected. Confirm whether this page is in scope for 3.3.4.",
    });
    return summarizeResult(
      "3.3.4",
      "Error Prevention (Legal, Financial, Data)",
      findings,
      ERROR_PREVENTION_LIMITATIONS,
    );
  }

  const hasSafeguard =
    snapshot.confirmCheckbox || snapshot.changeLinks > 0 || snapshot.reviewSignals.length > 0;

  if (!hasSafeguard) {
    findings.push({
      criterion: "3.3.4",
      status: "fail",
      selector: "body",
      message:
        "A payment, legal, delete, or test-submit action is present, but no review, confirmation, change, or undo mechanism was found.",
      details: snapshot,
    });
  } else {
    findings.push({
      criterion: "3.3.4",
      status: "pass",
      selector: "body",
      message:
        "A review, confirmation, change, or undo mechanism is present. Confirm the user can correct answers before the action is final.",
      details: snapshot,
    });
  }

  findings.push({
    criterion: "3.3.4",
    status: "manual-review",
    selector: "body",
    message:
      "Walk the process: confirm submissions are reversible, checked, or confirmed, and that change or cancel controls work with the keyboard.",
  });

  return summarizeResult(
    "3.3.4",
    "Error Prevention (Legal, Financial, Data)",
    findings,
    ERROR_PREVENTION_LIMITATIONS,
  );
}
