import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const IDENTIFY_INPUT_PURPOSE_LIMITATIONS = [
  "This recipe flags personal-looking fields that lack a valid autocomplete purpose token. It cannot prove that a field collects information about the user rather than about someone else.",
  "A valid token does not prove the token matches the field. Confirm given-name, email, shipping postal-code, and similar values by hand.",
  "Fields whose purpose is not in the WCAG input purposes list do not need a token.",
  "Browser autofill behaviour is out of scope. The criterion requires the purpose to be programmatically determinable.",
];

const PURPOSE_TOKENS = [
  "name",
  "honorific-prefix",
  "given-name",
  "additional-name",
  "family-name",
  "honorific-suffix",
  "nickname",
  "organization-title",
  "username",
  "new-password",
  "current-password",
  "organization",
  "street-address",
  "address-line1",
  "address-line2",
  "address-line3",
  "address-level4",
  "address-level3",
  "address-level2",
  "address-level1",
  "country",
  "country-name",
  "postal-code",
  "cc-name",
  "cc-given-name",
  "cc-additional-name",
  "cc-family-name",
  "cc-number",
  "cc-exp",
  "cc-exp-month",
  "cc-exp-year",
  "cc-csc",
  "cc-type",
  "transaction-currency",
  "transaction-amount",
  "language",
  "bday",
  "bday-day",
  "bday-month",
  "bday-year",
  "sex",
  "url",
  "photo",
  "tel",
  "tel-country-code",
  "tel-national",
  "tel-area-code",
  "tel-local",
  "tel-local-prefix",
  "tel-local-suffix",
  "tel-extension",
  "email",
  "impp",
];

const PERSONAL_HINT =
  /\b(e-?mail|username|user-name|given.?name|family.?name|first.?name|last.?name|full.?name|phone|telephone|mobile|address|postcode|postal|zip|country|organisation|organization|birthday|bday)\b/i;

const OTHER_PERSON_HINT = /\b(recipient|friend|colleague|gift|someone.?else|other.?person)\b/i;

interface PurposeField {
  selector: string;
  autocomplete: string;
  hint: string;
  looksPersonal: boolean;
  looksLikeOtherPerson: boolean;
}

function tokenIsValid(token: string): boolean {
  if (PURPOSE_TOKENS.includes(token)) return true;
  if (["shipping", "billing", "home", "work", "mobile", "fax", "pager", "on", "off"].includes(token)) {
    return true;
  }
  return token.startsWith("section-");
}

export async function checkIdentifyInputPurpose(page: Page): Promise<RecipeResult> {
  const fields = await page.evaluate(
    ({ personalHintSource, otherPersonHintSource }) => {
      const personalHint = new RegExp(personalHintSource, "i");
      const otherPersonHint = new RegExp(otherPersonHintSource, "i");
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
            return !["hidden", "submit", "button", "reset", "checkbox", "radio", "search"].includes(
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
          const looksLikeOtherPerson = otherPersonHint.test(hint);
          const looksPersonal =
            !looksLikeOtherPerson &&
            (personalHint.test(hint) ||
              (element instanceof HTMLInputElement &&
                ["email", "tel", "password"].includes(element.type)));

          return {
            selector: selectorFor(element),
            autocomplete,
            hint: hint.trim(),
            looksPersonal,
            looksLikeOtherPerson,
          };
        });
    },
    {
      personalHintSource: PERSONAL_HINT.source,
      otherPersonHintSource: OTHER_PERSON_HINT.source,
    },
  );

  const findings: RecipeFinding[] = [];
  const personal = fields.filter((field) => field.looksPersonal);

  if (personal.length === 0) {
    findings.push({
      criterion: "1.3.5",
      status: "manual-review",
      selector: "body",
      message:
        "No user-purpose fields were detected. Confirm whether any field collects information about the user from the WCAG input purposes list.",
    });
  }

  for (const field of fields) {
    const tokens = field.autocomplete.split(/\s+/).filter(Boolean);
    const invalid = tokens.filter((token) => !tokenIsValid(token));
    if (invalid.length > 0) {
      findings.push({
        criterion: "1.3.5",
        status: "fail",
        selector: field.selector,
        message: `autocomplete contains invalid token(s): ${invalid.join(", ")}.`,
        details: field,
      });
      continue;
    }

    if (!field.looksPersonal) continue;

    const purposeTokens = tokens.filter((token) => PURPOSE_TOKENS.includes(token));
    if (purposeTokens.length === 0) {
      findings.push({
        criterion: "1.3.5",
        status: "fail",
        selector: field.selector,
        message: `User-purpose field is missing a WCAG input-purpose autocomplete token (found "${field.autocomplete || "(missing)"}").`,
        details: field,
      });
    } else {
      findings.push({
        criterion: "1.3.5",
        status: "pass",
        selector: field.selector,
        message: `User-purpose field exposes autocomplete="${field.autocomplete}". Confirm the token matches the field.`,
        details: field,
      });
    }
  }

  for (const field of fields.filter((item) => item.looksLikeOtherPerson)) {
    findings.push({
      criterion: "1.3.5",
      status: "manual-review",
      selector: field.selector,
      message:
        "This field looks as if it collects someone else's information. 1.3.5 applies only to information about the user.",
      details: field,
    });
  }

  findings.push({
    criterion: "1.3.5",
    status: "manual-review",
    selector: "body",
    message:
      "Confirm each token matches the field purpose, including shipping or billing section tokens where two address blocks exist.",
  });

  return summarizeResult(
    "1.3.5",
    "Identify Input Purpose",
    findings,
    IDENTIFY_INPUT_PURPOSE_LIMITATIONS,
  );
}
