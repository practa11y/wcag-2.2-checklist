import { expect, test } from "@playwright/test";
import { checkDraggingMovements } from "../recipes/dragging";

test.describe("2.5.7 dragging movements", () => {
  test("does not fail when draggable items have single-pointer alternatives", async ({
    page,
  }) => {
    await page.goto("/dragging/accessible.html");
    const result = await checkDraggingMovements(page);

    expect(result.passed, JSON.stringify(result.findings, null, 2)).toBeTruthy();
    expect(
      result.findings.some(
        (finding) =>
          finding.selector === "#item-intro" && finding.status === "manual-review",
      ),
    ).toBeTruthy();
  });

  test("fails when draggable items have no detected single-pointer alternative", async ({
    page,
  }) => {
    await page.goto("/dragging/inaccessible.html");
    const result = await checkDraggingMovements(page);

    expect(result.passed).toBeFalsy();
    expect(
      result.findings
        .filter((finding) => finding.status === "fail")
        .map((finding) => finding.selector),
    ).toEqual(expect.arrayContaining(["#item-intro", "#item-interview", "#item-credits"]));
  });
});
