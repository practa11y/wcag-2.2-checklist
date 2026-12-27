import { expect, test } from "@playwright/test";
import { checkRedundantEntrySupport } from "../recipes/redundant-entry";

test.describe("3.3.7 redundant entry support", () => {
  test("passes when personal-data fields expose autocomplete tokens", async ({ page }) => {
    await page.goto("/redundant-entry/accessible.html");
    const result = await checkRedundantEntrySupport(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.filter((finding) => finding.status === "pass").length,
    ).toBeGreaterThanOrEqual(4);
    expect(
      result.findings.some((finding) => finding.status === "manual-review"),
    ).toBeTruthy();
  });

  test("fails when personal-data fields omit autocomplete", async ({ page }) => {
    await page.goto("/redundant-entry/inaccessible.html");
    const result = await checkRedundantEntrySupport(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#email", "#name", "#phone", "#address"]));
  });
});
