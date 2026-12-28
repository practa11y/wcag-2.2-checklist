import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  getErrors,
  isOfficialSourceUrl,
  isWellFormedHttpsUrl,
  resetErrors,
  validateComplianceMapping,
  validateSchema,
} from "../scripts/validate.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function readJson(relativePath) {
  return JSON.parse(readFileSync(join(ROOT, relativePath), "utf8"));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

const dataset = readJson("data/wcag-2.2.json");
const mapping = readJson("data/compliance-mapping.json");
const mappingSchema = readJson("schemas/compliance-mapping.schema.json");

describe("compliance mapping validation", () => {
  it("accepts the published mapping against the schema and dataset", () => {
    resetErrors();
    validateSchema(mappingSchema, mappingSchema, mapping, "$mapping");
    validateComplianceMapping(mapping, dataset);
    assert.deepEqual(getErrors(), []);
  });

  it("rejects a mapping id that is not in the WCAG 2.2 dataset", () => {
    const invalid = clone(mapping);
    const unknown = readJson("fixtures/compliance-mapping/unknown-criterion.json");
    invalid.criteria[0] = { ...invalid.criteria[0], ...unknown };
    resetErrors();
    validateComplianceMapping(invalid, dataset);
    assert.equal(
      getErrors().some((error) => error.includes("9.9.9") && error.includes("does not exist")),
      true,
    );
  });

  it("rejects a dataset criterion that is missing from the mapping", () => {
    const invalid = clone(mapping);
    invalid.criteria = invalid.criteria.filter((criterion) => criterion.id !== "1.1.1");
    resetErrors();
    validateComplianceMapping(invalid, dataset);
    assert.equal(
      getErrors().some((error) => error.includes("1.1.1") && error.includes("missing")),
      true,
    );
  });

  it("rejects an http source URL", () => {
    const fixture = readJson("fixtures/compliance-mapping/http-source-url.json");
    assert.equal(isWellFormedHttpsUrl(fixture.sourceUrl), false);
    const invalid = clone(mapping);
    invalid.criteria[0].eaa.sourceUrl = fixture.sourceUrl;
    resetErrors();
    validateComplianceMapping(invalid, dataset);
    assert.equal(
      getErrors().some((error) => error.includes("https") && error.includes(fixture.sourceUrl)),
      true,
    );
  });

  it("rejects a malformed source URL", () => {
    const fixture = readJson("fixtures/compliance-mapping/malformed-source-url.json");
    assert.equal(isWellFormedHttpsUrl(fixture.sourceUrl), false);
    const invalid = clone(mapping);
    invalid.regimes.eaa.sourceUrls[0] = fixture.sourceUrl;
    resetErrors();
    validateComplianceMapping(invalid, dataset);
    assert.equal(
      getErrors().some((error) => error.includes("well-formed")),
      true,
    );
  });

  it("accepts official https source URLs and rejects unofficial hosts", () => {
    assert.equal(isOfficialSourceUrl("https://www.w3.org/TR/WCAG22/"), true);
    assert.equal(isOfficialSourceUrl("https://eur-lex.europa.eu/eli/dir/2019/882/oj"), true);
    assert.equal(isOfficialSourceUrl("https://example.com/wcag"), false);
  });

  it("rejects marking a WCAG 2.2 addition as required under ADA Title II", () => {
    const invalid = clone(mapping);
    const criterion = invalid.criteria.find((entry) => entry.id === "2.5.8");
    criterion.adaTitleII.status = "required";
    resetErrors();
    validateComplianceMapping(invalid, dataset);
    assert.equal(
      getErrors().some((error) => error.includes("2.5.8") && error.includes("adaTitleII")),
      true,
    );
  });
});
