# Contributing

Thank you for helping improve the WCAG 2.2 engineering checklist. This project is maintained by [PRACTA11Y LTD](https://practa11y.com).

## Getting started

1. Fork and clone the repository.
2. Use Node.js 20 or later.
3. Run the validator:

```bash
npm test
```

The validator has no package dependencies. It checks the dataset against [`schemas/wcag-2.2.schema.json`](./schemas/wcag-2.2.schema.json), confirms guide files exist, and resolves internal Markdown links.

## What to change

- Update [`data/wcag-2.2.json`](./data/wcag-2.2.json) when criterion metadata, test steps, or axe-core rule mappings change.
- Keep official W3C titles, success criterion numbers, levels, and Understanding URLs unchanged unless W3C publishes a correction.
- Do not add 4.1.1 Parsing as an active criterion. It is obsolete and removed in WCAG 2.2.
- Keep the nine WCAG 2.2 additions marked `newInWcag22: true`: 2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, and 3.3.9.
- Update the matching file in [`guides/`](./guides/) when engineering advice for a new WCAG 2.2 criterion changes.
- Use real axe-core rule IDs only. If a criterion cannot be automated reliably, set `howToTest.automated` to `false` and leave `axeRules` empty or limited to rules that actually apply.

## Pull requests

- Describe the user impact and the WCAG 2.2 success criteria involved.
- Confirm that `npm test` exits 0.
- Keep summaries and manual steps concrete enough for a keyboard and screen reader review.
- Do not claim WCAG conformance for a product based only on this checklist.

## Accessibility of contributions

Guides and examples should themselves be usable:

- include a clear heading structure
- use descriptive link text
- provide accessible code samples with names, labels, and keyboard support
- prefer native HTML before ARIA

## Contact

Questions: [info@practa11y.co.uk](mailto:info@practa11y.co.uk)
