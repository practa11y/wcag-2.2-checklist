import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const ERROR_SUGGESTION_LIMITATIONS = [
  "This recipe flags generic error strings and looks for correction language. It cannot prove that a suggestion is accurate or safe.",
  "Security-sensitive messages may correctly withhold the exact correction. Review authentication errors by hand.",
  "Run the check after submitting invalid values so error text is present.",
  "3.3.1 Error Identification is a separate requirement: the item in error must still be identified in text.",
];

const GENERIC_ERROR = /^(error|invalid|required|failed|incorrect|problem)\.?$/i;
const SUGGESTION =
  /\b(enter|select|choose|use|include|must|format|example|for example|at least|match|correct|try|do you mean)\b/i;

interface ErrorMessage {
  selector: string;
  text: string;
}

export async function checkErrorSuggestion(page: Page): Promise<RecipeResult> {
  const messages = await page.evaluate(() => {
    const selectorFor = (element: Element): string => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      return element.tagName.toLowerCase();
    };

    const nodes = [
      ...document.querySelectorAll(
        ".error-message, .error, [id$='-error'], [data-error], [aria-invalid='true']",
      ),
    ];

    const collected: Array<{ selector: string; text: string }> = [];
    const seen = new Set<string>();

    for (const node of nodes) {
      if (node.getAttribute("aria-invalid") === "true") {
        const ids = [
          node.getAttribute("aria-describedby") ?? "",
          node.getAttribute("aria-errormessage") ?? "",
        ]
          .join(" ")
          .split(/\s+/)
          .filter(Boolean);
        for (const id of ids) {
          const described = document.getElementById(id);
          const text = (described?.textContent ?? "").replace(/\s+/g, " ").trim();
          if (!text || seen.has(id)) continue;
          seen.add(id);
          collected.push({ selector: `#${CSS.escape(id)}`, text });
        }
        continue;
      }

      const text = (node.textContent ?? "").replace(/\s+/g, " ").trim();
      const selector = selectorFor(node);
      if (!text || seen.has(selector)) continue;
      seen.add(selector);
      collected.push({ selector, text });
    }

    return collected;
  });

  const findings: RecipeFinding[] = [];

  if ((messages as ErrorMessage[]).length === 0) {
    findings.push({
      criterion: "3.3.3",
      status: "manual-review",
      selector: "body",
      message:
        "No error messages were found. Submit invalid values, then confirm known corrections are suggested.",
    });
    return summarizeResult("3.3.3", "Error Suggestion", findings, ERROR_SUGGESTION_LIMITATIONS);
  }

  for (const message of messages as ErrorMessage[]) {
    const stripped = message.text.replace(/^error:\s*/i, "").trim();
    if (GENERIC_ERROR.test(stripped)) {
      findings.push({
        criterion: "3.3.3",
        status: "fail",
        selector: message.selector,
        message: `Error text "${message.text}" does not suggest how to correct the value.`,
        details: message,
      });
      continue;
    }

    if (SUGGESTION.test(stripped) || stripped.split(" ").length >= 6) {
      findings.push({
        criterion: "3.3.3",
        status: "pass",
        selector: message.selector,
        message: `Error text includes a correction or enough detail to review: "${message.text}".`,
        details: message,
      });
    } else {
      findings.push({
        criterion: "3.3.3",
        status: "manual-review",
        selector: message.selector,
        message: `Review whether "${message.text}" suggests a known correction without jeopardising security.`,
        details: message,
      });
    }
  }

  findings.push({
    criterion: "3.3.3",
    status: "manual-review",
    selector: "body",
    message:
      "Confirm suggestions are known, accurate, and withheld only when providing them would jeopardise security or purpose.",
  });

  return summarizeResult("3.3.3", "Error Suggestion", findings, ERROR_SUGGESTION_LIMITATIONS);
}
