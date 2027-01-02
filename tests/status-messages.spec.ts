import { expect, test } from "@playwright/test";
import { checkStatusMessages } from "../recipes/status-messages";

test.describe("4.1.3 status messages", () => {
  test("passes when a result count is exposed as a status message", async ({ page }) => {
    await page.goto("/status-messages/accessible.html");
    await page.getByLabel("Search").fill("wool");
    await page.getByRole("button", { name: "Search" }).click();

    await expect(page.getByRole("status")).toHaveText("2 results returned");
    const result = await checkStatusMessages(page);
    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(result.findings.some((finding) => finding.selector === "#status" && finding.status === "pass")).toBeTruthy();
  });

  test("fails when a result count is updated without a live region", async ({ page }) => {
    await page.goto("/status-messages/inaccessible.html");
    await page.getByLabel("Search").fill("wool");
    await page.getByRole("button", { name: "Search" }).click();

    await expect(page.locator("#status")).toHaveText("2 results returned");
    const result = await checkStatusMessages(page);
    expect(result.passed).toBeFalsy();
    expect(
      result.findings.some((finding) => finding.selector === "#status" && finding.status === "fail"),
    ).toBeTruthy();
  });
});
