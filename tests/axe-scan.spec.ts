import { expect, test } from "@playwright/test";
import { scanWcagAa, WCAG_AA_TAGS } from "../recipes/axe-scan";

test.describe("axe scan helper", () => {
  test("uses WCAG 2.0, 2.1, and 2.2 A/AA tags including wcag22aa", async ({ page }) => {
    await page.goto("/axe-scan/accessible.html");
    const scan = await scanWcagAa(page);

    expect(scan.tags).toEqual([...WCAG_AA_TAGS]);
    expect(scan.axeVersion).toMatch(/^\d+\.\d+/);
    expect(scan.passed, scan.summary).toBeTruthy();
  });

  test("passes on the accessible fixture", async ({ page }) => {
    await page.goto("/axe-scan/accessible.html");
    const scan = await scanWcagAa(page);
    expect(scan.results.violations, scan.summary).toEqual([]);
  });

  test("fails on the inaccessible fixture and prints readable output", async ({ page }) => {
    await page.goto("/axe-scan/inaccessible.html");
    const scan = await scanWcagAa(page);

    expect(scan.passed).toBeFalsy();
    expect(scan.results.violations.length).toBeGreaterThan(0);
    expect(scan.summary).toContain("image-alt");
    expect(scan.summary).toMatch(/button-name|label/);
  });

  test("wcag22aa enables the target-size rule that is disabled by default", async ({ page }) => {
    await page.goto("/target-size/inaccessible.html");

    const without22 = await scanWcagAa(page, {
      tags: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
    });
    const with22 = await scanWcagAa(page);

    const ranTargetSize = (scan: typeof with22) =>
      [
        ...scan.results.passes,
        ...scan.results.violations,
        ...scan.results.incomplete,
        ...scan.results.inapplicable,
      ].some((rule) => rule.id === "target-size");

    expect(ranTargetSize(without22)).toBeFalsy();
    expect(ranTargetSize(with22)).toBeTruthy();
    expect(with22.results.violations.some((rule) => rule.id === "target-size")).toBeTruthy();
  });
});
