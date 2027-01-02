import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const LABEL_IN_NAME_LIMITATIONS = [
  "This recipe compares visible text with a simplified accessible name. It does not replace the full accessible name computation used by browsers.",
  "Icon-only controls with no visible text are out of scope for 2.5.3 and still need a 4.1.2 name check.",
  "Placeholder text is not treated as a sufficient visible label.",
  "Speech-input activation still needs a manual check where voice control is in the test plan.",
];

interface NamedControl {
  selector: string;
  visible: string;
  accessibleName: string;
  kind: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function nameContainsVisible(accessibleName: string, visible: string): boolean {
  const name = normalize(accessibleName);
  const label = normalize(visible);
  if (!label) return true;
  if (name.includes(label)) return true;
  const words = label.split(" ").filter(Boolean);
  return words.every((word) => name.split(" ").includes(word));
}

export async function checkLabelInName(page: Page): Promise<RecipeResult> {
  const controls = await page.evaluate(() => {
    const selectorFor = (element: Element): string => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      return element.tagName.toLowerCase();
    };

    const visibleText = (element: Element): string => {
      const clone = element.cloneNode(true) as HTMLElement;
      clone.querySelectorAll("[aria-hidden='true'], script, style").forEach((node) => node.remove());
      return (clone.textContent ?? "").replace(/\s+/g, " ").trim();
    };

    const labelledByText = (element: Element): string => {
      const labelledBy = element.getAttribute("aria-labelledby");
      if (!labelledBy) return "";
      return labelledBy
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? "")
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
    };

    const associatedLabel = (element: HTMLElement): string => {
      if (element.id) {
        const label = document.querySelector(`label[for="${CSS.escape(element.id)}"]`);
        if (label) return visibleText(label);
      }
      const wrapping = element.closest("label");
      return wrapping ? visibleText(wrapping) : "";
    };

    const accessibleNameFor = (element: HTMLElement): string => {
      const labelledBy = labelledByText(element);
      if (labelledBy) return labelledBy;
      const ariaLabel = element.getAttribute("aria-label")?.trim();
      if (ariaLabel) return ariaLabel;
      if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLSelectElement ||
        element instanceof HTMLTextAreaElement
      ) {
        const label = associatedLabel(element);
        if (label) return label;
        return element.getAttribute("placeholder")?.trim() ?? "";
      }
      return visibleText(element);
    };

    const results: Array<{
      selector: string;
      visible: string;
      accessibleName: string;
      kind: string;
    }> = [];

    for (const element of document.querySelectorAll("button, a[href], [role='button'], [role='link']")) {
      if (!(element instanceof HTMLElement)) continue;
      const visible = visibleText(element);
      if (!visible) continue;
      results.push({
        selector: selectorFor(element),
        visible,
        accessibleName: accessibleNameFor(element),
        kind: element.tagName.toLowerCase(),
      });
    }

    for (const element of document.querySelectorAll("input, select, textarea")) {
      if (!(element instanceof HTMLElement)) continue;
      if (element instanceof HTMLInputElement) {
        if (["hidden", "submit", "button", "reset", "image"].includes(element.type)) {
          if (element.type === "submit" || element.type === "button") {
            const visible = element.value.trim();
            if (!visible) continue;
            results.push({
              selector: selectorFor(element),
              visible,
              accessibleName: accessibleNameFor(element) || visible,
              kind: "input",
            });
          }
          continue;
        }
      }
      const visible = associatedLabel(element);
      if (!visible) continue;
      results.push({
        selector: selectorFor(element),
        visible,
        accessibleName: accessibleNameFor(element),
        kind: element.tagName.toLowerCase(),
      });
    }

    return results;
  });

  const findings: RecipeFinding[] = [];

  if (controls.length === 0) {
    findings.push({
      criterion: "2.5.3",
      status: "manual-review",
      selector: "body",
      message: "No controls with visible text labels were found. Confirm icon-only controls under 4.1.2.",
    });
  }

  for (const control of controls as NamedControl[]) {
    if (!control.accessibleName.trim()) {
      findings.push({
        criterion: "2.5.3",
        status: "fail",
        selector: control.selector,
        message: `Visible label "${control.visible}" has no accessible name.`,
        details: control,
      });
      continue;
    }

    if (!nameContainsVisible(control.accessibleName, control.visible)) {
      findings.push({
        criterion: "2.5.3",
        status: "fail",
        selector: control.selector,
        message: `Visible label "${control.visible}" is not contained in the accessible name "${control.accessibleName}".`,
        details: control,
      });
    } else {
      findings.push({
        criterion: "2.5.3",
        status: "pass",
        selector: control.selector,
        message: `Accessible name "${control.accessibleName}" contains the visible label "${control.visible}".`,
        details: control,
      });
    }
  }

  return summarizeResult("2.5.3", "Label in Name", findings, LABEL_IN_NAME_LIMITATIONS);
}
