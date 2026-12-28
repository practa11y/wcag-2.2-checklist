# WCAG 2.2 Engineering Checklist and Dataset

Maintained by **PRACTA11Y LTD**. This repository is a developer-ready WCAG 2.2 checklist: a machine-readable dataset, a JSON Schema, a compliance mapping to the EAA, UK PSBAR, and the ADA, deep-dive guides for the new WCAG 2.2 success criteria, Playwright testing recipes, screen reader checklists, and a validator.

Use it to review web applications against WCAG 2.2, feed criterion metadata into engineering tools, and test the nine success criteria added in WCAG 2.2.

## What is in this repository

| Path | Purpose |
| --- | --- |
| [`data/wcag-2.2.json`](./data/wcag-2.2.json) | Machine-readable WCAG 2.2 dataset |
| [`schemas/wcag-2.2.schema.json`](./schemas/wcag-2.2.schema.json) | JSON Schema for the dataset |
| [`data/compliance-mapping.json`](./data/compliance-mapping.json) | WCAG 2.2 mapping to EN 301 549, the EAA, UK PSBAR, ADA Title II, and ADA Title III |
| [`schemas/compliance-mapping.schema.json`](./schemas/compliance-mapping.schema.json) | JSON Schema for the compliance mapping |
| [`docs/compliance-mapping.md`](./docs/compliance-mapping.md) | How the mapping works, including WCAG 2.1 and 2.2 gaps. Not legal advice |
| [`guides/`](./guides/) | Engineering guides for the nine new WCAG 2.2 criteria |
| [`scripts/validate.mjs`](./scripts/validate.mjs) | Node.js validator for the dataset, compliance mapping, schema, guides, and links |
| [`recipes/`](./recipes/) | Importable Playwright helpers for axe scans and WCAG 2.2 checks that axe-core does not fully cover |
| [`fixtures/`](./fixtures/) | Paired accessible and inaccessible HTML pages for each recipe |
| [`tests/`](./tests/) | Playwright tests that prove each recipe on those fixtures |
| [`manual/`](./manual/) | Screen reader verification checklists for NVDA, JAWS, VoiceOver, and TalkBack |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | How to propose dataset, guide, or recipe changes |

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
- internal Markdown links in `README.md`, `CONTRIBUTING.md`, `guides/*.md`, `manual/*.md`, and `docs/*.md` resolve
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

## Related project

See [practa11y/accessible-components](https://github.com/practa11y/accessible-components) for WCAG 2.2 tested UI patterns that implement several of these requirements.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Run `npm run test:all` before opening a pull request.

## About PRACTA11Y LTD

This checklist is maintained by **PRACTA11Y LTD** (UK Company No. 17632303).

- Website: [https://practa11y.com](https://practa11y.com)
- Contact: [info@practa11y.co.uk](mailto:info@practa11y.co.uk)
- LinkedIn: [https://www.linkedin.com/company/practa11y/](https://www.linkedin.com/company/practa11y/)
- Bluesky: [https://bsky.app/profile/practa11y.bsky.social](https://bsky.app/profile/practa11y.bsky.social)
- YouTube: [https://www.youtube.com/@practa11y](https://www.youtube.com/@practa11y)

## License

[MIT](./LICENSE) © 2026 Practa11y / PRACTA11Y LTD
