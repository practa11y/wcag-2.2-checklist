import type { Page } from "@playwright/test";
import { summarizeResult, type RecipeFinding, type RecipeResult } from "./types";

export const FOCUS_APPEARANCE_LIMITATIONS = [
  "This is a heuristic for 2.4.7 Focus Visible. It flags controls whose computed styles do not change on keyboard focus.",
  "It does not measure 2.4.13 Focus Appearance area (2 CSS pixel perimeter) or 3:1 contrast between focused and unfocused pixels.",
  "A style change can still be too small, too faint, or removed in forced-colors mode. Confirm indicators visually, including Windows High Contrast.",
  "Authors who move the indicator to a wrapper element may be reported as missing if the focused node itself does not change.",
];

interface StyleSnapshot {
  outlineStyle: string;
  outlineWidth: string;
  outlineColor: string;
  outlineOffset: string;
  boxShadow: string;
  borderTopColor: string;
  borderTopWidth: string;
  backgroundColor: string;
  color: string;
  textDecorationLine: string;
}

export async function checkFocusAppearance(
  page: Page,
  options: { maxTabs?: number } = {},
): Promise<RecipeResult> {
  const maxTabs = options.maxTabs ?? 60;
  const unfocused = await page.evaluate(collectUnfocusedStyles);
  const findings: RecipeFinding[] = [];
  const seen = new Set<string>();

  await page.evaluate(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
    window.scrollTo(0, 0);
  });

  for (let index = 0; index < maxTabs; index += 1) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(readFocusedStyles);
    if (!focused) continue;
    if (seen.has(focused.selector)) break;
    seen.add(focused.selector);

    const before = unfocused[focused.selector];
    if (!before) {
      findings.push({
        criterion: "2.4.7",
        status: "manual-review",
        selector: focused.selector,
        message: "Could not match this tab stop to an unfocused style snapshot.",
      });
      continue;
    }

    const hasOutline = hasVisibleOutline(focused.styles);
    const changed = indicatorChanged(before, focused.styles);

    if (!changed && !hasOutline) {
      findings.push({
        criterion: "2.4.7",
        status: "fail",
        selector: focused.selector,
        message:
          "Heuristic: no visible focus indicator. Computed styles did not change on keyboard focus and no outline is present. Supports 2.4.7; does not prove 2.4.13.",
        details: { before, after: focused.styles },
      });
    } else {
      findings.push({
        criterion: "2.4.7",
        status: "pass",
        selector: focused.selector,
        message: hasOutline
          ? `Focus outline present (${focused.styles.outlineWidth} ${focused.styles.outlineStyle}). 2.4.13 size and contrast still need manual measurement.`
          : "Computed styles changed on keyboard focus. Confirm the change is actually visible; 2.4.13 still needs manual measurement.",
        details: { before, after: focused.styles },
      });
    }
  }

  return summarizeResult(
    "2.4.13",
    "Focus Appearance heuristic (2.4.7 support)",
    findings,
    FOCUS_APPEARANCE_LIMITATIONS,
  );
}

function collectUnfocusedStyles(): Record<string, StyleSnapshot> {
  const snapshot = (element: Element): StyleSnapshot => {
    const style = getComputedStyle(element);
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineColor: style.outlineColor,
      outlineOffset: style.outlineOffset,
      boxShadow: style.boxShadow,
      borderTopColor: style.borderTopColor,
      borderTopWidth: style.borderTopWidth,
      backgroundColor: style.backgroundColor,
      color: style.color,
      textDecorationLine: style.textDecorationLine,
    };
  };

  const selectorFor = (element: Element): string => {
    if (element.id) return `#${CSS.escape(element.id)}`;
    const name = element.getAttribute("aria-label") || element.textContent?.trim().slice(0, 40);
    return `${element.tagName.toLowerCase()}${name ? `[name="${name}"]` : ""}`;
  };

  const result: Record<string, StyleSnapshot> = {};
  const candidates = document.querySelectorAll(
    "a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex='-1'])",
  );
  for (const element of candidates) {
    result[selectorFor(element)] = snapshot(element);
  }
  return result;
}

function readFocusedStyles(): { selector: string; styles: StyleSnapshot } | null {
  const element = document.activeElement;
  if (!(element instanceof HTMLElement) || element === document.body) return null;

  const selectorFor = (node: Element): string => {
    if (node.id) return `#${CSS.escape(node.id)}`;
    const name = node.getAttribute("aria-label") || node.textContent?.trim().slice(0, 40);
    return `${node.tagName.toLowerCase()}${name ? `[name="${name}"]` : ""}`;
  };

  const style = getComputedStyle(element);
  return {
    selector: selectorFor(element),
    styles: {
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineColor: style.outlineColor,
      outlineOffset: style.outlineOffset,
      boxShadow: style.boxShadow,
      borderTopColor: style.borderTopColor,
      borderTopWidth: style.borderTopWidth,
      backgroundColor: style.backgroundColor,
      color: style.color,
      textDecorationLine: style.textDecorationLine,
    },
  };
}

function hasVisibleOutline(styles: StyleSnapshot): boolean {
  return styles.outlineStyle !== "none" && Number.parseFloat(styles.outlineWidth) > 0;
}

function indicatorChanged(before: StyleSnapshot, after: StyleSnapshot): boolean {
  if (hasVisibleOutline(after) && !hasVisibleOutline(before)) return true;

  // Ignore outline colour/width/offset when no outline is drawn. Browsers can
  // change those computed values on focus even though nothing is visible.
  const visibleKeys: Array<keyof StyleSnapshot> = [
    "boxShadow",
    "borderTopColor",
    "borderTopWidth",
    "backgroundColor",
    "color",
    "textDecorationLine",
  ];
  return visibleKeys.some((key) => before[key] !== after[key]);
}
