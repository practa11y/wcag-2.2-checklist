import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const LABELS_OR_INSTRUCTIONS_LIMITATIONS = [
  "This recipe checks for a visible label or nearby instruction. Programmatic association is covered by 1.3.1 and 4.1.2.",
  "Placeholder text is treated as insufficient on its own.",
  "Format instructions, required-field wording, and group legends still need a manual review.",
  "A heading that labels a single field on a wizard page can pass 3.3.2; confirm that pattern by hand.",
];

interface LabelledControl {
  selector: string;
  visibleLabel: string;
  placeholder: string;
  ariaLabel: string;
  instructions: string;
}

export async function checkLabelsOrInstructions(page: Page): Promise<RecipeResult> {
  const controls = await page.evaluate(() => {
    const selectorFor = (element: Element): string => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      return element.tagName.toLowerCase();
    };

    const textOf = (element: Element | null): string =>
      (element?.textContent ?? "").replace(/\s+/g, " ").trim();

    const visibleLabelFor = (
      element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    ): string => {
      if (element.id) {
        const label = document.querySelector(`label[for="${CSS.escape(element.id)}"]`);
        if (label) return textOf(label);
      }
      const wrapping = element.closest("label");
      if (wrapping) return textOf(wrapping);

      const previous = element.previousElementSibling;
      if (previous && ["LABEL", "SPAN", "P", "LEGEND"].includes(previous.tagName)) {
        const text = textOf(previous);
        if (text) return text;
      }
      return "";
    };

    const instructionsFor = (
      element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    ): string => {
      const describedBy = element.getAttribute("aria-describedby");
      if (describedBy) {
        return describedBy
          .split(/\s+/)
          .map((id) => textOf(document.getElementById(id)))
          .filter(Boolean)
          .join(" ");
      }
      const group = element.closest("fieldset");
      return textOf(group?.querySelector("legend") ?? null);
    };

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
          return !["hidden", "submit", "button", "reset", "image"].includes(element.type);
        }
        return true;
      })
      .map((element) => ({
        selector: selectorFor(element),
        visibleLabel: visibleLabelFor(element),
        placeholder:
          element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement
            ? (element.getAttribute("placeholder") ?? "")
            : "",
        ariaLabel: element.getAttribute("aria-label") ?? "",
        instructions: instructionsFor(element),
      }));
  });

  const findings: RecipeFinding[] = [];

  if (controls.length === 0) {
    findings.push({
      criterion: "3.3.2",
      status: "manual-review",
      selector: "body",
      message: "No form fields were found. Confirm this page does not require user input.",
    });
  }

  for (const control of controls as LabelledControl[]) {
    if (control.visibleLabel) {
      findings.push({
        criterion: "3.3.2",
        status: "pass",
        selector: control.selector,
        message: `Visible label "${control.visibleLabel}" is present. Confirm format and required instructions where needed.`,
        details: control,
      });
      continue;
    }

    if (control.placeholder && !control.visibleLabel) {
      findings.push({
        criterion: "3.3.2",
        status: "fail",
        selector: control.selector,
        message: `Field relies on placeholder "${control.placeholder}" and has no visible label.`,
        details: control,
      });
      continue;
    }

    if (control.ariaLabel && !control.visibleLabel) {
      findings.push({
        criterion: "3.3.2",
        status: "fail",
        selector: control.selector,
        message: `Field has aria-label "${control.ariaLabel}" and no visible label or instruction.`,
        details: control,
      });
      continue;
    }

    findings.push({
      criterion: "3.3.2",
      status: "fail",
      selector: control.selector,
      message: "Field has no visible label or instruction.",
      details: control,
    });
  }

  findings.push({
    criterion: "3.3.2",
    status: "manual-review",
    selector: "body",
    message:
      "Confirm required fields and expected formats are identified in persistent instructions, not by colour or placeholder alone.",
  });

  return summarizeResult(
    "3.3.2",
    "Labels or Instructions",
    findings,
    LABELS_OR_INSTRUCTIONS_LIMITATIONS,
  );
}
