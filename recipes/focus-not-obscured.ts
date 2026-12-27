import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const FOCUS_NOT_OBSCURED_LIMITATIONS = [
  "This check samples points on the focused component. A sliver of visibility passes 2.4.11 (Minimum) and may still fail 2.4.12 (Enhanced).",
  "elementsFromPoint does not report overlays with pointer-events: none, or purely visual obscuring such as a high-opacity blur with no hit target.",
  "User-opened content that can be dismissed without moving focus is allowed by 2.4.11 Note 2 and is not modelled here.",
  "Repeat the keyboard pass at 200% zoom and at a 320 CSS pixel viewport; sticky chrome often wraps and grows.",
];

interface FocusSample {
  selector: string;
  entirelyHidden: boolean;
  visibleSamples: number;
  totalSamples: number;
  coveringSelectors: string[];
}

export async function checkFocusNotObscured(
  page: Page,
  options: { maxTabs?: number } = {},
): Promise<RecipeResult> {
  const maxTabs = options.maxTabs ?? 60;
  const findings: RecipeFinding[] = [];
  const seen = new Set<string>();

  await page.evaluate(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
    window.scrollTo(0, 0);
  });

  for (let index = 0; index < maxTabs; index += 1) {
    await page.keyboard.press("Tab");
    const sample = await page.evaluate(sampleFocusedElement);

    if (!sample) continue;
    if (seen.has(sample.selector)) break;
    seen.add(sample.selector);

    if (sample.entirelyHidden) {
      findings.push({
        criterion: "2.4.11",
        status: "fail",
        selector: sample.selector,
        message: `Focused component is entirely hidden (${sample.visibleSamples}/${sample.totalSamples} sample points visible). Covering content: ${sample.coveringSelectors.join(", ") || "unknown"}.`,
        details: sample,
      });
    } else {
      findings.push({
        criterion: "2.4.11",
        status: "pass",
        selector: sample.selector,
        message: `Focused component is at least partly visible (${sample.visibleSamples}/${sample.totalSamples} sample points).`,
        details: sample,
      });
    }
  }

  if (findings.length === 0) {
    findings.push({
      criterion: "2.4.11",
      status: "manual-review",
      selector: "body",
      message: "No keyboard tab stops were found. Confirm the page is keyboard operable.",
    });
  }

  return summarizeResult(
    "2.4.11",
    "Focus Not Obscured (Minimum)",
    findings,
    FOCUS_NOT_OBSCURED_LIMITATIONS,
  );
}

function sampleFocusedElement(): FocusSample | null {
  const element = document.activeElement;
  if (!(element instanceof HTMLElement) || element === document.body) {
    return null;
  }

  const selectorFor = (node: Element): string => {
    if (node.id) return `#${CSS.escape(node.id)}`;
    const name = node.getAttribute("aria-label") || node.textContent?.trim().slice(0, 40);
    return `${node.tagName.toLowerCase()}${name ? `[name="${name}"]` : ""}`;
  };

  const rect = element.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return {
      selector: selectorFor(element),
      entirelyHidden: false,
      visibleSamples: 0,
      totalSamples: 0,
      coveringSelectors: [],
    };
  }

  const insetX = Math.min(2, rect.width / 4);
  const insetY = Math.min(2, rect.height / 4);
  const xs = [rect.left + insetX, rect.left + rect.width / 2, rect.right - insetX];
  const ys = [rect.top + insetY, rect.top + rect.height / 2, rect.bottom - insetY];

  let visibleSamples = 0;
  let totalSamples = 0;
  const covering = new Set<string>();

  for (const x of xs) {
    for (const y of ys) {
      totalSamples += 1;
      if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) {
        continue;
      }

      const stack = document.elementsFromPoint(x, y);
      const top = stack[0];
      if (!top) continue;

      const focusedIsReached =
        top === element || element.contains(top) || stack.includes(element);

      if (focusedIsReached && (top === element || element.contains(top))) {
        visibleSamples += 1;
        continue;
      }

      if (focusedIsReached) {
        const coverIndex = stack.findIndex(
          (node) => node === element || element.contains(node),
        );
        const blockers = stack.slice(0, Math.max(coverIndex, 0));
        const blocked = blockers.some(
          (node) => node !== element && !element.contains(node),
        );
        if (!blocked) {
          visibleSamples += 1;
        } else if (blockers[0]) {
          covering.add(selectorFor(blockers[0]));
        }
        continue;
      }

      covering.add(selectorFor(top));
    }
  }

  return {
    selector: selectorFor(element),
    entirelyHidden: visibleSamples === 0,
    visibleSamples,
    totalSamples,
    coveringSelectors: [...covering],
  };
}
