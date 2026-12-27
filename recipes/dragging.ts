import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const DRAGGING_LIMITATIONS = [
  "Detecting draggable widgets is heuristic. Custom pointer-drag implementations that do not set draggable=\"true\" will be missed.",
  "Finding a nearby Move / increment button does not prove the alternative completes the same task. Operate the alternative with a single pointer.",
  "2.5.7 is a manual check. Keyboard support is required separately by 2.1.1.",
  "User-agent dragging, such as text selection, is out of scope. Essential dragging, such as freehand drawing, needs a documented exception.",
];

interface DragCandidate {
  selector: string;
  alternativeSelectors: string[];
}

export async function checkDraggingMovements(page: Page): Promise<RecipeResult> {
  const candidates = await page.evaluate(findDragCandidates);
  const findings: RecipeFinding[] = [];

  if (candidates.length === 0) {
    findings.push({
      criterion: "2.5.7",
      status: "manual-review",
      selector: "body",
      message:
        "No draggable=\"true\" elements were found. Inventory sliders, maps, carousels, and custom drag handlers by hand.",
    });
  }

  for (const candidate of candidates) {
    if (candidate.alternativeSelectors.length === 0) {
      findings.push({
        criterion: "2.5.7",
        status: "fail",
        selector: candidate.selector,
        message:
          "Heuristic: draggable element has no nearby single-pointer alternative control (for example Move up / Move down). Confirm manually.",
        details: candidate,
      });
    } else {
      findings.push({
        criterion: "2.5.7",
        status: "manual-review",
        selector: candidate.selector,
        message: `Nearby alternative controls found (${candidate.alternativeSelectors.join(", ")}). Operate them with click or tap and confirm the same task completes without dragging.`,
        details: candidate,
      });
    }
  }

  findings.push({
    criterion: "2.5.7",
    status: "manual-review",
    selector: "body",
    message:
      "Complete every drag task with a single pointer and no dragging. This automated pass cannot certify 2.5.7.",
  });

  const result = summarizeResult(
    "2.5.7",
    "Dragging Movements",
    findings,
    DRAGGING_LIMITATIONS,
  );

  // Manual-review findings must not be treated as a conformance pass.
  // The automated helper fails only when a draggable control has no detected alternative.
  return result;
}

function findDragCandidates(): DragCandidate[] {
  const selectorFor = (element: Element): string => {
    if (element.id) return `#${CSS.escape(element.id)}`;
    const text = element.textContent?.trim().slice(0, 40);
    return `${element.tagName.toLowerCase()}${text ? `[name="${text}"]` : ""}`;
  };

  const alternativeName = /\b(move|reorder|up|down|left|right|increase|decrease|increment|decrement|previous|next)\b/i;

  const draggables = [
    ...document.querySelectorAll("[draggable='true'], [aria-grabbed]"),
  ];

  return draggables.map((element) => {
    const scope = element.closest("li, [role='listitem'], section, article, form, body") ?? document.body;
    const buttons = [...scope.querySelectorAll("button, [role='button'], a[href]")];
    const alternativeSelectors = buttons
      .filter((button) => {
        const name = (
          button.getAttribute("aria-label") ||
          button.textContent ||
          ""
        ).trim();
        return alternativeName.test(name);
      })
      .map((button) => selectorFor(button));

    return {
      selector: selectorFor(element),
      alternativeSelectors,
    };
  });
}
