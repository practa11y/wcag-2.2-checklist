import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

const MIN_SIZE = 24;
const CIRCLE_RADIUS = 12;

export const TARGET_SIZE_LIMITATIONS = [
  "The inline exception is detected with a heuristic (links inside sentences or constrained by surrounding text) and is reported as manual-review, not as an automated pass.",
  "Equivalent, user-agent, and essential exceptions cannot be decided automatically and need a manual review.",
  "Bounding boxes are axis-aligned. Clipped, rotated, or non-rectangular hit areas may be measured larger than the actual target.",
  "Targets obscured by user-opened content are still measured; WCAG 2.5.8 does not apply while a target is obscured by content shown after a user interaction.",
];

interface MeasuredTarget {
  selector: string;
  width: number;
  height: number;
  left: number;
  top: number;
  right: number;
  bottom: number;
  cx: number;
  cy: number;
  undersized: boolean;
  inlineCandidate: boolean;
}

export async function checkTargetSize(page: Page): Promise<RecipeResult> {
  const targets = await page.evaluate(
    ({ minSize }) => {
      const selectorFor = (element: Element): string => {
        if (element.id) return `#${CSS.escape(element.id)}`;
        const parts: string[] = [];
        let node: Element | null = element;
        while (node && node.nodeType === 1 && parts.length < 4) {
          let part = node.tagName.toLowerCase();
          if (node.id) {
            parts.unshift(`#${CSS.escape(node.id)}`);
            break;
          }
          const parent: HTMLElement | null = node.parentElement;
          if (parent) {
            const current: Element = node;
            const siblings = [...parent.children].filter(
              (child) => child.tagName === current.tagName,
            );
            if (siblings.length > 1) {
              part += `:nth-of-type(${siblings.indexOf(current) + 1})`;
            }
          }
          parts.unshift(part);
          node = parent;
        }
        return parts.join(" > ");
      };

      const isVisible = (element: Element): boolean => {
        const style = getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden") return false;
        if (Number(style.opacity) === 0) return false;
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      };

      const isDisabled = (element: Element): boolean => {
        if (element.hasAttribute("disabled")) return true;
        if (element.getAttribute("aria-disabled") === "true") return true;
        return false;
      };

      const isInlineCandidate = (element: Element): boolean => {
        if (!(element instanceof HTMLAnchorElement) || !element.getAttribute("href")) {
          return false;
        }
        const parent = element.parentElement;
        if (!parent) return false;
        const parentTag = parent.tagName.toLowerCase();
        const inSentence = ["p", "li", "td", "dd", "figcaption", "blockquote", "span"].includes(
          parentTag,
        );
        const surroundingText = (parent.textContent ?? "").replace(element.textContent ?? "", "").trim();
        const display = getComputedStyle(element).display;
        return inSentence && surroundingText.length > 0 && (display === "inline" || display === "inline-block");
      };

      const candidates = [
        ...document.querySelectorAll(
          [
            "a[href]",
            "button",
            "input:not([type='hidden'])",
            "select",
            "textarea",
            "summary",
            "[role='button']",
            "[role='link']",
            "[role='checkbox']",
            "[role='radio']",
            "[role='switch']",
            "[role='tab']",
            "[role='menuitem']",
            "[tabindex]:not([tabindex='-1'])",
          ].join(","),
        ),
      ];

      const unique = [...new Set(candidates)];

      return unique
        .filter((element) => isVisible(element) && !isDisabled(element))
        .filter((element) => !element.closest("[aria-hidden='true']"))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            selector: selectorFor(element),
            width: rect.width,
            height: rect.height,
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
            cx: rect.left + rect.width / 2,
            cy: rect.top + rect.height / 2,
            undersized: rect.width < minSize || rect.height < minSize,
            inlineCandidate: isInlineCandidate(element),
          };
        });
    },
    { minSize: MIN_SIZE },
  );

  const findings: RecipeFinding[] = [];

  for (const target of targets) {
    if (!target.undersized) {
      findings.push({
        criterion: "2.5.8",
        status: "pass",
        selector: target.selector,
        message: `Target is ${round(target.width)}×${round(target.height)} CSS px.`,
        details: { width: target.width, height: target.height },
      });
      continue;
    }

    if (target.inlineCandidate) {
      findings.push({
        criterion: "2.5.8",
        status: "manual-review",
        selector: target.selector,
        message:
          "Undersized target looks inline with surrounding text. Confirm the WCAG 2.5.8 inline exception by hand.",
        details: { width: target.width, height: target.height },
      });
      continue;
    }

    const spacing = spacingExceptionHolds(target, targets);
    if (spacing.ok) {
      findings.push({
        criterion: "2.5.8",
        status: "pass",
        selector: target.selector,
        message: `Undersized target (${round(target.width)}×${round(target.height)} CSS px) meets the 24 CSS px spacing exception.`,
        details: { width: target.width, height: target.height },
      });
      continue;
    }

    findings.push({
      criterion: "2.5.8",
      status: "fail",
      selector: target.selector,
      message: `Target is ${round(target.width)}×${round(target.height)} CSS px and fails the spacing exception (${spacing.reason}).`,
      details: {
        width: target.width,
        height: target.height,
        reason: spacing.reason,
      },
    });
  }

  return summarizeResult("2.5.8", "Target Size (Minimum)", findings, TARGET_SIZE_LIMITATIONS);
}

function spacingExceptionHolds(
  target: MeasuredTarget,
  targets: MeasuredTarget[],
): { ok: boolean; reason: string } {
  for (const other of targets) {
    if (other.selector === target.selector) continue;

    if (circleIntersectsRect(target.cx, target.cy, CIRCLE_RADIUS, other)) {
      return {
        ok: false,
        reason: `24 CSS px circle intersects ${other.selector}`,
      };
    }

    if (
      other.undersized &&
      distance(target.cx, target.cy, other.cx, other.cy) < MIN_SIZE
    ) {
      return {
        ok: false,
        reason: `24 CSS px circle intersects the circle of undersized target ${other.selector}`,
      };
    }
  }

  return { ok: true, reason: "" };
}

function circleIntersectsRect(
  cx: number,
  cy: number,
  radius: number,
  rect: MeasuredTarget,
): boolean {
  const closestX = clamp(cx, rect.left, rect.right);
  const closestY = clamp(cy, rect.top, rect.bottom);
  return distance(cx, cy, closestX, closestY) < radius;
}

function distance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.hypot(x2 - x1, y2 - y1);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number): string {
  return value.toFixed(1);
}
