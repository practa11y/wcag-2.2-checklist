import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const ERROR_IDENTIFICATION_LIMITATIONS = [
  "This recipe inspects fields that already appear invalid. Submit empty and invalid values before running it.",
  "Colour-only errors are flagged when a field looks invalid and no error text is associated.",
  "The recipe does not judge whether the error text is specific enough; that is 3.3.3 Error Suggestion.",
  "Native browser validation bubbles are not treated as a persistent text identification of every error.",
];

interface InvalidField {
  selector: string;
  ariaInvalid: boolean;
  describedText: string;
  nearbyErrorText: string;
  classInvalid: boolean;
}

function looksLikeErrorText(value: string): boolean {
  return /\b(error|invalid|required|enter|select|must|problem|missing)\b/i.test(value);
}

export async function checkErrorIdentification(page: Page): Promise<RecipeResult> {
  const fields = await page.evaluate(() => {
    const selectorFor = (element: Element): string => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      return element.tagName.toLowerCase();
    };

    const textOf = (element: Element | null): string =>
      (element?.textContent ?? "").replace(/\s+/g, " ").trim();

    return [
      ...document.querySelectorAll("input, select, textarea"),
    ]
      .filter(
        (
          element,
        ): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
          element instanceof HTMLInputElement ||
          element instanceof HTMLSelectElement ||
          element instanceof HTMLTextAreaElement,
      )
      .filter((element) => {
        if (element instanceof HTMLInputElement) {
          return !["hidden", "submit", "button", "reset"].includes(element.type);
        }
        return true;
      })
      .map((element) => {
        const describedIds = [
          element.getAttribute("aria-describedby") ?? "",
          element.getAttribute("aria-errormessage") ?? "",
        ]
          .join(" ")
          .split(/\s+/)
          .filter(Boolean);
        const describedText = describedIds
          .map((id) => textOf(document.getElementById(id)))
          .filter(Boolean)
          .join(" ");
        const group = element.closest("div, p, fieldset, li") ?? element.parentElement;
        const nearbyError = group?.querySelector(
          ".error-message, .error, [data-error], [id$='-error']",
        );
        return {
          selector: selectorFor(element),
          ariaInvalid: element.getAttribute("aria-invalid") === "true",
          describedText,
          nearbyErrorText: textOf(nearbyError ?? null),
          classInvalid: /\b(is-invalid|invalid|error)\b/i.test(element.className),
        };
      });
  });

  const findings: RecipeFinding[] = [];
  const invalid = (fields as InvalidField[]).filter(
    (field) => field.ariaInvalid || field.classInvalid || looksLikeErrorText(field.nearbyErrorText),
  );

  if (invalid.length === 0) {
    findings.push({
      criterion: "3.3.1",
      status: "manual-review",
      selector: "body",
      message:
        "No invalid fields were detected. Submit empty and invalid values, then run this check again.",
    });
    return summarizeResult(
      "3.3.1",
      "Error Identification",
      findings,
      ERROR_IDENTIFICATION_LIMITATIONS,
    );
  }

  for (const field of invalid) {
    const errorText = [field.describedText, field.nearbyErrorText].filter(Boolean).join(" ");
    if (!errorText) {
      findings.push({
        criterion: "3.3.1",
        status: "fail",
        selector: field.selector,
        message:
          "Field appears to be in error, but no error text is associated with it. Colour or an icon is not enough.",
        details: field,
      });
      continue;
    }

    if (!field.ariaInvalid && !field.describedText) {
      findings.push({
        criterion: "3.3.1",
        status: "manual-review",
        selector: field.selector,
        message: `Error text "${errorText}" is nearby. Confirm the field in error is identified programmatically and in text.`,
        details: field,
      });
      continue;
    }

    findings.push({
      criterion: "3.3.1",
      status: "pass",
      selector: field.selector,
      message: `Field in error is identified with text: "${errorText}".`,
      details: field,
    });
  }

  const summary = await page.locator(".error-summary, [data-error-summary]").count();
  findings.push({
    criterion: "3.3.1",
    status: "manual-review",
    selector: summary > 0 ? ".error-summary" : "body",
    message:
      summary > 0
        ? "An error summary is present. Confirm it names each field in error and matches the inline messages."
        : "Confirm each error is described in text and the item in error is identified, with or without an error summary.",
  });

  return summarizeResult(
    "3.3.1",
    "Error Identification",
    findings,
    ERROR_IDENTIFICATION_LIMITATIONS,
  );
}
