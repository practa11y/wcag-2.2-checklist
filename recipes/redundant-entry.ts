import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const REDUNDANT_ENTRY_LIMITATIONS = [
  "Missing autocomplete on personal-data fields is a supporting check, not a full 3.3.7 test. The criterion is about reusing information already entered in the same process.",
  "Walk multi-step flows and confirm later steps auto-populate or let the user select earlier values.",
  "Security, essential re-entry, and expired data exceptions cannot be decided automatically.",
  "autocomplete tokens also support 1.3.5 Identify Input Purpose; a present token does not prove the process reuses earlier answers.",
];

const PERSONAL_AUTOCOMPLETE = [
  "name",
  "given-name",
  "additional-name",
  "family-name",
  "email",
  "username",
  "tel",
  "tel-national",
  "street-address",
  "address-line1",
  "address-line2",
  "postal-code",
  "country",
  "country-name",
  "organization",
];

const PERSONAL_HINT =
  /\b(e-?mail|username|user-name|given.?name|family.?name|first.?name|last.?name|full.?name|phone|telephone|mobile|address|postcode|postal|zip|country|organisation|organization)\b/i;

interface PersonalField {
  selector: string;
  autocomplete: string;
  hint: string;
  looksPersonal: boolean;
}

export async function checkRedundantEntrySupport(page: Page): Promise<RecipeResult> {
  const fields = await page.evaluate(
    ({ personalAutocomplete, personalHintSource }) => {
      const personalHint = new RegExp(personalHintSource, "i");
      const selectorFor = (element: Element): string => {
        if (element.id) return `#${CSS.escape(element.id)}`;
        return element.tagName.toLowerCase();
      };

      const labelText = (element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
        const labelledBy = element.getAttribute("aria-labelledby");
        if (labelledBy) {
          return labelledBy
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent ?? "")
            .join(" ");
        }
        if (element.id) {
          const label = document.querySelector(`label[for="${CSS.escape(element.id)}"]`);
          if (label) return label.textContent ?? "";
        }
        return element.closest("label")?.textContent ?? "";
      };

      const controls = [
        ...document.querySelectorAll("input, select, textarea"),
      ].filter(
        (
          element,
        ): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
          element instanceof HTMLInputElement ||
          element instanceof HTMLSelectElement ||
          element instanceof HTMLTextAreaElement,
      );

      return controls
        .filter((element) => {
          if (element instanceof HTMLInputElement) {
            return !["hidden", "submit", "button", "reset", "checkbox", "radio", "password"].includes(
              element.type,
            );
          }
          return true;
        })
        .map((element) => {
          const autocomplete = (element.getAttribute("autocomplete") ?? "").trim().toLowerCase();
          const hint = [
            element.getAttribute("name") ?? "",
            element.id,
            element.getAttribute("aria-label") ?? "",
            labelText(element),
            element instanceof HTMLInputElement ? element.type : "",
          ].join(" ");
          const tokens = autocomplete.split(/\s+/);
          const looksPersonal =
            personalHint.test(hint) ||
            tokens.some((token) => personalAutocomplete.includes(token)) ||
            (element instanceof HTMLInputElement && ["email", "tel"].includes(element.type));

          return {
            selector: selectorFor(element),
            autocomplete,
            hint: hint.trim(),
            looksPersonal,
          };
        });
    },
    {
      personalAutocomplete: PERSONAL_AUTOCOMPLETE,
      personalHintSource: PERSONAL_HINT.source,
    },
  );

  const findings: RecipeFinding[] = [];
  const personal = fields.filter((field) => field.looksPersonal);

  if (personal.length === 0) {
    findings.push({
      criterion: "3.3.7",
      status: "manual-review",
      selector: "body",
      message:
        "No personal-data fields were detected. Walk the process by hand to confirm previously entered information is reused.",
    });
  }

  for (const field of personal) {
    const tokens = field.autocomplete.split(/\s+/).filter(Boolean);
    const hasPersonalToken = tokens.some((token) => PERSONAL_AUTOCOMPLETE.includes(token));
    if (!field.autocomplete || field.autocomplete === "off" || !hasPersonalToken) {
      findings.push({
        criterion: "3.3.7",
        status: "fail",
        selector: field.selector,
        message: `Personal-data field is missing a usable autocomplete token (found "${field.autocomplete || "(missing)"}"). Reuse of earlier answers still needs a process walkthrough.`,
        details: field,
      });
    } else {
      findings.push({
        criterion: "3.3.7",
        status: "pass",
        selector: field.selector,
        message: `Personal-data field exposes autocomplete="${field.autocomplete}". Confirm later steps reuse values already entered.`,
        details: field,
      });
    }
  }

  findings.push({
    criterion: "3.3.7",
    status: "manual-review",
    selector: "body",
    message:
      "Confirm multi-step reuse: later steps must auto-populate or offer the earlier value, unless re-entry is essential, required for security, or the earlier value is no longer valid.",
  });

  return summarizeResult("3.3.7", "Redundant Entry", findings, REDUNDANT_ENTRY_LIMITATIONS);
}

export async function readFieldValue(page: Page, selector: string): Promise<string> {
  return page.locator(selector).inputValue();
}
