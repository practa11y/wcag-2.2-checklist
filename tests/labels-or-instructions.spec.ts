import { expect, test } from "@playwright/test";
import { checkLabelsOrInstructions } from "../recipes/labels-or-instructions";

test.describe("3.3.2 labels or instructions", () => {
  test("passes when fields have visible labels and instructions", async ({ page }) => {
    await page.goto("/labels-or-instructions/accessible.html");
    const result = await checkLabelsOrInstructions(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#email", "#dob", "#password"]));
  });

  test("fails when fields rely on placeholders or aria-label alone", async ({ page }) => {
    await page.goto("/labels-or-instructions/inaccessible.html");
    const result = await checkLabelsOrInstructions(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#email", "#dob", "#password"]));
  });
});
