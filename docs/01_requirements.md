# Requirements and Acceptance Criteria

## Scope

This draft describes the current one-page, static personal website in `src/`. The site presents only information supplied so far: Nurs, Computer Systems & Software Engineering at KBTU in Almaty, and an interest in DevSecOps and Cloud Engineering. Missing school, subjects, achievements, extracurricular activities/interests, projects, plans, and contact details remain TODOs; this document does not infer or invent those facts.

The machine-readable requirements are in [`requirements.csv`](requirements.csv). Its header is `id,type,parent,text,priority,iteration`; status and verification notes are included in each row's `text` field to preserve that schema. Requirement IDs in the CSV are draft tracking IDs, not IDs from a previously completed specification.

## Current implementation

- A single page at `src/index.html` contains the intro, education, subjects, achievements, activities, projects, plans, contact, and privacy sections.
- `src/app.js` loads the selected locale from `src/i18n/{kk,ru,en}.json`, updates visible text and `<html lang>`, and stores the selected locale in `localStorage`.
- The static page uses local CSS/JavaScript/JSON files, a responsive navigation toggle, and TODO placeholders for details not provided.
- The contact section has no actual email or GitHub URL yet. There is no backend, form, or analytics code in `src/`.
- Known gaps from source review: some small-text color combinations do not meet WCAG AA contrast; language controls expose abbreviations; the mobile menu does not close on Escape; English fallback strings are duplicated between HTML and `en.json`; the meta description remains English after switching locales.

## Status and verification rules

- **Implemented** means the behavior or structure is present in source. It does not mean a test passed.
- **Partial / pending** means content or behavior is absent, incomplete, or known to need follow-up.
- The Playwright spec exists at `tests/site.spec.js`, but it has **not been run**; `@playwright/test` is not installed in the current workspace and there is no package manifest.
- A separate direct Chromium viewport emulation was run at 375px. It measured `documentElement.scrollWidth` and `clientWidth` as 375 for kk, ru, and en. This is a viewport smoke measurement, not execution of the Playwright suite.
- The deployment to InfinityFree has not been performed or verified.

## Iterations

### Iteration 1 — Static portfolio foundation (current baseline)

**Present in source:** one-page semantic layout; intro and current study facts; same-page navigation; KK/RU/EN buttons; translation JSON; language persistence code; mobile menu; required `data-section` blocks; privacy statement; responsive styles; TODO placeholders; and an authored Playwright spec.

**Verification state:** source inspection confirms these implementations. The Playwright suite has not been executed. The 375px Chromium viewport smoke measurement described above was run for all three locales.

### Iteration 2 — Content completion, accessibility, and release readiness (planned)

- Add only owner-approved values for previous school, completed subjects, achievements, extracurricular interests, projects, plans, and a public email or GitHub link.
- Improve low-contrast small text, provide unambiguous accessible names for language buttons, and support closing the mobile navigation with Escape and sensible focus restoration.
- Remove or manage duplicated English fallback content and localize the meta description and remaining English-only labels.
- Add a reproducible Playwright dependency/script, run `tests/site.spec.js`, record results, and resolve failures.
- Complete documentation and verify HTTPS static deployment on InfinityFree.

These are planned items, not completed work.

## Requirement map

| Area | IDs | Current state |
|---|---|---|
| Functional requirements | FR-01–FR-11 | Core layout and controls are present; personal-content sections and contact details still contain TODOs. |
| Non-functional requirements | NFR-01–NFR-08 | Static/security constraints are reflected in source; accessibility, content separation, and deployment have known gaps or pending verification. |
| User stories and acceptance criteria | US-01–US-06, AC-01–AC-06 | Criteria are drafted in the CSV. They are not represented as completed test results. |
