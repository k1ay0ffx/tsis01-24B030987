# Requirements and Acceptance Criteria

## Scope

This document describes the current one-page, static personal website in `src/`. The site presents the supplied profile information: Nurs, Computer Systems & Software Engineering at KBTU in Almaty, with a focus on DevSecOps and Cloud Engineering. The education section also lists Talant 1 as the previous school. Activities/interests are shown exactly as supplied: `speedqubeing, caedistry`. The projects section links to the supplied GitLab account and says that there are projects there. Contact links are the supplied GitHub and LinkedIn profiles.

Subject and achievement details are deliberately not published; those sections show “Details for this section are not published yet.” The plans section shows a short statement about continuing DevSecOps and Cloud Engineering studies at KBTU. This document does not infer or invent personal facts. The public-contact entries are the owner-supplied links; the page does not publish a phone number, street address, or grades.

The machine-readable requirements are in [`requirements.csv`](requirements.csv). The header remains `id,type,parent,text,priority,iteration`; all requirement IDs and parent links are retained, and status and evidence notes live in each row's `text` field.

## Current implementation

- `src/index.html` contains one semantic page with intro, education, subjects, achievements, activities, projects, plans, contact, and privacy sections.
- `src/i18n/kk.json`, `src/i18n/ru.json`, and `src/i18n/en.json` hold locale content. `src/app.js` applies translated text, updates `<html lang>`, the page title and meta description, and localized accessible names.
- Language buttons have `aria-label` values. The mobile menu exposes `aria-expanded`; Escape closes it and returns focus to the menu button.
- `src/style.css` contains responsive styling and the corrected `--muted-strong` color token for the reviewed low-contrast labels. English fallback copy remains in HTML so the page has readable content before or without JavaScript.
- `package.json` declares `@playwright/test` and the `test` script; the browser tests are in `tests/site.spec.js`.
- The static site is deployed on InfinityFree at [https://softwaretsis01.freehosting.dev](https://softwaretsis01.freehosting.dev). The supplied HTTPS opening report and screenshots are recorded in `docs/tests.csv` and `docs/evidence/`.

## Known gaps

- T-13 records a reported locale-persistence failure; the browser retest T-18 passed for both RU and KK reloads. No repository source fix is recorded, and the discrepancy between the two results is unexplained.
- Subject and achievement details are deliberately not published and display a notice; the plans section contains one general statement about continuing DevSecOps and Cloud Engineering studies at KBTU.
- The project information identifies the GitLab account and says there are projects there; no individual project descriptions were supplied.
- The source security review was not a comprehensive secret scan or penetration test. The HTTPS opening report is not an uptime assessment or an independent review of the hosting account configuration.
- Some English fallback copy is duplicated between `src/index.html` and the English locale JSON. It is intentionally retained so the page remains readable without JavaScript.

## Status and verification

Implementation status and test outcomes are distinct. Source code can implement a behavior without proving that it works in every environment; recorded results are tracked in [`tests.csv`](tests.csv).

- `docs/tests.csv` has 18 records: 16 PASS and 2 FAIL. One FAIL records the initial desktop keyboard-test failure caused by a brittle focus-order assumption; that test was corrected and its rerun is PASS. T-13 is the historical reported locale-persistence failure; the subsequent deployed-site browser retest T-18 passed for RU and KK.
- The final Playwright run reports 7 passed tests in [`evidence/playwright-run-2.txt`](evidence/playwright-run-2.txt). These cover language switching, required `data-section` blocks, no horizontal scroll at 375px, image alt attributes, internal links, desktop Tab/Enter navigation, and mobile-menu Enter/Escape/focus return. The first five checks are also recorded in [`evidence/playwright-run.txt`](evidence/playwright-run.txt).
- The owner reports PASS for the phone check, deployed HTTPS opening, Firefox check, and Kazakh-letter rendering on the deployed site. A friend’s check on another device is also reported PASS. The deployed education/subjects, achievements/activities/projects/plans, and contact/privacy content checks after the update are reported PASS. Where no separate artifact was supplied, these remain user-reported results in `tests.csv`.
- The source-level security review found text-based translation rendering and no `http://` asset reference in `src/`; it was not a comprehensive security assessment.

No results are claimed beyond those recorded in `tests.csv` and the referenced evidence.

## Iterations

### Iteration 1 — Foundation

I established the static HTML/CSS/JavaScript project structure and project conventions, then built the single-page responsive profile with semantic sections, KK/RU/EN locale files, language switching, localStorage code, a mobile navigation control, and privacy copy. Personal information not yet provided was left as TODO. The baseline also added the Playwright package and site checks. The commit history records the setup, multilingual site, test/package work, and initial requirements/deployment evidence.

### Iteration 2 — Accessibility fixes after AI review, content, tests, and deployment

After AI review, the affected low-contrast text styles were updated to use `--muted-strong`; localized `aria-label` values were added to the language buttons; the mobile menu was made to close on Escape and return focus; and the meta description and profile label were localized. These behaviors are present in source, and the desktop/mobile keyboard checks are recorded PASS in `tests.csv`.

I then added the supplied content: Talant 1, `speedqubeing, caedistry`, the GitLab account link, and the GitHub and LinkedIn links. Subjects and achievements display “Details for this section are not published yet.” Plans state that I will continue studying DevSecOps and Cloud Engineering at KBTU. The final Playwright run records seven passing tests, with the initial keyboard-test failure and correction kept in the ledger. The HTTPS site is deployed on InfinityFree at the URL above. T-13 preserves the earlier reported language-restoration failure; a later browser retest (T-18) restored RU and KK correctly after reload. No repository source fix is recorded, and the difference between the results has not been explained.

## Requirement map

| Area | IDs | Current state |
|---|---|---|
| Functional requirements | FR-01–FR-11 | Site structure and supplied details are implemented; subject and achievement details are deliberately unpublished and plans are described generally; locale persistence passed the RU/KK retest (T-18), while the earlier T-13 failure remains in the ledger. |
| Non-functional requirements | NFR-01–NFR-08 | Static implementation, localized accessible controls, reviewed contrast changes, local resources, responsive layout, and HTTPS deployment are recorded; source review is not a full security assessment. |
| User stories and acceptance criteria | US-01–US-06, AC-01–AC-06 | Each AC has a test-ledger row; see `docs/tests.csv` for its recorded PASS/FAIL status and evidence. |
