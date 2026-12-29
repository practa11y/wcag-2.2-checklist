# Contributing

Thank you for helping improve the WCAG 2.2 engineering checklist. This project is maintained by [PRACTA11Y LTD](https://practa11y.com).

By participating, you agree to follow the [Contributor Covenant](./CODE_OF_CONDUCT.md).

## Getting started

1. Fork and clone the repository.
2. Use Node.js 20 or later.
3. Install dependencies and run the checks:

```bash
npm ci
npx playwright install --with-deps chromium
npm test
npm run typecheck
npm run test:recipes
```

`npm test` checks the dataset against [`schemas/wcag-2.2.schema.json`](./schemas/wcag-2.2.schema.json), checks [`data/compliance-mapping.json`](./data/compliance-mapping.json) against [`schemas/compliance-mapping.schema.json`](./schemas/compliance-mapping.schema.json), confirms guide, recipe, and test files exist, resolves internal Markdown links, and checks that Markdown images have alternative text.

`npm run test:all` runs the validator, typecheck, and Playwright recipe tests together.

## Ways to contribute

- Report a bug with the bug report issue template.
- Propose a new check or recipe with the matching issue template.
- Correct a criterion, mapping, guide, or command with the correction issue template.
- Improve documentation, fixtures, or tests in a pull request.

Look for issues labelled `good first issue` if you want a scoped first change. The [roadmap](./README.md#roadmap) lists gaps that already exist in the repository.

## What to change

- Update [`data/wcag-2.2.json`](./data/wcag-2.2.json) when criterion metadata, test steps, or axe-core rule mappings change.
- Update [`data/compliance-mapping.json`](./data/compliance-mapping.json) and [`docs/compliance-mapping.md`](./docs/compliance-mapping.md) when a mapped law, standard, or official guidance page changes. Keep a primary source URL on every regulation entry. If a fact cannot be verified, mark it `unverified`. The mapping is not legal advice.
- Keep official W3C titles, success criterion numbers, levels, and Understanding URLs unchanged unless W3C publishes a correction.
- Do not add 4.1.1 Parsing as an active criterion. It is obsolete and removed in WCAG 2.2.
- Keep the nine WCAG 2.2 additions marked `newInWcag22: true`: 2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, and 3.3.9.
- Update the matching file in [`guides/`](./guides/) when engineering advice for a new WCAG 2.2 criterion changes.
- Keep recipes in [`recipes/`](./recipes/) honest about what they can automate. Pair each recipe with fixtures and a Playwright test that passes on the accessible page and fails on the inaccessible page.
- Update [`manual/`](./manual/) only with key commands taken from vendor documentation.
- Use real axe-core rule IDs only. If a criterion cannot be automated reliably, set `howToTest.automated` to `false` and leave `axeRules` empty or limited to rules that actually apply. Verify axe tags against the installed axe-core version.

## Pull requests

- Describe the user impact and the WCAG 2.2 success criteria involved.
- Confirm that `npm test`, `npm run typecheck`, and `npm run test:recipes` exit 0.
- Keep summaries and manual steps concrete enough for a keyboard and screen reader review.
- Do not claim WCAG conformance for a product based only on this checklist.
- Fill in the pull request template.

## Accessibility of contributions

Guides and examples should themselves be usable:

- include a clear heading structure
- use descriptive link text
- provide accessible code samples with names, labels, and keyboard support
- prefer native HTML before ARIA
- give Markdown images meaningful alternative text

## Contact

Questions: [info@practa11y.co.uk](mailto:info@practa11y.co.uk)
