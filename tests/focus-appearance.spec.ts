import { expect, test } from "@playwright/test";
import { checkFocusAppearance } from "../recipes/focus-appearance";

test.describe("2.4.7 / 2.4.13 focus appearance heuristic", () => {
  test("passes when keyboard focus changes the computed indicator", async ({ page }) => {
    await page.goto("/focus-appearance/accessible.html");
    const result = await checkFocusAppearance(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(result.findings.some((finding) => finding.selector === "#save")).toBeTruthy();
    expect(result.limitations.some((item) => item.includes("heuristic"))).toBeTruthy();
  });

  test("fails when focus styles are removed and nothing replaces them", async ({ page }) => {
    await page.goto("/focus-appearance/inaccessible.html");
    const result = await checkFocusAppearance(page);

    expect(result.passed).toBeFalsy();
    const failures = result.findings.filter((finding) => finding.status === "fail");
    expect(failures.map((finding) => finding.selector)).toEqual(
      expect.arrayContaining(["#account", "#nickname", "#save"]),
    );
  });
});
