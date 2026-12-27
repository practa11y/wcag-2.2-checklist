import AxeBuilder from "@axe-core/playwright";
import type { AxeResults } from "axe-core";
import type { Page } from "@playwright/test";
import { formatAxeViolations } from "./format";

/**
 * WCAG 2.0 / 2.1 / 2.2 Level A and AA tags supported by axe-core 4.14.x.
 * Verified against the installed axe-core package:
 * - wcag22aa exists and currently maps only to the target-size rule
 * - wcag22a is not a tag in axe-core 4.14.1 (there is no WCAG 2.2 Level A rule yet)
 * - target-size is disabled by default, but withTags(["wcag22aa"]) enables it
 */
export const WCAG_AA_TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
] as const;

export interface AxeScanOptions {
  include?: string;
  exclude?: string;
  tags?: readonly string[];
}

export interface AxeScanResult {
  results: AxeResults;
  summary: string;
  passed: boolean;
  tags: string[];
  axeVersion: string;
}

export async function scanWcagAa(
  page: Page,
  options: AxeScanOptions = {},
): Promise<AxeScanResult> {
  const tags = [...(options.tags ?? WCAG_AA_TAGS)];
  let builder = new AxeBuilder({ page }).withTags(tags);

  if (options.include) builder = builder.include(options.include);
  if (options.exclude) builder = builder.exclude(options.exclude);

  const results = await builder.analyze();

  return {
    results,
    summary: formatAxeViolations(results),
    passed: results.violations.length === 0,
    tags,
    axeVersion: results.testEngine.version,
  };
}
