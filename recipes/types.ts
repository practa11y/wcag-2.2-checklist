export type FindingStatus = "pass" | "fail" | "manual-review";

export interface RecipeFinding {
  criterion: string;
  status: FindingStatus;
  selector: string;
  message: string;
  details?: unknown;
}

export interface RecipeResult {
  criterion: string;
  name: string;
  /** True when no finding has status "fail". Manual-review items do not fail the automated check. */
  passed: boolean;
  findings: RecipeFinding[];
  limitations: string[];
}

export function summarizeResult(
  criterion: string,
  name: string,
  findings: RecipeFinding[],
  limitations: string[],
): RecipeResult {
  return {
    criterion,
    name,
    passed: findings.every((finding) => finding.status !== "fail"),
    findings,
    limitations,
  };
}
