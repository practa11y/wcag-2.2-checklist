import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const STATUS_MESSAGE_LIMITATIONS = [
  "This recipe finds visible status-like text and checks for a live-region role or aria-live value.",
  "It does not prove that a screen reader announced the message, or that focus stayed in place.",
  "Search result lists are not status messages. A brief result count is.",
  "Messages delivered by moving focus, such as a dialog or an error summary that receives focus, are changes of context and outside 4.1.3.",
];

const STATUS_HINT =
  /\b(results? returned|no results|saved|saving|loading|searching|updated|items?|success|error|invalid|busy|complete[d]?)\b/i;

interface StatusCandidate {
  selector: string;
  text: string;
  role: string;
  live: string;
  isLive: boolean;
}

export async function checkStatusMessages(page: Page): Promise<RecipeResult> {
  const candidates = await page.evaluate((hintSource) => {
    const hint = new RegExp(hintSource, "i");
    const selectorFor = (element: Element): string => {
      if (element.id) return `#${CSS.escape(element.id)}`;
      if (element.getAttribute("role")) {
        return `${element.tagName.toLowerCase()}[role="${element.getAttribute("role")}"]`;
      }
      return element.tagName.toLowerCase();
    };

    const isLive = (element: Element): boolean => {
      const role = (element.getAttribute("role") ?? "").toLowerCase();
      const live = (element.getAttribute("aria-live") ?? "").toLowerCase();
      return (
        ["status", "alert", "log", "progressbar", "marquee", "timer"].includes(role) ||
        ["polite", "assertive"].includes(live)
      );
    };

    const nodes = [
      ...document.querySelectorAll(
        "[role='status'], [role='alert'], [role='log'], [aria-live], #status, .status, .toast, [data-status], [id$='-status']",
      ),
    ];

    const unique = [...new Set(nodes)];
    return unique
      .map((element) => {
        const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
        return {
          selector: selectorFor(element),
          text,
          role: element.getAttribute("role") ?? "",
          live: element.getAttribute("aria-live") ?? "",
          isLive: isLive(element),
          looksLikeStatus: hint.test(text) || Boolean(element.id === "status" || element.classList.contains("status")),
        };
      })
      .filter((item) => item.text || item.isLive);
  }, STATUS_HINT.source);

  const findings: RecipeFinding[] = [];
  const visible = candidates.filter((item) => item.text);

  if (visible.length === 0) {
    findings.push({
      criterion: "4.1.3",
      status: "manual-review",
      selector: "body",
      message:
        "No status text was found. Trigger search counts, save confirmations, and loading messages, then run this check again.",
    });
    return summarizeResult("4.1.3", "Status Messages", findings, STATUS_MESSAGE_LIMITATIONS);
  }

  for (const candidate of visible as StatusCandidate[]) {
    if (!candidate.isLive) {
      findings.push({
        criterion: "4.1.3",
        status: "fail",
        selector: candidate.selector,
        message: `Status text "${candidate.text}" is not exposed through a live-region role or aria-live value.`,
        details: candidate,
      });
    } else {
      findings.push({
        criterion: "4.1.3",
        status: "pass",
        selector: candidate.selector,
        message: `Status text "${candidate.text}" is exposed with role="${candidate.role || "(none)"}" aria-live="${candidate.live || "(none)"}".`,
        details: candidate,
      });
    }
  }

  findings.push({
    criterion: "4.1.3",
    status: "manual-review",
    selector: "body",
    message:
      "Confirm the message is announced without moving focus, and that result lists are not marked as the status message.",
  });

  return summarizeResult("4.1.3", "Status Messages", findings, STATUS_MESSAGE_LIMITATIONS);
}
