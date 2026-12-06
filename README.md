# TSIS #01 — Personal Website

A static personal website project for a university course. The site presents supplied personal and academic information in Kazakh, Russian, and English and is deployed on InfinityFree over HTTPS.

## Project status

The responsive, single-page site is implemented in `src/` with Kazakh, Russian, and English translations, language switching, a mobile navigation menu, a privacy statement, and owner-supplied public GitLab, GitHub, and LinkedIn links. Completed subjects, achievements, and plans remain TODO because details have not been supplied.

The final Playwright run reports **7 tests passed**; see [`docs/evidence/playwright-run-2.txt`](docs/evidence/playwright-run-2.txt). The site is deployed at [https://softwaretsis01.freehosting.dev](https://softwaretsis01.freehosting.dev). The recorded locale-persistence check after reload failed; see `T-13` in [`docs/tests.csv`](docs/tests.csv).

## Run the tests

Install the project dependency, install the Chromium browser for Playwright, then run the suite:

```sh
npm install
npx playwright install chromium
npm test
```

The test suite serves `src/` locally and does not require a backend or deployment credentials.

## Project structure

- `src/` — website source files
- `tests/` — Playwright tests
- `docs/` — requirements, content/privacy, design, testing, AI review, deployment, reflection, and checkpoint documentation
- `docs/diagrams/` — project diagrams and wireframes
- `docs/evidence/` — supporting test and deployment evidence
- `ai/` — AI exchange records
- `submission/` — course submission materials

Project scope and implementation conventions are documented in [`AGENTS.md`](AGENTS.md).
