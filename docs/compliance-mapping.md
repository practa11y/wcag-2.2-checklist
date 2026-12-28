# WCAG 2.2 compliance mapping

This guide explains how the WCAG 2.2 success criteria in [`data/wcag-2.2.json`](../data/wcag-2.2.json) relate to four legal regimes:

- the European Accessibility Act (EAA), Directive (EU) 2019/882, mapped for engineering use through EN 301 549
- the UK Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018 (PSBAR)
- ADA Title II, including the US Department of Justice 2024 web and mobile application rule
- ADA Title III, which has no codified web technical standard

The machine-readable mapping is [`data/compliance-mapping.json`](../data/compliance-mapping.json). Its schema is [`schemas/compliance-mapping.schema.json`](../schemas/compliance-mapping.schema.json). Official sources were checked on **28 December 2026**.

**This document is not legal advice.** It is engineering guidance. Laws, citations, and monitoring practice change. Confirm the current text of each instrument, and take advice from a qualified adviser, before relying on a mapping for a product, procurement, or accessibility statement.

## How to use this mapping

1. Start from the WCAG 2.2 success criterion you are implementing or testing. The criterion summary, test steps, and Understanding URL stay in the main dataset.
2. Look up the same `id` in `data/compliance-mapping.json`.
3. Read the status for each regime. Status describes whether the criterion is in that regime’s current technical standard. It does not decide whether a particular organisation, product, or service is in scope.
4. Follow the `sourceUrl` on each entry to the official text.

The coarse `compliance.eaa`, `compliance.ukPsbar`, and `compliance.adaTitleII` booleans in the main dataset mark Level A and AA versus Level AAA. They are not a substitute for this mapping. For example, those booleans are `true` for 2.5.8 Target Size (Minimum), while this mapping records that 2.5.8 is required for UK PSBAR and is not in EN 301 549 v3.2.1 or the ADA Title II WCAG 2.1 AA standard.

## Status values

| Status | Meaning |
| --- | --- |
| `required` | The criterion is in the technical standard currently used for that regime at Level A or AA. |
| `not-in-technical-standard` | The criterion is active in WCAG 2.2, and the regime’s current technical standard is WCAG 2.1 AA, so this criterion is outside that standard. |
| `best-practice` | The criterion is not in the currently cited or commonly applied technical baseline, and teams should still implement it. |
| `not-required` | The criterion is Level AAA, which these regimes do not use as the AA baseline. |
| `no-codified-standard` | The regime has no codified web technical standard. WCAG may still be used as guidance. |
| `published-not-cited` | The requirement appears in a published edition of EN 301 549 that this mapping does not treat as cited in the Official Journal. |
| `unverified` | A fact could not be confirmed from a primary source. The mapping records that gap instead of guessing. |

## WCAG 2.1 and WCAG 2.2

WCAG 2.2 was published as a W3C Recommendation on 5 October 2023 and updated on 12 December 2024. It adds nine success criteria and removes 4.1.1 Parsing. W3C states that content which conforms to WCAG 2.2 also conforms to WCAG 2.1, and that WCAG 2.1 remains a W3C Recommendation.

| Change | Criteria | Levels |
| --- | --- | --- |
| Added in WCAG 2.2 | 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.3.8 Accessible Authentication (Minimum) | AA |
| Added in WCAG 2.2 | 3.2.6 Consistent Help, 3.3.7 Redundant Entry | A |
| Added in WCAG 2.2 | 2.4.12 Focus Not Obscured (Enhanced), 2.4.13 Focus Appearance, 3.3.9 Accessible Authentication (Enhanced) | AAA |
| Removed in WCAG 2.2 | 4.1.1 Parsing | A in WCAG 2.1 |

Sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [What’s New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/), [WCAG 2.1](https://www.w3.org/TR/WCAG21/).

W3C also notes that authors required to conform to WCAG 2.0 or 2.1 can update to WCAG 2.2, and may still need to test and report 4.1.1. EN 301 549 v3.2.1 clause 9.4.1.1 still requires WCAG 2.1 Success Criterion 4.1.1 Parsing. This WCAG 2.2 dataset does not list 4.1.1 as an active criterion.

## Regime summary

| Regime | Current technical baseline used in this mapping | WCAG 2.2 A/AA additions | Level AAA |
| --- | --- | --- | --- |
| EAA, via EN 301 549 v3.2.1 clause 9 | WCAG 2.1 Level AA, used as the engineering map for Annex I POUR | Best practice; present in published EN 301 549 v4.1.1 | Not required |
| UK PSBAR | WCAG 2.2 Level AA, per GOV.UK guidance and GDS monitoring | Required | Not required |
| ADA Title II | WCAG 2.1 Level AA | Not in the Title II technical standard | Not required |
| ADA Title III | No codified web technical standard | No codified requirement; WCAG is commonly used as guidance | No codified requirement |

A practical engineering target that covers every AA baseline in this table is **WCAG 2.2 Level AA**, plus 4.1.1 Parsing where a WCAG 2.1 report is still required.

## European Accessibility Act and EN 301 549

Directive (EU) 2019/882 applies to listed products placed on the market after 28 June 2025 and to listed services provided to consumers after 28 June 2025. Annex I Section IV requires websites, related online applications, and mobile device-based services, including mobile applications, to be accessible in a consistent and adequate way by making them perceivable, operable, understandable and robust.

The Directive does not list WCAG success criterion numbers. Article 15 gives a presumption of conformity only where a harmonised standard, or parts of it, has been cited in the Official Journal and covers the relevant requirement.

EN 301 549 is the European ICT accessibility standard. Clause 9 covers web pages:

- **EN 301 549 v3.2.1 (2021-03)** clause 9.0 states that WCAG 2.1 Level AA conformance is equivalent to clauses 9.1 to 9.4 and clause 9.6. Clause numbers follow the WCAG number, so WCAG 1.4.3 is clause 9.1.4.3. This edition still includes 9.4.1.1 Parsing.
- **EN 301 549 v4.1.1 (2026-09)** was published by ETSI in September 2026. Clause 9.0 states that WCAG 2.2 Level AA conformance is equivalent to clauses 9.1 to 9.4 and clause 9.6. It adds 9.2.4.11, 9.2.5.7, 9.2.5.8, 9.3.2.6, 9.3.3.7 and 9.3.3.8, and marks 9.4.1.1 as Void.

Commission Implementing Decision (EU) 2021/1339 cites EN 301 549 V3.2.1 under Directive (EU) 2016/2102, the Web Accessibility Directive for public sector websites and apps. That citation is not itself an EAA citation.

On 28 December 2026 this mapping records the Official Journal citation of EN 301 549 v4.1.1 under the EAA as **unverified**: a Commission implementing decision citing that edition under Directive (EU) 2019/882 was not found on EUR-Lex during the source check. Recheck the Official Journal before treating v4.1.1 as a presumption of conformity.

Until that citation is confirmed, use this engineering split:

- Treat WCAG 2.1 Level A and AA criteria that remain in WCAG 2.2 as the current EN 301 549 v3.2.1 clause 9 map.
- Treat the six WCAG 2.2 Level A and AA additions as best practice for EAA work, and as required clauses in published v4.1.1.
- Do not treat Level AAA as part of the AA baseline.

EN 301 549 also contains requirements outside WCAG, including non-web documents, software, hardware, and support documentation. Meeting WCAG 2.2 AA does not by itself complete an EN 301 549 assessment.

Primary sources:

- [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj)
- [EN 301 549 v3.2.1](https://www.etsi.org/deliver/etsi_EN/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf)
- [EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_EN/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf)
- [Commission Implementing Decision (EU) 2021/1339](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021D1339)

## UK PSBAR

The Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018 came into force on 23 September 2018. Regulation 6 requires public sector bodies to comply with the accessibility requirement, subject to disproportionate burden. Regulation 9, substituted on 26 October 2022, presumes conformity to the extent that the website or mobile application conforms to Level A and AA success criteria in WCAG recommended by W3C, as amended from time to time.

GOV.UK guidance last updated on 30 September 2024 states that a website or mobile app meets the legal requirements if it meets WCAG 2.2 AA, unless a valid legal reason applies, and publishes an accessibility statement. GDS monitoring guidance, also updated on 30 September 2024, states that monitoring looks at WCAG 2.2 levels A and AA. The same update removed the earlier section about when GDS would start monitoring the new WCAG 2.2 success criteria.

For engineering work under PSBAR:

- Implement every active WCAG 2.2 Level A and AA criterion in the main dataset, including 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 and 3.3.8.
- Keep an accessibility statement current.
- Record exemptions and disproportionate burden assessments where they apply. Those legal tests are outside this dataset.

Primary sources:

- [PSBAR 2018](https://www.legislation.gov.uk/uksi/2018/952/contents)
- [Regulation 9](https://www.legislation.gov.uk/uksi/2018/952/regulation/9)
- [Understanding accessibility requirements for public sector bodies](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps)
- [Accessibility monitoring: how we test](https://www.gov.uk/guidance/accessibility-monitoring-how-we-test)
- [GOV.UK Service Manual: making your service accessible](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction)

## ADA Title II

On 24 April 2024 the Department of Justice published a final rule requiring state and local government web content and mobile apps to meet WCAG 2.1 Level A and AA success criteria and conformance requirements, with listed exceptions, fundamental alteration, and undue burden provisions.

On 20 April 2026 the Department published an interim final rule extending the compliance dates:

| Public entity | Compliance date |
| --- | --- |
| Total population of 50,000 or more, other than a special district government | 26 April 2027 |
| Total population of less than 50,000 | 26 April 2028 |
| Special district governments | 26 April 2028 |

ADA.gov states that after those dates public entities must continue to meet WCAG 2.1 Level AA. The April 2026 rule extends dates. It does not replace WCAG 2.1 with WCAG 2.2.

For engineering work under Title II:

- WCAG 2.1 Level A and AA criteria that remain in WCAG 2.2 are in the Title II technical standard.
- The six WCAG 2.2 Level A and AA additions are not in that standard. Implementing them is still useful, because WCAG 2.2 AA covers WCAG 2.1 AA.
- If a conformance report must cite WCAG 2.1, keep 4.1.1 Parsing in the test plan.
- Title II also covers mobile apps, exceptions, and equivalent facilitation rules that this WCAG mapping does not restate.

Primary sources:

- [ADA Title II web rule fact sheet](https://www.ada.gov/resources/2024-03-08-web-rule/)
- [2024 final rule in the Federal Register](https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state)
- [2026 interim final rule extending compliance dates](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)

## ADA Title III

Title III covers businesses open to the public. ADA.gov guidance dated 18 March 2022 states that the Department of Justice does not have a regulation setting out detailed web standards, and that WCAG and Section 508 provide helpful guidance. The same page states that it does not reflect the Title II requirements published on 24 April 2024.

This mapping therefore marks every criterion `no-codified-standard` for Title III. WCAG 2.2 AA is a practical engineering target because it is commonly used in audits, procurement, and settlements. That practice does not create a Title III regulatory checklist.

Primary source: [Guidance on Web Accessibility and the ADA](https://www.ada.gov/resources/web-guidance/).

## Practical engineering guidance

Use one WCAG 2.2 AA backlog for product work, then filter reports by regime.

1. **Build to WCAG 2.2 AA.** That covers UK PSBAR, the WCAG 2.1 AA criteria used by EN 301 549 v3.2.1 and ADA Title II, and the extra WCAG 2.2 criteria that PSBAR already monitors.
2. **Keep a WCAG 2.1 report path** for Title II and for EN 301 549 v3.2.1. Include 4.1.1 Parsing in that path. W3C notes that 4.1.1 is obsolete in WCAG 2.2 and may still need to be tested for older policies.
3. **Do not drop the WCAG 2.2 additions** for EU or US work. They are required for UK public sector monitoring, present in EN 301 549 v4.1.1, and commonly expected in accessibility reviews.
4. **Test beyond automated scans.** The recipes in this repository cover only part of WCAG 2.2. Pair them with keyboard, zoom, reflow, and screen reader checks.
5. **Separate scope from criterion mapping.** A criterion can be `required` in the technical standard while a specific organisation is exempt, out of scope, or able to claim disproportionate burden or undue burden.
6. **Recheck citations before a legal claim.** EN 301 549 citation status, ADA dates, and GOV.UK monitoring pages can change after `verifiedOn`.

The new WCAG 2.2 criteria have engineering guides in this repository:

- [2.4.11 Focus Not Obscured (Minimum)](../guides/2.4.11-focus-not-obscured-minimum.md)
- [2.5.7 Dragging Movements](../guides/2.5.7-dragging-movements.md)
- [2.5.8 Target Size (Minimum)](../guides/2.5.8-target-size-minimum.md)
- [3.2.6 Consistent Help](../guides/3.2.6-consistent-help.md)
- [3.3.7 Redundant Entry](../guides/3.3.7-redundant-entry.md)
- [3.3.8 Accessible Authentication (Minimum)](../guides/3.3.8-accessible-authentication.md)

## Validation

`npm test` checks that:

- `data/compliance-mapping.json` conforms to `schemas/compliance-mapping.schema.json`
- every mapping `id` exists in `data/wcag-2.2.json`, and every dataset criterion has a mapping
- titles, levels, and `newInWcag22` match the main dataset
- every source URL is `https` and well-formed, and uses an official host
- WCAG 2.2 Level A and AA additions are not marked `required` under EN 301 549 v3.2.1 or ADA Title II
- UK PSBAR marks every Level A and AA criterion `required`
- ADA Title III marks every criterion `no-codified-standard`

## Sources checked on 28 December 2026

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C WCAG 2.1](https://www.w3.org/TR/WCAG21/)
- [W3C What’s New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [EUR-Lex: Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj)
- [EUR-Lex: Implementing Decision (EU) 2021/1339](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021D1339)
- [ETSI EN 301 549 v3.2.1](https://www.etsi.org/deliver/etsi_EN/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf)
- [ETSI EN 301 549 v4.1.1](https://www.etsi.org/deliver/etsi_EN/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf)
- [legislation.gov.uk: PSBAR 2018](https://www.legislation.gov.uk/uksi/2018/952/contents)
- [GOV.UK accessibility requirements](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps)
- [ADA.gov Title II fact sheet](https://www.ada.gov/resources/2024-03-08-web-rule/)
- [Federal Register: 2024 Title II rule](https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state)
- [Federal Register: 2026 compliance-date extension](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)
- [ADA.gov web accessibility guidance](https://www.ada.gov/resources/web-guidance/)

W3C publishes a [laws and policies listing](https://www.w3.org/WAI/policies/) and states that the listing is not legal advice. This mapping follows the primary legal and standards texts above where they differ from a secondary summary.

## Not legal advice

PRACTA11Y LTD maintains this mapping as open-source engineering documentation. It does not create a lawyer-client relationship, does not certify conformance, and does not determine whether a product, service, or organisation is covered by the EAA, PSBAR, or the ADA. Use the official sources, the current text of each instrument, and advice for the relevant jurisdiction.
