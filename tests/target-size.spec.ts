import { expect, test } from "@playwright/test";
import { checkTargetSize } from "../recipes/target-size";

test.describe("2.5.8 target size", () => {
  test("passes on the accessible fixture, including spacing and inline review", async ({
    page,
  }) => {
    await page.goto("/target-size/accessible.html");
    const result = await checkTargetSize(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(result.findings.some((finding) => finding.selector === "#bold" && finding.status === "pass")).toBeTruthy();
    expect(
      result.findings.some(
        (finding) => finding.selector === "#tiny-a" && finding.status === "pass",
      ),
    ).toBeTruthy();
    expect(
      result.findings.some(
        (finding) =>
          finding.selector === "#inline-help" && finding.status === "manual-review",
      ),
    ).toBeTruthy();
  });

  test("fails on packed undersized targets", async ({ page }) => {
    await page.goto("/target-size/inaccessible.html");
    const result = await checkTargetSize(page);

    expect(result.passed).toBeFalsy();
    const failures = result.findings.filter((finding) => finding.status === "fail");
    expect(failures.length).toBeGreaterThanOrEqual(3);
    expect(failures.map((finding) => finding.selector)).toEqual(
      expect.arrayContaining(["#bold", "#italic", "#underline"]),
    );
  });
});
