---
id: 3
date: 2026-12-06
tool: Zed Agent
model: 
stage: testing
---
## Exact prompt
Write a small Playwright script (tests/site.spec.js) that opens src/ locally and checks: language switching for kk/ru/en changes <html lang> and text, all data-section blocks exist, no horizontal scroll at 375px width, all images have alt, no broken internal links. Give me the command to run it.
## Complete response
Added tests/site.spec.js. It starts a temporary local server for src/—so translation JSON loads correctly—and checks language switching and translated text, required sections, 375px overflow in all three languages, image alt attributes, and internal link targets.
From the repository root, install Playwright once and run the test:

npm install --save-dev @playwright/test

npx playwright install chromium

npx playwright test tests/site.spec.js

node --check tests/site.spec.js passed. I didn’t run the Playwright tests because @playwright/test isn’t installed in the workspace.
