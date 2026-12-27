import { expect, test } from "@playwright/test";
import { checkFocusNotObscured } from "../recipes/focus-not-obscured";

test.describe("2.4.11 focus not obscured", () => {
  test.use({ viewport: { width: 640, height: 360 } });

  test("passes when sticky chrome leaves focused fields visible", async ({ page }) => {
    await page.goto("/focus-not-obscured/accessible.html");
    const result = await checkFocusNotObscured(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(result.findings.some((finding) => finding.selector === "#notes")).toBeTruthy();
  });

  test("fails when author content entirely hides focused fields", async ({ page }) => {
    await page.goto("/focus-not-obscured/inaccessible.html");
    const result = await checkFocusNotObscured(page);

    expect(result.passed).toBeFalsy();
    const failures = result.findings.filter((finding) => finding.status === "fail");
    expect(failures.length).toBeGreaterThan(0);
  });
});
