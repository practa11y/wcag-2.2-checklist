import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const ACCESSIBLE_AUTH_LIMITATIONS = [
  "This recipe checks paste blocking and autocomplete tokens on password and one-time-code fields. It does not prove that a CAPTCHA or puzzle has an accessible alternative.",
  "A dispatched paste event detects preventDefault / onpaste='return false'. It does not insert text; some pages block paste only on keydown for Control+V or Meta+V.",
  "Password-manager support also depends on field names, labels, and form semantics beyond the autocomplete token.",
  "3.3.9 removes the 3.3.8 object-recognition and personal-content exceptions. Review every authentication step by hand.",
];

const PASSWORD_AUTOCOMPLETE = new Set(["current-password", "new-password"]);

interface AuthField {
  selector: string;
  kind: "password" | "otp";
  autocomplete: string;
  pasteBlocked: boolean;
  onpasteAttribute: string | null;
}

export async function checkAccessibleAuthentication(page: Page): Promise<RecipeResult> {
  const fields = await page.evaluate(inspectAuthFields);
  const findings: RecipeFinding[] = [];

  if (fields.length === 0) {
    findings.push({
      criterion: "3.3.8",
      status: "manual-review",
      selector: "body",
      message: "No password or one-time-code fields were found. Confirm this page is not an authentication step.",
    });
  }

  for (const field of fields) {
    if (field.pasteBlocked) {
      findings.push({
        criterion: "3.3.8",
        status: "fail",
        selector: field.selector,
        message: `Paste is blocked on this ${field.kind} field${field.onpasteAttribute ? ` (onpaste="${field.onpasteAttribute}")` : ""}.`,
        details: field,
      });
    } else {
      findings.push({
        criterion: "3.3.8",
        status: "pass",
        selector: field.selector,
        message: `Dispatched paste was not cancelled on this ${field.kind} field.`,
      });
    }

    if (field.kind === "password") {
      if (!PASSWORD_AUTOCOMPLETE.has(field.autocomplete)) {
        findings.push({
          criterion: "3.3.8",
          status: "fail",
          selector: field.selector,
          message: `Password field autocomplete is "${field.autocomplete || "(missing)"}". Use current-password or new-password.`,
        });
      } else {
        findings.push({
          criterion: "3.3.8",
          status: "pass",
          selector: field.selector,
          message: `Password field uses autocomplete="${field.autocomplete}".`,
        });
      }
    }

    if (field.kind === "otp") {
      if (field.autocomplete !== "one-time-code") {
        findings.push({
          criterion: "3.3.8",
          status: "fail",
          selector: field.selector,
          message: `One-time-code field autocomplete is "${field.autocomplete || "(missing)"}". Use one-time-code.`,
        });
      } else {
        findings.push({
          criterion: "3.3.8",
          status: "pass",
          selector: field.selector,
          message: 'One-time-code field uses autocomplete="one-time-code".',
        });
      }
    }
  }

  return summarizeResult(
    "3.3.8",
    "Accessible Authentication (Minimum)",
    findings,
    ACCESSIBLE_AUTH_LIMITATIONS,
  );
}

function inspectAuthFields(): AuthField[] {
  const selectorFor = (element: Element): string => {
    if (element.id) return `#${CSS.escape(element.id)}`;
    return element.tagName.toLowerCase();
  };

  const looksLikeOtp = (input: HTMLInputElement): boolean => {
    const autocomplete = (input.getAttribute("autocomplete") ?? "").toLowerCase();
    if (autocomplete === "one-time-code") return true;
    const identity = `${input.name} ${input.id} ${input.getAttribute("aria-label") ?? ""}`.toLowerCase();
    const labelled = identity.includes("otp") || identity.includes("one-time") || identity.includes("one time");
    const shortNumeric =
      (input.inputMode === "numeric" || input.type === "tel" || input.type === "text") &&
      input.maxLength > 0 &&
      input.maxLength <= 8;
    return labelled || (shortNumeric && identity.includes("code"));
  };

  const pasteBlocked = (input: HTMLInputElement): boolean => {
    const data = new DataTransfer();
    data.setData("text/plain", "practa11y-paste-probe");
    const event = new ClipboardEvent("paste", {
      bubbles: true,
      cancelable: true,
      clipboardData: data,
    });
    const dispatched = input.dispatchEvent(event);
    return event.defaultPrevented || dispatched === false;
  };

  const inputs = [...document.querySelectorAll("input")].filter(
    (element): element is HTMLInputElement => element instanceof HTMLInputElement,
  );

  const fields: AuthField[] = [];
  for (const input of inputs) {
    const kind =
      input.type === "password" ? "password" : looksLikeOtp(input) ? "otp" : null;
    if (!kind) continue;
    fields.push({
      selector: selectorFor(input),
      kind,
      autocomplete: (input.getAttribute("autocomplete") ?? "").trim().toLowerCase(),
      pasteBlocked: pasteBlocked(input),
      onpasteAttribute: input.getAttribute("onpaste"),
    });
  }
  return fields;
}
