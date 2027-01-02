import { expect, test } from "@playwright/test";
import { checkErrorIdentification } from "../recipes/error-identification";

test.describe("3.3.1 error identification", () => {
  test("passes when invalid fields are identified with associated error text", async ({ page }) => {
    await page.goto("/error-identification/accessible.html");
    const result = await checkErrorIdentification(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#full-name", "#email"]));
  });

  test("fails when errors are shown only with an invalid style", async ({ page }) => {
    await page.goto("/error-identification/inaccessible.html");
    const result = await checkErrorIdentification(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#full-name", "#email"]));
  });
});
