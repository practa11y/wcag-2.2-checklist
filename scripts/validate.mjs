#!/usr/bin/env node
/**
 * Zero-dependency validator for the WCAG 2.2 engineering checklist dataset.
 * Requires Node.js 20 or later.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, normalize, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = join(ROOT, "data", "wcag-2.2.json");
const SCHEMA_PATH = join(ROOT, "schemas", "wcag-2.2.schema.json");
const MAPPING_PATH = join(ROOT, "data", "compliance-mapping.json");
const MAPPING_SCHEMA_PATH = join(ROOT, "schemas", "compliance-mapping.schema.json");
const GUIDES_DIR = join(ROOT, "guides");
const MANUAL_DIR = join(ROOT, "manual");
const DOCS_DIR = join(ROOT, "docs");

const OFFICIAL_SOURCE_HOSTS = new Set([
  "eur-lex.europa.eu",
  "www.etsi.org",
  "etsi.org",
  "www.legislation.gov.uk",
  "legislation.gov.uk",
  "www.gov.uk",
  "gov.uk",
  "www.ada.gov",
  "ada.gov",
  "www.federalregister.gov",
  "federalregister.gov",
  "www.w3.org",
  "w3.org",
]);

const WCAG_22_AA_ADDITIONS = ["2.4.11", "2.5.7", "2.5.8", "3.2.6", "3.3.7", "3.3.8"];

const NEW_WCAG_22_IDS = [
  "2.4.11",
  "2.4.12",
  "2.4.13",
  "2.5.7",
  "2.5.8",
  "3.2.6",
  "3.3.7",
  "3.3.8",
  "3.3.9",
];

const OFFICIAL_CRITERIA = {
  "1.1.1": { title: "Non-text Content", level: "A", slug: "non-text-content" },
  "1.2.1": {
    title: "Audio-only and Video-only (Prerecorded)",
    level: "A",
    slug: "audio-only-and-video-only-prerecorded",
  },
  "1.2.2": { title: "Captions (Prerecorded)", level: "A", slug: "captions-prerecorded" },
  "1.2.3": {
    title: "Audio Description or Media Alternative (Prerecorded)",
    level: "A",
    slug: "audio-description-or-media-alternative-prerecorded",
  },
  "1.2.4": { title: "Captions (Live)", level: "AA", slug: "captions-live" },
  "1.2.5": {
    title: "Audio Description (Prerecorded)",
    level: "AA",
    slug: "audio-description-prerecorded",
  },
  "1.3.1": { title: "Info and Relationships", level: "A", slug: "info-and-relationships" },
  "1.3.2": { title: "Meaningful Sequence", level: "A", slug: "meaningful-sequence" },
  "1.3.3": { title: "Sensory Characteristics", level: "A", slug: "sensory-characteristics" },
  "1.3.4": { title: "Orientation", level: "AA", slug: "orientation" },
  "1.3.5": { title: "Identify Input Purpose", level: "AA", slug: "identify-input-purpose" },
  "1.4.1": { title: "Use of Color", level: "A", slug: "use-of-color" },
  "1.4.2": { title: "Audio Control", level: "A", slug: "audio-control" },
  "1.4.3": { title: "Contrast (Minimum)", level: "AA", slug: "contrast-minimum" },
  "1.4.4": { title: "Resize Text", level: "AA", slug: "resize-text" },
  "1.4.5": { title: "Images of Text", level: "AA", slug: "images-of-text" },
  "1.4.10": { title: "Reflow", level: "AA", slug: "reflow" },
  "1.4.11": { title: "Non-text Contrast", level: "AA", slug: "non-text-contrast" },
  "1.4.12": { title: "Text Spacing", level: "AA", slug: "text-spacing" },
  "1.4.13": {
    title: "Content on Hover or Focus",
    level: "AA",
    slug: "content-on-hover-or-focus",
  },
  "2.1.1": { title: "Keyboard", level: "A", slug: "keyboard" },
  "2.1.2": { title: "No Keyboard Trap", level: "A", slug: "no-keyboard-trap" },
  "2.1.4": { title: "Character Key Shortcuts", level: "A", slug: "character-key-shortcuts" },
  "2.2.1": { title: "Timing Adjustable", level: "A", slug: "timing-adjustable" },
  "2.2.2": { title: "Pause, Stop, Hide", level: "A", slug: "pause-stop-hide" },
  "2.3.1": {
    title: "Three Flashes or Below Threshold",
    level: "A",
    slug: "three-flashes-or-below-threshold",
  },
  "2.4.1": { title: "Bypass Blocks", level: "A", slug: "bypass-blocks" },
  "2.4.2": { title: "Page Titled", level: "A", slug: "page-titled" },
  "2.4.3": { title: "Focus Order", level: "A", slug: "focus-order" },
  "2.4.4": { title: "Link Purpose (In Context)", level: "A", slug: "link-purpose-in-context" },
  "2.4.5": { title: "Multiple Ways", level: "AA", slug: "multiple-ways" },
  "2.4.6": { title: "Headings and Labels", level: "AA", slug: "headings-and-labels" },
  "2.4.7": { title: "Focus Visible", level: "AA", slug: "focus-visible" },
  "2.4.11": {
    title: "Focus Not Obscured (Minimum)",
    level: "AA",
    slug: "focus-not-obscured-minimum",
  },
  "2.4.12": {
    title: "Focus Not Obscured (Enhanced)",
    level: "AAA",
    slug: "focus-not-obscured-enhanced",
  },
  "2.4.13": { title: "Focus Appearance", level: "AAA", slug: "focus-appearance" },
  "2.5.1": { title: "Pointer Gestures", level: "A", slug: "pointer-gestures" },
  "2.5.2": { title: "Pointer Cancellation", level: "A", slug: "pointer-cancellation" },
  "2.5.3": { title: "Label in Name", level: "A", slug: "label-in-name" },
  "2.5.4": { title: "Motion Actuation", level: "A", slug: "motion-actuation" },
  "2.5.7": { title: "Dragging Movements", level: "AA", slug: "dragging-movements" },
  "2.5.8": { title: "Target Size (Minimum)", level: "AA", slug: "target-size-minimum" },
  "3.1.1": { title: "Language of Page", level: "A", slug: "language-of-page" },
  "3.1.2": { title: "Language of Parts", level: "AA", slug: "language-of-parts" },
  "3.2.1": { title: "On Focus", level: "A", slug: "on-focus" },
  "3.2.2": { title: "On Input", level: "A", slug: "on-input" },
  "3.2.3": { title: "Consistent Navigation", level: "AA", slug: "consistent-navigation" },
  "3.2.4": {
    title: "Consistent Identification",
    level: "AA",
    slug: "consistent-identification",
  },
  "3.2.6": { title: "Consistent Help", level: "A", slug: "consistent-help" },
  "3.3.1": { title: "Error Identification", level: "A", slug: "error-identification" },
  "3.3.2": { title: "Labels or Instructions", level: "A", slug: "labels-or-instructions" },
  "3.3.3": { title: "Error Suggestion", level: "AA", slug: "error-suggestion" },
  "3.3.4": {
    title: "Error Prevention (Legal, Financial, Data)",
    level: "AA",
    slug: "error-prevention-legal-financial-data",
  },
  "3.3.7": { title: "Redundant Entry", level: "A", slug: "redundant-entry" },
  "3.3.8": {
    title: "Accessible Authentication (Minimum)",
    level: "AA",
    slug: "accessible-authentication-minimum",
  },
  "3.3.9": {
    title: "Accessible Authentication (Enhanced)",
    level: "AAA",
    slug: "accessible-authentication-enhanced",
  },
  "4.1.2": { title: "Name, Role, Value", level: "A", slug: "name-role-value" },
  "4.1.3": { title: "Status Messages", level: "AA", slug: "status-messages" },
};

const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    fail(`Could not parse JSON at ${relative(ROOT, path)}: ${error.message}`);
    return null;
  }
}

function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function resolveRef(schemaRoot, ref) {
  if (!ref.startsWith("#/")) {
    throw new Error(`Unsupported $ref: ${ref}`);
  }
  return ref
    .slice(2)
    .split("/")
    .reduce((node, key) => node[key], schemaRoot);
}

function validateSchema(schemaRoot, schema, value, path) {
  if (schema.$ref) {
    validateSchema(schemaRoot, resolveRef(schemaRoot, schema.$ref), value, path);
    return;
  }

  if (schema.const !== undefined && value !== schema.const) {
    fail(`${path} must equal ${JSON.stringify(schema.const)}`);
  }

  if (schema.enum && !schema.enum.includes(value)) {
    fail(`${path} must be one of ${schema.enum.join(", ")}`);
  }

  if (schema.type) {
    const actual = typeOf(value);
    if (actual !== schema.type) {
      fail(`${path} must be of type ${schema.type}, received ${actual}`);
      return;
    }
  }

  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      fail(`${path} must have minLength ${schema.minLength}`);
    }
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) {
      fail(`${path} must match pattern ${schema.pattern}`);
    }
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      fail(`${path} must have at least ${schema.minItems} items`);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      fail(`${path} must have at most ${schema.maxItems} items`);
    }
    if (schema.items) {
      value.forEach((item, index) => {
        validateSchema(schemaRoot, schema.items, item, `${path}[${index}]`);
      });
    }
  }

  if (value && typeof value === "object" && !Array.isArray(value)) {
    const properties = schema.properties ?? {};
    for (const key of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) {
        fail(`${path} is missing required property "${key}"`);
      }
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!Object.prototype.hasOwnProperty.call(properties, key)) {
          fail(`${path} has unexpected property "${key}"`);
        }
      }
    }
    for (const [key, childSchema] of Object.entries(properties)) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        validateSchema(schemaRoot, childSchema, value[key], `${path}.${key}`);
      }
    }
  }
}

function collectMarkdownFiles() {
  const files = [
    join(ROOT, "README.md"),
    join(ROOT, "CONTRIBUTING.md"),
    join(ROOT, "CODE_OF_CONDUCT.md"),
  ];
  for (const directory of [GUIDES_DIR, MANUAL_DIR, DOCS_DIR]) {
    if (!existsSync(directory)) continue;
    for (const name of readdirSync(directory)) {
      if (name.endsWith(".md")) files.push(join(directory, name));
    }
  }
  return files;
}

function extractMarkdownLinks(markdown) {
  const links = [];
  const pattern = /(?<!!)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = pattern.exec(markdown))) {
    links.push(match[2]);
  }
  return links;
}

function extractMarkdownImages(markdown) {
  const images = [];
  const pattern = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = pattern.exec(markdown))) {
    images.push({ alt: match[1], href: match[2] });
  }
  return images;
}

function isExternalOrSpecial(href) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("#")
  );
}

function validateMarkdownLinks() {
  for (const file of collectMarkdownFiles()) {
    if (!existsSync(file)) {
      fail(`Missing Markdown file ${relative(ROOT, file)}`);
      continue;
    }
    const markdown = readFileSync(file, "utf8");
    for (const href of extractMarkdownLinks(markdown)) {
      if (isExternalOrSpecial(href)) continue;
      const [pathPart] = href.split("#");
      if (!pathPart) continue;
      const target = resolve(dirname(file), pathPart);
      const relativeTarget = relative(ROOT, target);
      if (relativeTarget.startsWith("..") || relativeTarget.includes(`..${sep}`)) {
        fail(`${relative(ROOT, file)} links outside the repository: ${href}`);
        continue;
      }
      if (!existsSync(target)) {
        fail(`${relative(ROOT, file)} has a broken internal link: ${href}`);
      }
    }
    for (const image of extractMarkdownImages(markdown)) {
      if (!image.alt.trim()) {
        fail(`${relative(ROOT, file)} has a Markdown image without alternative text: ${image.href}`);
      }
      if (isExternalOrSpecial(image.href)) continue;
      const [pathPart] = image.href.split("#");
      if (!pathPart) continue;
      const target = resolve(dirname(file), pathPart);
      const relativeTarget = relative(ROOT, target);
      if (relativeTarget.startsWith("..") || relativeTarget.includes(`..${sep}`)) {
        fail(`${relative(ROOT, file)} links outside the repository: ${image.href}`);
        continue;
      }
      if (!existsSync(target)) {
        fail(`${relative(ROOT, file)} has a broken internal image: ${image.href}`);
      }
    }
  }
}

function validateDatasetRules(dataset) {
  if (!dataset || !Array.isArray(dataset.criteria)) return;

  if (!/4\.1\.1/.test(dataset.notes) || !/Parsing/i.test(dataset.notes)) {
    fail('notes must explain that 4.1.1 Parsing is obsolete and removed in WCAG 2.2');
  }

  const ids = dataset.criteria.map((criterion) => criterion.id);
  const uniqueIds = new Set(ids);
  if (uniqueIds.size !== ids.length) {
    fail("criterion ids must be unique");
  }

  if (ids.includes("4.1.1")) {
    fail("4.1.1 Parsing is obsolete in WCAG 2.2 and must not be listed as an active criterion");
  }

  const counts = { A: 0, AA: 0, AAA: 0 };
  const newIds = [];
  const referencedGuides = new Set();

  for (const criterion of dataset.criteria) {
    if (counts[criterion.level] !== undefined) counts[criterion.level] += 1;

    const official = OFFICIAL_CRITERIA[criterion.id];
    if (!official) {
      fail(`Unknown or inactive criterion id ${criterion.id}`);
      continue;
    }
    if (criterion.title !== official.title) {
      fail(`${criterion.id} title must be "${official.title}"`);
    }
    if (criterion.level !== official.level) {
      fail(`${criterion.id} level must be ${official.level}`);
    }

    const expectedUrl = `https://www.w3.org/WAI/WCAG22/Understanding/${official.slug}.html`;
    if (criterion.understandingUrl !== expectedUrl) {
      fail(`${criterion.id} understandingUrl must be ${expectedUrl}`);
    }

    const shouldBeNew = NEW_WCAG_22_IDS.includes(criterion.id);
    if (criterion.newInWcag22 !== shouldBeNew) {
      fail(`${criterion.id} newInWcag22 must be ${shouldBeNew}`);
    }
    if (criterion.newInWcag22) newIds.push(criterion.id);

    const shouldComply = criterion.level !== "AAA";
    for (const key of ["eaa", "ukPsbar", "adaTitleII"]) {
      if (criterion.compliance?.[key] !== shouldComply) {
        fail(`${criterion.id} compliance.${key} must be ${shouldComply}`);
      }
    }

    if (criterion.howToTest?.automated && criterion.howToTest.axeRules.length === 0) {
      fail(`${criterion.id} is marked automated but lists no axeRules`);
    }

    if (criterion.guidePath) {
      referencedGuides.add(normalize(criterion.guidePath));
      const guideFile = join(ROOT, criterion.guidePath);
      if (!existsSync(guideFile) || !statSync(guideFile).isFile()) {
        fail(`${criterion.id} guidePath does not exist: ${criterion.guidePath}`);
      }
    }

    for (const key of ["recipePath", "testPath"]) {
      if (!criterion[key]) continue;
      const referenced = join(ROOT, criterion[key]);
      if (!existsSync(referenced) || !statSync(referenced).isFile()) {
        fail(`${criterion.id} ${key} does not exist: ${criterion[key]}`);
      }
    }
  }

  if (counts.A !== 31) fail(`Expected 31 Level A criteria, found ${counts.A}`);
  if (counts.AA !== 24) fail(`Expected 24 Level AA criteria, found ${counts.AA}`);
  if (counts.AAA !== 3) fail(`Expected 3 Level AAA criteria, found ${counts.AAA}`);
  if (dataset.criteria.length !== 58) {
    fail(`Expected 58 criteria, found ${dataset.criteria.length}`);
  }

  const missingNew = NEW_WCAG_22_IDS.filter((id) => !newIds.includes(id));
  if (newIds.length !== 9 || missingNew.length > 0) {
    fail(
      `Expected exactly 9 newInWcag22 criteria (${NEW_WCAG_22_IDS.join(", ")}); found ${newIds.join(", ") || "none"}`,
    );
  }

  const missingOfficial = Object.keys(OFFICIAL_CRITERIA).filter((id) => !uniqueIds.has(id));
  if (missingOfficial.length > 0) {
    fail(`Dataset is missing criteria: ${missingOfficial.join(", ")}`);
  }

  if (!existsSync(GUIDES_DIR)) {
    fail("guides/ directory is missing");
    return;
  }

  const guideFiles = readdirSync(GUIDES_DIR)
    .filter((name) => name.endsWith(".md"))
    .map((name) => `guides/${name}`);

  if (guideFiles.length !== 14) {
    fail(`Expected 14 engineering guides, found ${guideFiles.length}`);
  }

  for (const guide of guideFiles) {
    if (!referencedGuides.has(guide)) {
      fail(`${guide} is not referenced by any criterion guidePath`);
    }
  }
}

function isWellFormedHttpsUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && Boolean(parsed.hostname) && !value.includes(" ");
  } catch {
    return false;
  }
}

function isOfficialSourceUrl(value) {
  if (!isWellFormedHttpsUrl(value)) return false;
  return OFFICIAL_SOURCE_HOSTS.has(new URL(value).hostname);
}

function collectMappingUrls(mapping) {
  const urls = [];
  if (!mapping || typeof mapping !== "object") return urls;

  for (const regime of Object.values(mapping.regimes ?? {})) {
    for (const url of regime.sourceUrls ?? []) urls.push(url);
    for (const fact of regime.verifiedFacts ?? []) {
      if (fact?.sourceUrl) urls.push(fact.sourceUrl);
    }
  }

  for (const criterion of mapping.criteria ?? []) {
    for (const key of ["eaa", "ukPsbar", "adaTitleII", "adaTitleIII"]) {
      if (criterion?.[key]?.sourceUrl) urls.push(criterion[key].sourceUrl);
    }
    if (criterion?.en301549?.v321?.sourceUrl) urls.push(criterion.en301549.v321.sourceUrl);
    if (criterion?.en301549?.v411?.sourceUrl) urls.push(criterion.en301549.v411.sourceUrl);
  }

  return urls;
}

function validateComplianceMapping(mapping, dataset) {
  if (!mapping || !Array.isArray(mapping.criteria)) return;
  if (!dataset || !Array.isArray(dataset.criteria)) {
    fail("compliance mapping cannot be checked without the WCAG 2.2 dataset");
    return;
  }

  if (!/not legal advice/i.test(mapping.disclaimer ?? "")) {
    fail("compliance mapping disclaimer must state that the mapping is not legal advice");
  }

  const datasetById = new Map(dataset.criteria.map((criterion) => [criterion.id, criterion]));
  const mappingIds = mapping.criteria.map((criterion) => criterion.id);
  const uniqueMappingIds = new Set(mappingIds);

  if (uniqueMappingIds.size !== mappingIds.length) {
    fail("compliance mapping criterion ids must be unique");
  }

  for (const id of mappingIds) {
    if (!datasetById.has(id)) {
      fail(`compliance mapping id ${id} does not exist in data/wcag-2.2.json`);
    }
  }

  for (const criterion of dataset.criteria) {
    if (!uniqueMappingIds.has(criterion.id)) {
      fail(`data/wcag-2.2.json criterion ${criterion.id} is missing from the compliance mapping`);
    }
  }

  for (const url of collectMappingUrls(mapping)) {
    if (!isWellFormedHttpsUrl(url)) {
      fail(`compliance mapping source URL must be https and well-formed: ${url}`);
      continue;
    }
    if (!isOfficialSourceUrl(url)) {
      fail(`compliance mapping source URL must use an official host: ${url}`);
    }
  }

  for (const criterion of mapping.criteria) {
    const official = datasetById.get(criterion.id);
    if (!official) continue;

    if (criterion.title !== official.title) {
      fail(`${criterion.id} mapping title must match the WCAG 2.2 dataset`);
    }
    if (criterion.level !== official.level) {
      fail(`${criterion.id} mapping level must match the WCAG 2.2 dataset`);
    }
    if (criterion.newInWcag22 !== official.newInWcag22) {
      fail(`${criterion.id} mapping newInWcag22 must match the WCAG 2.2 dataset`);
    }
    if (criterion.inWcag21 !== !official.newInWcag22) {
      fail(`${criterion.id} inWcag21 must be ${!official.newInWcag22}`);
    }

    const isAaa = official.level === "AAA";
    const isWcag22AaAddition = WCAG_22_AA_ADDITIONS.includes(official.id);

    if (criterion.adaTitleIII?.status !== "no-codified-standard") {
      fail(`${criterion.id} adaTitleIII.status must be no-codified-standard`);
    }

    if (isAaa) {
      for (const key of ["eaa", "ukPsbar", "adaTitleII"]) {
        if (criterion[key]?.status !== "not-required") {
          fail(`${criterion.id} ${key}.status must be not-required for Level AAA`);
        }
      }
      if (criterion.en301549?.v321?.status !== "not-required") {
        fail(`${criterion.id} en301549.v321.status must be not-required for Level AAA`);
      }
      continue;
    }

    if (criterion.ukPsbar?.status !== "required") {
      fail(`${criterion.id} ukPsbar.status must be required for Level A or AA`);
    }

    if (isWcag22AaAddition) {
      if (criterion.en301549?.v321?.status !== "not-in-technical-standard") {
        fail(`${criterion.id} en301549.v321.status must be not-in-technical-standard`);
      }
      if (criterion.adaTitleII?.status !== "not-in-technical-standard") {
        fail(`${criterion.id} adaTitleII.status must be not-in-technical-standard`);
      }
      if (criterion.eaa?.status !== "best-practice") {
        fail(`${criterion.id} eaa.status must be best-practice`);
      }
      if (criterion.en301549?.v411?.status !== "published-not-cited") {
        fail(`${criterion.id} en301549.v411.status must be published-not-cited`);
      }
    } else {
      if (criterion.en301549?.v321?.status !== "required") {
        fail(`${criterion.id} en301549.v321.status must be required`);
      }
      if (criterion.adaTitleII?.status !== "required") {
        fail(`${criterion.id} adaTitleII.status must be required`);
      }
      if (criterion.eaa?.status !== "required") {
        fail(`${criterion.id} eaa.status must be required`);
      }
      const expectedClause = `9.${criterion.id}`;
      if (criterion.en301549?.v321?.clause !== expectedClause) {
        fail(`${criterion.id} en301549.v321.clause must be ${expectedClause}`);
      }
    }
  }
}

function resetErrors() {
  errors.length = 0;
}

function getErrors() {
  return [...errors];
}

function main() {
  if (!existsSync(DATA_PATH)) fail("Missing data/wcag-2.2.json");
  if (!existsSync(SCHEMA_PATH)) fail("Missing schemas/wcag-2.2.schema.json");
  if (!existsSync(MAPPING_PATH)) fail("Missing data/compliance-mapping.json");
  if (!existsSync(MAPPING_SCHEMA_PATH)) fail("Missing schemas/compliance-mapping.schema.json");
  if (!existsSync(join(ROOT, "docs", "compliance-mapping.md"))) {
    fail("Missing docs/compliance-mapping.md");
  }

  const schema = existsSync(SCHEMA_PATH) ? readJson(SCHEMA_PATH) : null;
  const dataset = existsSync(DATA_PATH) ? readJson(DATA_PATH) : null;
  const mappingSchema = existsSync(MAPPING_SCHEMA_PATH) ? readJson(MAPPING_SCHEMA_PATH) : null;
  const mapping = existsSync(MAPPING_PATH) ? readJson(MAPPING_PATH) : null;

  if (schema && dataset) {
    validateSchema(schema, schema, dataset, "$");
    validateDatasetRules(dataset);
  }

  if (mappingSchema && mapping) {
    validateSchema(mappingSchema, mappingSchema, mapping, "$mapping");
    validateComplianceMapping(mapping, dataset);
  }

  validateMarkdownLinks();

  if (errors.length > 0) {
    console.error(`WCAG 2.2 checklist validation failed with ${errors.length} error(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }

  console.log("WCAG 2.2 checklist validation passed.");
  console.log("- data/wcag-2.2.json conforms to schemas/wcag-2.2.schema.json");
  console.log("- data/compliance-mapping.json conforms to schemas/compliance-mapping.schema.json");
  console.log("- 31 Level A, 24 Level AA, and 3 Level AAA criteria are present");
  console.log("- 9 WCAG 2.2 success criteria are marked newInWcag22");
  console.log("- 4.1.1 Parsing is documented as obsolete and omitted from active criteria");
  console.log("- compliance mapping ids match the WCAG 2.2 dataset");
  console.log("- compliance mapping source URLs are https, well-formed, and official");
  console.log("- guidePath values and guides/*.md files are consistent");
  console.log("- internal Markdown links in README.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, guides/*.md, manual/*.md, and docs/*.md resolve");
  console.log("- Markdown images in those files have alternative text and resolve when they point at a local file");
  console.log("- recipePath and testPath values resolve when present");
}

const isDirectRun =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main();
}

export {
  collectMappingUrls,
  getErrors,
  isOfficialSourceUrl,
  isWellFormedHttpsUrl,
  resetErrors,
  validateComplianceMapping,
  validateSchema,
};
