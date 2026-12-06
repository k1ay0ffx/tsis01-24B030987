---
id: 4
date: 2026-12-06
tool: Zed Agent
model: GPT-6 Luna
stage: debugging
---
## Prompt summary
Asked the agent to add keyboard-navigation tests (Tab/Enter on desktop, menu Enter/Escape and focus return at 375px), run npm test, and find and fix the root cause of any failure.

## Exact prompt
Write a Playwright test in tests/site.spec.js for keyboard navigation: Tab reaches the language buttons and nav links, Enter activates them, at 375px the menu opens with Enter and closes with Escape and focus returns to the menu button. Run npm test. If anything fails, find the root cause, fix it, and re-run. Report the failures and fixes honestly.

## Complete response
Added two keyboard tests to tests/site.spec.js:
Desktop Tab traversal reaches the navigation links and KK/RU/EN buttons; Enter activates the links and switches languages.
At 375px, Tab reaches the menu button, Enter opens the menu, and Escape closes it and returns focus to the button.
Initial run: 1 new test failed. The desktop test assumed focus would stay in the navigation sequence after Enter activated a same-page link. That was a brittle test assumption, not an observed site defect. I changed the test to check Tab traversal separately and reach each link by keyboard from a fresh page load before pressing Enter.
Final npm test: 7 passed. git diff --check passed. No application code changes were needed.

## Output used
The two keyboard tests in tests/site.spec.js, in the corrected form.

## Problems found
The first run of the desktop keyboard test failed. Root cause: a brittle assumption in the test (focus would stay in the navigation sequence after Enter activated a same-page link), not a defect of the site.

## Changes made
Only the test was changed: Tab traversal is checked separately and each link is reached by keyboard from a fresh page load before Enter. No application code was changed (see docs/tests.csv T-06 FAIL and T-07 PASS).

## Verification
npm test reported 7 passed (docs/evidence/playwright-run-2.txt); git diff --check passed.
