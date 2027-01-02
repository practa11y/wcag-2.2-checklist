import { expect, test } from "@playwright/test";
import { checkErrorSuggestion } from "../recipes/error-suggestion";

test.describe("3.3.3 error suggestion", () => {
  test("passes when error messages suggest a correction", async ({ page }) => {
    await page.goto("/error-suggestion/accessible.html");
    const result = await checkErrorSuggestion(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#email-error", "#month-error"]));
  });

  test("fails when error messages are generic", async ({ page }) => {
    await page.goto("/error-suggestion/inaccessible.html");
    const result = await checkErrorSuggestion(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#email-error", "#month-error"]));
  });
});
