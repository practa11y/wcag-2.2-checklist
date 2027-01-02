import { expect, test } from "@playwright/test";
import { checkIdentifyInputPurpose } from "../recipes/identify-input-purpose";

test.describe("1.3.5 identify input purpose", () => {
  test("passes when user-purpose fields expose valid autocomplete tokens", async ({ page }) => {
    await page.goto("/identify-input-purpose/accessible.html");
    const result = await checkIdentifyInputPurpose(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#full-name", "#email", "#phone", "#address-line1", "#postcode"]));
    expect(
      result.findings.some(
        (finding) => finding.selector === "#recipient-email" && finding.status === "manual-review",
      ),
    ).toBeTruthy();
  });

  test("fails when personal fields omit or invent autocomplete tokens", async ({ page }) => {
    await page.goto("/identify-input-purpose/inaccessible.html");
    const result = await checkIdentifyInputPurpose(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#full-name", "#email", "#phone", "#address-line1", "#postcode"]));
  });
});
