import type { AxeResults, Result } from "axe-core";
import type { RecipeResult } from "./types";

export function formatAxeViolations(results: AxeResults): string {
  if (results.violations.length === 0) {
    return "axe-core reported no violations for the selected tags.";
  }

  return results.violations
    .map((violation) => formatAxeRule(violation))
    .join("\n\n");
}

function formatAxeRule(violation: Result): string {
  const nodes = violation.nodes
    .map((node, index) => {
      const target = node.target.join(" ");
      const summary = node.failureSummary?.replace(/\s+/g, " ").trim() ?? "";
      return `  ${index + 1}. ${target}${summary ? ` — ${summary}` : ""}`;
    })
    .join("\n");

  return [
    `${violation.id} (${violation.impact ?? "unknown"}): ${violation.help}`,
    `  ${violation.helpUrl}`,
    nodes,
  ].join("\n");
}

export function formatRecipeResult(result: RecipeResult): string {
  const header = `${result.criterion} ${result.name}: ${result.passed ? "no automated failures" : "automated failures found"}`;
  const findings =
    result.findings.length === 0
      ? "  (no findings)"
      : result.findings
          .map(
            (finding) =>
              `  [${finding.status}] ${finding.selector}: ${finding.message}`,
          )
          .join("\n");
  const limitations = result.limitations.map((item) => `  - ${item}`).join("\n");

  return [header, findings, "Limitations:", limitations].join("\n");
}
