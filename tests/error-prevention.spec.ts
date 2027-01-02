import { expect, test } from "@playwright/test";
import { checkErrorPrevention } from "../recipes/error-prevention";

test.describe("3.3.4 error prevention", () => {
  test("passes when a payment can be reviewed and confirmed", async ({ page }) => {
    await page.goto("/error-prevention/accessible.html");
    const result = await checkErrorPrevention(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(result.findings.some((finding) => finding.status === "pass")).toBeTruthy();
    expect(result.findings.some((finding) => finding.status === "manual-review")).toBeTruthy();
  });

  test("fails when payment is submitted with no review or confirmation", async ({ page }) => {
    await page.goto("/error-prevention/inaccessible.html");
    const result = await checkErrorPrevention(page);

    expect(result.passed).toBeFalsy();
    expect(result.findings.some((finding) => finding.status === "fail")).toBeTruthy();
  });
});
