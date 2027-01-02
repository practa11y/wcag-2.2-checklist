import { expect, test } from "@playwright/test";
import { checkLabelInName } from "../recipes/label-in-name";

test.describe("2.5.3 label in name", () => {
  test("passes when accessible names contain the visible labels", async ({ page }) => {
    await page.goto("/label-in-name/accessible.html");
    const result = await checkLabelInName(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").length,
    ).toBeGreaterThanOrEqual(4);
  });

  test("fails when aria-label replaces the visible text", async ({ page }) => {
    await page.goto("/label-in-name/inaccessible.html");
    const result = await checkLabelInName(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#q", "#search-submit", "#save"]));
  });
});
