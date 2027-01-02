# WCAG 2.2 engineering checklist

A developer-ready WCAG 2.2 checklist: machine-readable criteria, Playwright recipes for checks axe-core does not fully cover, and a mapping to the EAA, EN 301 549, UK PSBAR, and the ADA.

[![MIT License](https://img.shields.io/github/license/practa11y/wcag-2.2-checklist)](./LICENSE)
[![CI status](https://github.com/practa11y/wcag-2.2-checklist/actions/workflows/ci.yml/badge.svg)](https://github.com/practa11y/wcag-2.2-checklist/actions/workflows/ci.yml)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-1b5e3b.svg)](./CONTRIBUTING.md)
[![WCAG 2.2](https://img.shields.io/badge/WCAG-2.2-0b4f8a.svg)](https://www.w3.org/TR/WCAG22/)

Maintained by **PRACTA11Y LTD**. Use this repository to review web applications against WCAG 2.2, feed criterion metadata into engineering tools, and test the nine success criteria added in WCAG 2.2.

![Diagram of the WCAG 2.2 engineering checklist grouped by Perceivable, Operable, Understandable, and Robust, beside the 2.5.8 target size Playwright recipe: accessible 24 CSS pixel buttons pass, packed 16 CSS pixel buttons fail, and an inline help link is marked for manual review.](./docs/wcag-2.2-checklist-overview.svg)

The diagram matches files in this repository. The left panel is the review checklist later in this README. The right panel is the outcome of [`recipes/target-size.ts`](./recipes/target-size.ts) on [`fixtures/target-size/accessible.html`](./fixtures/target-size/accessible.html) and [`fixtures/target-size/inaccessible.html`](./fixtures/target-size/inaccessible.html), as asserted in [`tests/target-size.spec.ts`](./tests/target-size.spec.ts).

## Contents

- [Quick start](#quick-start)
- [What's inside](#whats-inside)
- [Who this is for](#who-this-is-for)
- [How this maps to laws](#how-this-maps-to-laws)
- [WCAG 2.2 scope](#wcag-22-scope)
- [New WCAG 2.2 criteria and guides](#new-wcag-22-criteria-and-guides)
- [Form, name, and status guides](#form-name-and-status-guides)
- [Dataset fields](#dataset-fields)
- [Validate the dataset](#validate-the-dataset)
- [Automated and manual testing recipes](#automated-and-manual-testing-recipes)
- [Engineering checklist](#engineering-checklist)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Related project](#related-project)
- [About PRACTA11Y LTD](#about-practa11y-ltd)
- [License](#license)

## Quick start

### Use the checklist

1. Read the [engineering checklist](#engineering-checklist) for a practical WCAG 2.2 review pass.
2. Open a [guide for a new WCAG 2.2 criterion](#new-wcag-22-criteria-and-guides) or a [form, name, or status guide](#form-name-and-status-guides) when you need implementation and test detail.
3. Look up the same criterion `id` in [`data/wcag-2.2.json`](./data/wcag-2.2.json) for summaries, axe-core rules, and manual steps.
4. Check [`data/compliance-mapping.json`](./data/compliance-mapping.json) when you need the EAA, EN 301 549, UK PSBAR, or ADA status. The mapping is not legal advice.

### Run the Playwright recipes

Requires Node.js 20 or later.

```bash
git clone https://github.com/practa11y/wcag-2.2-checklist.git
cd wcag-2.2-checklist
npm ci
npx playwright install --with-deps chromium
npm test
npm run typecheck
npm run test:recipes
```

`npm test` validates the dataset, schemas, compliance mapping, guides, and internal Markdown links. `npm run test:recipes` runs the Playwright tests against the paired fixtures. `npm run test:all` runs the validator, typecheck, and recipe tests together.

To use a recipe in your own Playwright test, import it from [`recipes/index.ts`](./recipes/index.ts). See the [usage snippet](#usage-snippet).

## What's inside

| Path | Purpose |
| --- | --- |
| [`data/wcag-2.2.json`](./data/wcag-2.2.json) | Machine-readable WCAG 2.2 dataset |
| [`schemas/wcag-2.2.schema.json`](./schemas/wcag-2.2.schema.json) | JSON Schema for the dataset |
| [`data/compliance-mapping.json`](./data/compliance-mapping.json) | WCAG 2.2 mapping to EN 301 549, the EAA, UK PSBAR, ADA Title II, and ADA Title III |
| [`schemas/compliance-mapping.schema.json`](./schemas/compliance-mapping.schema.json) | JSON Schema for the compliance mapping |
| [`docs/compliance-mapping.md`](./docs/compliance-mapping.md) | How the mapping works, including WCAG 2.1 and 2.2 gaps. Not legal advice |
| [`docs/wcag-2.2-checklist-overview.svg`](./docs/wcag-2.2-checklist-overview.svg) | Accessible overview diagram used in this README |
| [`guides/`](./guides/) | Engineering guides for the nine new WCAG 2.2 criteria, plus form, name, and status criteria that teams review on every product |
| [`scripts/validate.mjs`](./scripts/validate.mjs) | Node.js validator for the dataset, compliance mapping, schema, guides, and links |
| [`recipes/`](./recipes/) | Importable Playwright helpers for axe scans and WCAG 2.2 checks that axe-core does not fully cover |
| [`fixtures/`](./fixtures/) | Paired accessible and inaccessible HTML pages for each recipe |
| [`tests/`](./tests/) | Playwright tests that prove each recipe on those fixtures |
| [`manual/`](./manual/) | Screen reader verification checklists for NVDA, JAWS, VoiceOver, and TalkBack |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | How to propose dataset, guide, or recipe changes |
| [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) | Contributor Covenant for participation in this project |

## Who this is for

| Role | How to use this repository |
| --- | --- |
| Developers | Implement criteria from the dataset and guides, then add the Playwright recipes to existing tests. |
| Designers | Use the new-criterion guides and the engineering checklist for target size, focus, dragging, help placement, redundant entry, and authentication. |
| QA engineers | Run the recipes, then complete the [screen reader checklists](./manual/README.md) and the remaining manual steps in the dataset. |
| Compliance and accessibility leads | Filter WCAG 2.2 criteria by regime with the [compliance mapping](./docs/compliance-mapping.md). Confirm scope and legal duties with a qualified adviser. |

## How this maps to laws

The [compliance mapping](./docs/compliance-mapping.md) records whether each WCAG 2.2 criterion is in the technical standard currently used for that regime. Status does not decide whether a particular organisation or product is in scope. Official sources were checked on 28 December 2026.

| Regime | Current technical baseline used in this mapping | WCAG 2.2 A/AA additions | Level AAA |
| --- | --- | --- | --- |
| EAA, via EN 301 549 v3.2.1 clause 9 | WCAG 2.1 Level AA, used as the engineering map for Annex I POUR | Best practice; present in published EN 301 549 v4.1.1 | Not required |
| UK PSBAR | WCAG 2.2 Level AA, per GOV.UK guidance and GDS monitoring | Required | Not required |
| ADA Title II | WCAG 2.1 Level AA | Not in the Title II technical standard | Not required |
| ADA Title III | No codified web technical standard | No codified requirement; WCAG is commonly used as guidance | No codified requirement |

A practical engineering target that covers every AA baseline in this table is **WCAG 2.2 Level AA**, plus 4.1.1 Parsing where a WCAG 2.1 report is still required.

**This mapping is not legal advice.** Read [`docs/compliance-mapping.md`](./docs/compliance-mapping.md) for sources, WCAG 2.1 gaps, and the EN 301 549 v4.1.1 citation status.

## WCAG 2.2 scope

WCAG 2.2 Level A and AA conformance covers **55 active success criteria: 31 Level A and 24 Level AA**.

WCAG 2.1 had 30 Level A and 20 Level AA criteria. WCAG 2.2 then:

- removed **4.1.1 Parsing**, which is obsolete because modern browsers and assistive technology handle the markup issues that criterion originally targeted
- added six Level A or AA criteria: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, and 3.3.8
- added three Level AAA criteria: 2.4.12, 2.4.13, and 3.3.9

This dataset includes every active Level A and Level AA criterion, plus those three new Level AAA criteria, for **58 criteria** in total. 4.1.1 is documented here and in the dataset `notes` field. It is not listed as an active criterion.

The dataset is designed for engineering use alongside:

- [W3C WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [Microsoft Accessibility Insights](https://accessibilityinsights.io/)
- [GOV.UK Design System](https://design-system.service.gov.uk/)
- [Deque axe-core](https://github.com/dequelabs/axe-core)

Automated checks use real axe-core rule IDs where a rule exists. Many WCAG 2.2 criteria still need keyboard, screen reader, zoom, and visual checks.

## New WCAG 2.2 criteria and guides

| Criterion | Level | Guide |
| --- | --- | --- |
| 2.4.11 Focus Not Obscured (Minimum) | AA | [Focus not obscured](./guides/2.4.11-focus-not-obscured-minimum.md) |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA | [Focus not obscured](./guides/2.4.11-focus-not-obscured-minimum.md) |
| 2.4.13 Focus Appearance | AAA | [Focus appearance](./guides/2.4.13-focus-appearance.md) |
| 2.5.7 Dragging Movements | AA | [Dragging movements](./guides/2.5.7-dragging-movements.md) |
| 2.5.8 Target Size (Minimum) | AA | [Target size](./guides/2.5.8-target-size-minimum.md) |
| 3.2.6 Consistent Help | A | [Consistent help](./guides/3.2.6-consistent-help.md) |
| 3.3.7 Redundant Entry | A | [Redundant entry](./guides/3.3.7-redundant-entry.md) |
| 3.3.8 Accessible Authentication (Minimum) | AA | [Accessible authentication](./guides/3.3.8-accessible-authentication.md) |
| 3.3.9 Accessible Authentication (Enhanced) | AAA | [Accessible authentication](./guides/3.3.8-accessible-authentication.md) |

The focus appearance guide also covers 2.4.7 Focus Visible, because a missing indicator fails Level AA before size and contrast can be assessed.

## Form, name, and status guides

These Level A and AA criteria already existed before WCAG 2.2. They apply to forms, control names, and announcements on most products, and they did not previously have engineering guides in this repository.

| Criterion | Level | Guide |
| --- | --- | --- |
| 1.3.5 Identify Input Purpose | AA | [Identify input purpose](./guides/1.3.5-identify-input-purpose.md) |
| 2.5.3 Label in Name | A | [Label in Name](./guides/2.5.3-label-in-name.md) |
| 3.3.1 Error Identification | A | [Error identification](./guides/3.3.1-error-identification.md) |
| 3.3.2 Labels or Instructions | A | [Labels or instructions](./guides/3.3.2-labels-or-instructions.md) |
| 3.3.3 Error Suggestion | AA | [Error suggestion](./guides/3.3.3-error-suggestion.md) |
| 3.3.4 Error Prevention (Legal, Financial, Data) | AA | [Error prevention](./guides/3.3.4-error-prevention-legal-financial-data.md) |
| 4.1.3 Status Messages | AA | [Status messages](./guides/4.1.3-status-messages.md) |

The examples follow W3C Understanding documents, GOV.UK validation and error-summary patterns, React Aria form labelling, and axe-core rules such as `autocomplete-valid` and `label-content-name-mismatch`. Automated recipes stay honest about what they cannot prove.

## Dataset fields

Each object in `criteria` includes:

- `id`, `title`, `principle`, `guideline`, and `level`
- `newInWcag22` for the nine criteria added in WCAG 2.2
- `understandingUrl` pointing at the W3C Understanding document
- `summary` written for engineers
- `howToTest.automated`, `howToTest.axeRules`, and `howToTest.manualSteps`
- `compliance.eaa`, `compliance.ukPsbar`, and `compliance.adaTitleII` (`true` for Level A and AA, `false` for AAA). These booleans are a coarse Level A/AA indicator. Use [`data/compliance-mapping.json`](./data/compliance-mapping.json) for the regime-specific mapping.
- optional `guidePath` for criteria with a deep-dive guide
- optional `recipePath` and `testPath` for criteria with a Playwright recipe and fixture test

## Validate the dataset

Requires Node.js 20 or later.

```bash
npm test
```

`npm test` checks that:

- `data/wcag-2.2.json` conforms to `schemas/wcag-2.2.schema.json`
- `data/compliance-mapping.json` conforms to `schemas/compliance-mapping.schema.json`
- every compliance mapping id exists in the WCAG 2.2 dataset
- every compliance mapping source URL is `https` and well-formed
- criterion IDs are unique and Understanding URLs match the official W3C slugs
- the dataset contains 31 Level A, 24 Level AA, and 3 Level AAA criteria
- exactly nine criteria are marked `newInWcag22: true`
- every `guidePath` exists, and every file in `guides/` is referenced
- every `recipePath` and `testPath` exists when present
- internal Markdown links in `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `guides/*.md`, `manual/*.md`, and `docs/*.md` resolve
- Markdown images in those files have non-empty alternative text and resolve when they point at a local file
- mapping validation tests in `tests/validate-mapping.test.mjs` pass

## Automated and manual testing recipes

axe-core does not fully cover most success criteria added in WCAG 2.2. In axe-core 4.14.1, the only WCAG 2.2 rule is `target-size`, tagged `wcag22aa` and `wcag258`. That rule is disabled by default. There is no axe-core rule for focus not obscured, focus appearance, dragging movements, redundant entry, or accessible authentication.

The recipes in [`recipes/`](./recipes/) fill those gaps with Playwright helpers. They are engineering checks, not a conformance claim. Pair them with the guides and the [screen reader checklists](./manual/README.md).

| Recipe | Criterion | What it checks |
| --- | --- | --- |
| [`recipes/axe-scan.ts`](./recipes/axe-scan.ts) | WCAG 2.0 / 2.1 / 2.2 A and AA | Runs `@axe-core/playwright` with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `wcag22aa`, and prints readable violations |
| [`recipes/target-size.ts`](./recipes/target-size.ts) | 2.5.8 | Measures pointer targets against 24×24 CSS px and the 24 CSS px spacing exception. Inline and essential exceptions are manual review |
| [`recipes/focus-not-obscured.ts`](./recipes/focus-not-obscured.ts) | 2.4.11 | Tabs through the page and flags a focused component that is entirely hidden, using `elementsFromPoint` sampling |
| [`recipes/focus-appearance.ts`](./recipes/focus-appearance.ts) | 2.4.7 support, 2.4.13 heuristic | Compares focused and unfocused computed styles to flag missing focus indicators. Does not measure 2.4.13 area or contrast |
| [`recipes/accessible-auth.ts`](./recipes/accessible-auth.ts) | 3.3.8 | Dispatches paste on password and one-time-code fields and checks `current-password`, `new-password`, and `one-time-code` |
| [`recipes/redundant-entry.ts`](./recipes/redundant-entry.ts) | 3.3.7 support | Flags personal-data fields that lack autocomplete tokens. Process reuse still needs a manual walkthrough |
| [`recipes/dragging.ts`](./recipes/dragging.ts) | 2.5.7 support | Finds `draggable="true"` elements and nearby Move / increment controls. Confirming the alternative works is a manual check |
| [`recipes/identify-input-purpose.ts`](./recipes/identify-input-purpose.ts) | 1.3.5 | Flags personal-looking fields that lack a valid WCAG input-purpose `autocomplete` token |
| [`recipes/label-in-name.ts`](./recipes/label-in-name.ts) | 2.5.3 | Checks that visible text on buttons, links, and labelled fields is contained in the accessible name |
| [`recipes/labels-or-instructions.ts`](./recipes/labels-or-instructions.ts) | 3.3.2 | Flags fields that have no visible label, including placeholder-only and `aria-label`-only fields |
| [`recipes/error-identification.ts`](./recipes/error-identification.ts) | 3.3.1 | After errors are shown, checks that invalid fields have associated error text |
| [`recipes/error-suggestion.ts`](./recipes/error-suggestion.ts) | 3.3.3 | Flags generic error strings and looks for correction language |
| [`recipes/error-prevention.ts`](./recipes/error-prevention.ts) | 3.3.4 support | Looks for payment, legal, delete, or test-submit actions and for review, confirm, or undo mechanisms |
| [`recipes/status-messages.ts`](./recipes/status-messages.ts) | 4.1.3 | Checks that visible status text is exposed through a live-region role or `aria-live` |

3.2.6 Consistent Help currently has an engineering guide and no Playwright recipe.

### Run the recipes

```bash
npm ci
npx playwright install --with-deps chromium
npm test
npm run typecheck
npm run test:recipes
```

`npm run test:all` runs the validator, typecheck, and Playwright tests together.

### Usage snippet

```ts
import { test, expect } from "@playwright/test";
import {
  scanWcagAa,
  checkTargetSize,
  checkFocusNotObscured,
  checkAccessibleAuthentication,
} from "./recipes/index";

test("checkout meets automated WCAG 2.2 recipe checks", async ({ page }) => {
  await page.goto("/checkout");

  const axe = await scanWcagAa(page);
  expect(axe.passed, axe.summary).toBeTruthy();

  const targetSize = await checkTargetSize(page);
  expect(targetSize.passed, JSON.stringify(targetSize.findings, null, 2)).toBeTruthy();

  const focus = await checkFocusNotObscured(page);
  expect(focus.passed).toBeTruthy();

  const auth = await checkAccessibleAuthentication(page);
  expect(auth.passed).toBeTruthy();
});
```

Each recipe returns findings with `pass`, `fail`, or `manual-review`. A result is `passed` only when no finding is `fail`. Manual-review items still need a person.

### Limitations

- Automated checks cannot prove WCAG conformance. GOV.UK and Playwright both treat axe as a partial check that must be paired with manual testing.
- `scanWcagAa` includes `wcag22aa` so `target-size` runs. A default axe scan without that tag does not run `target-size` in axe-core 4.14.1.
- Target size uses bounding boxes. Inline, equivalent, user-agent, and essential exceptions need review.
- Focus not obscured samples points on the focused component. Partial coverage can pass 2.4.11 and still fail 2.4.12. Overlays with `pointer-events: none` are not detected.
- Focus appearance is a 2.4.7 heuristic. 2.4.13 still needs indicator area and 3:1 contrast measurement.
- Accessible authentication checks paste cancellation and autocomplete tokens. CAPTCHA alternatives and password-manager filling still need a manual sign-in.
- Redundant entry and dragging helpers catch missing autocomplete tokens or missing Move buttons. They do not complete the WCAG evaluation.
- Identify input purpose cannot decide whether a field is about the user or about someone else.
- Label in Name uses a simplified accessible-name comparison. Confirm speech-input activation by hand.
- Labels or instructions checks for a visible label. Format hints and required-field wording still need review.
- Error identification and error suggestion inspect messages already on the page. Submit invalid values first.
- Error prevention looks for review or confirmation structure. Whether a transaction is reversible is a process check.
- Status messages check live-region markup. Screen reader announcement without a focus move still needs a manual pass.
- Repeat keyboard checks at 200% zoom and at a 320 CSS pixel viewport.

GitHub Actions installs dependencies, runs the validator and typecheck, installs Playwright Chromium, and runs the recipe tests on pushes to `main` and on pull requests.

## Engineering checklist

Use this as a review pass after the dataset and guides. It is a practical subset, not a substitute for testing every applicable success criterion.

### Perceivable

- [ ] **1.1.1 Non-text Content:** Informative images, icon buttons, and SVGs have an accessible name. Decorative visuals use `alt=""` or `aria-hidden="true"`.
- [ ] **1.2.1–1.2.5 Time-based media:** Prerecorded video has captions. Audio-only media has a transcript. Visual-only information has audio description or a media alternative.
- [ ] **1.3.1 Info and Relationships:** Headings, landmarks, lists, tables, and form labels are semantic, not visual-only.
- [ ] **1.3.5 Identify Input Purpose:** Common personal fields use valid `autocomplete` tokens.
- [ ] **1.4.1 Use of Color:** Information, errors, and selected states are not conveyed by colour alone.
- [ ] **1.4.3 Contrast (Minimum):** Text contrast is at least 4.5:1, or 3:1 for large text.
- [ ] **1.4.4 Resize Text / 1.4.10 Reflow:** Content remains usable at 200% text zoom and at a 320 CSS pixel viewport.
- [ ] **1.4.11 Non-text Contrast:** Control boundaries, states, and meaningful graphics meet 3:1 contrast.
- [ ] **1.4.12 Text Spacing:** Custom text spacing does not clip or hide content.

### Operable

- [ ] **2.1.1 Keyboard / 2.1.2 No Keyboard Trap:** Every task works with the keyboard, and focus can leave every component.
- [ ] **2.4.1 Bypass Blocks / 2.4.2 Page Titled:** Provide a skip link and a unique, descriptive page title.
- [ ] **2.4.3 Focus Order / 2.4.7 Focus Visible:** Focus order is logical, and every keyboard control shows a visible focus indicator.
- [ ] **2.4.11 Focus Not Obscured (Minimum):** Sticky headers, footers, and banners do not entirely hide the focused control.
- [ ] **2.5.3 Label in Name:** The accessible name contains the visible label text.
- [ ] **2.5.7 Dragging Movements:** Drag-and-drop and sliders have a single-pointer alternative that does not require dragging.
- [ ] **2.5.8 Target Size (Minimum):** Pointer targets are at least 24×24 CSS pixels, or meet a documented exception.

### Understandable

- [ ] **3.1.1 Language of Page:** `<html lang>` is set to a valid BCP 47 tag.
- [ ] **3.2.6 Consistent Help:** Repeated help links, contact details, and chat launchers stay in the same relative place.
- [ ] **3.3.1 Error Identification / 3.3.3 Error Suggestion:** Errors are in text, associated with the field, and explain how to fix the problem.
- [ ] **3.3.2 Labels or Instructions:** Every input has a visible label, plus format or required-field instructions where needed.
- [ ] **3.3.7 Redundant Entry:** Multi-step flows reuse information already provided.
- [ ] **3.3.8 Accessible Authentication (Minimum):** Sign-in supports password managers and paste, and does not rely on a cognitive puzzle as the only path.

### Robust

- [ ] **4.1.2 Name, Role, Value:** Prefer native HTML. Custom widgets expose accurate name, role, state, and value.
- [ ] **4.1.3 Status Messages:** Toasts, result counts, and loading states are announced with `role="status"` or an appropriate live region.

## Roadmap

These items describe gaps that already exist in the repository. They are invitations to contribute, not shipped features.

- Add a Playwright recipe, paired fixtures, and tests for [3.2.6 Consistent Help](./guides/3.2.6-consistent-help.md).
- Extend [`recipes/focus-appearance.ts`](./recipes/focus-appearance.ts) toward 2.4.13 area and 3:1 contrast measurement, while keeping the current 2.4.7 heuristic honest.
- Add Playwright projects for Firefox and WebKit. CI currently runs Chromium only.
- Publish the recipes as an installable package. [`package.json`](./package.json) is currently `"private": true`.
- Recheck EN 301 549 v4.1.1 Official Journal citation status and other mapping sources after the `verifiedOn` date of 28 December 2026.
- Keep screen reader command lists aligned with vendor documentation when NVDA, JAWS, VoiceOver, or TalkBack publish updates.

## Contributing

Contributions are welcome. Read the [contributing guide](./CONTRIBUTING.md) and the [Contributor Covenant](./CODE_OF_CONDUCT.md). Use the issue templates for a bug, a new check or recipe, or a correction. Run `npm run test:all` before opening a pull request.

Questions: [info@practa11y.co.uk](mailto:info@practa11y.co.uk)

## Related project

See [practa11y/accessible-components](https://github.com/practa11y/accessible-components) for WCAG 2.2 tested UI patterns that implement several of these requirements.

## About PRACTA11Y LTD

This checklist is maintained by **PRACTA11Y LTD** (UK Company No. 17632303).

- Website: [Practa11y](https://practa11y.com)
- Contact: [info@practa11y.co.uk](mailto:info@practa11y.co.uk)
- LinkedIn: [Practa11y on LinkedIn](https://www.linkedin.com/company/practa11y/)
- Bluesky: [Practa11y on Bluesky](https://bsky.app/profile/practa11y.bsky.social)
- YouTube: [Practa11y on YouTube](https://www.youtube.com/@practa11y)

Credit: this open-source checklist is published by [Practa11y](https://practa11y.com), a UK accessibility product company. Follow [Practa11y on LinkedIn](https://www.linkedin.com/company/practa11y/).

## License

[MIT](./LICENSE) © 2026 Practa11y / PRACTA11Y LTD
