# Testing and Review Record

## Automated tests

The final Playwright run recorded in [`evidence/playwright-run-2.txt`](evidence/playwright-run-2.txt) reports **7 passed**:

1. Language switching updates visible text and `<html lang>`.
2. Required `data-section` blocks exist.
3. No horizontal scrolling at 375px in kk, ru, or en.
4. Every image has an `alt` attribute.
5. Internal links resolve to existing targets.
6. Desktop keyboard Tab reaches header links and language buttons; Enter activates them.
7. At 375px, Enter opens the mobile menu; Escape closes it and returns focus to the menu button.

The first five checks are also present in [`evidence/playwright-run.txt`](evidence/playwright-run.txt). The first attempt at the desktop keyboard test failed because its assertion assumed focus would advance to the next navigation link after activating an in-page link. That was a brittle test assumption; the test was changed to check Tab traversal and activation separately, then passed on rerun. Both results remain in `tests.csv` as T-06 (FAIL) and T-07 (PASS). The final seven-test run passed.

## Manual and deployed-site checks

The following results are recorded in [`tests.csv`](tests.csv):

- **Deployed HTTPS check — PASS (T-09, user-reported):** the site was opened at `https://softwaretsis01.freehosting.dev`. Three supplied screenshots are listed in the CSV.
- **Phone check — PASS (T-10, user-reported):** the owner reports that all three languages work on a phone.
- **Second-person check — PASS (T-11, user-reported):** a friend reports the site and language switching worked on another device.
- **Firefox check — PASS (T-12, user-reported).**
- **Locale persistence after reload — FAIL (T-13, user-reported):** the selected language was reported not to restore after reload. This historical result remains unchanged.
- **Locale persistence retest — PASS (T-18, browser retest of the deployed site):** after selecting RU and reloading, `html lang` and the stored language were `ru`; after selecting KK and reloading, both were `kk`. Evidence: [`evidence/2026-12-06-locale-persistence-retest.png`](evidence/2026-12-06-locale-persistence-retest.png). No repository source fix is recorded; deployed `app.js` matches `src/app.js`, and the discrepancy between T-13 and T-18 is unexplained.
- **Kazakh-letter rendering on the deployed site — PASS (T-14, user-reported).**
- **Deployed content checks after the content update — PASS (T-15, T-16, T-17, user-reported):** education/subjects; achievements, activities, projects, and plans; and contact/privacy, respectively.

These manual results are user-reported. Where noted in `tests.csv`, no separate artifact was supplied.

## Security review

A source-level review of `src/` found:

- No obvious secrets or credentials in the inspected source files. This was not a comprehensive secret-scanner run.
- Translated values and generated list entries are assigned with `textContent` in `src/app.js`; no `innerHTML`/`outerHTML` rendering path was found in `src/`.
- No `http://` asset references were found in `src/`; local CSS, JavaScript, and locale files are used. External profile links use HTTPS.
- The deployed URL was reported opened over HTTPS. This is not a penetration test, uptime assessment, or review of InfinityFree account configuration.

## Acceptance-criteria traceability

`tests.csv` contains **18 records: 16 PASS and 2 FAIL**. One FAIL is the initial desktop keyboard-test attempt, corrected and rerun as PASS; the other is the historical locale-persistence result in T-13, followed by a passing retest in T-18.

| Acceptance criterion | Test IDs | Result |
|---|---|---|
| AC-01 — Intro/profile information | T-09 | PASS — user-reported deployed-site check with screenshot evidence |
| AC-02 — Language switching and persistence | T-01, T-10, T-11, T-13, T-14, T-18 | Mixed — switching (T-01), phone (T-10), friend (T-11), deployed Kazakh rendering (T-14), and reload retest (T-18) PASS; historical reload result (T-13) FAIL |
| AC-03 — Education and coursework | T-15 | PASS — user-reported deployed content check |
| AC-04 — Achievements, activities, projects, and plans | T-16 | PASS — user-reported deployed content check |
| AC-05 — Contact and privacy | T-17 | PASS — user-reported deployed content check |
| AC-06 — Mobile menu and narrow layout | T-03, T-08 | PASS — 375px layout and mobile keyboard-menu checks |

T-06 and T-07 document the initial keyboard-test failure and corrected passing rerun; T-07 has no AC ID in the CSV because it checks desktop header keyboard operation rather than an individual AC.
