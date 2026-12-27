import { expect, test } from "@playwright/test";
import { checkAccessibleAuthentication } from "../recipes/accessible-auth";

test.describe("3.3.8 accessible authentication", () => {
  test("passes when paste is allowed and autocomplete tokens are present", async ({
    page,
  }) => {
    await page.goto("/accessible-auth/accessible.html");
    const result = await checkAccessibleAuthentication(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.some(
        (finding) =>
          finding.selector === "#password" &&
          finding.message.includes("current-password"),
      ),
    ).toBeTruthy();
    expect(
      result.findings.some(
        (finding) =>
          finding.selector === "#otp" && finding.message.includes("one-time-code"),
      ),
    ).toBeTruthy();
  });

  test("fails when paste is blocked or autocomplete is missing", async ({ page }) => {
    await page.goto("/accessible-auth/inaccessible.html");
    const result = await checkAccessibleAuthentication(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings.some(
        (finding) => finding.selector === "#password" && finding.message.includes("Paste is blocked"),
      ),
    ).toBeTruthy();
    expect(
      result.findings.some(
        (finding) =>
          finding.selector === "#otp" && finding.message.includes("one-time-code"),
      ),
    ).toBeTruthy();
  });
});
