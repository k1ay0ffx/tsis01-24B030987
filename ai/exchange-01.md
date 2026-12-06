---
id: 1
date: 2026-12-06
tool: Zed Agent
model: GPT-6 Luna
stage: planning
---
## Prompt summary
Asked the agent to create README.md, AGENTS.md and the empty repository structure (src, docs, ai, submission) for the TSIS #01 static trilingual site, with acceptance criteria listed, and no site code yet.

## Exact prompt
Context: I'm building a personal website for a university course (TSIS #01). Static site, no backend, hosted on InfinityFree (HTTPS). Languages: Kazakh, Russian, English.
Task: Create README.md and AGENTS.md in the repo root, plus empty folders/files: src/, docs/ (01_requirements.md, 02_content_privacy.md, 03_design.md, 04_testing.md, 05_ai_review.md, 06_deployment.md, 07_reflection.md, 08_checkpoints.md, requirements.csv, tests.csv, diagrams/, evidence/), ai/, submission/.
AGENTS.md must state: scope, stack (plain HTML/CSS/JS, no frameworks), conventions (semantic HTML, content separate from presentation in i18n JSON/JS), and acceptance criteria: data-testid="lang-kk|lang-ru|lang-en" buttons on every page, <html lang> changes on switch, data-section attributes (intro, education, subjects, activities, projects, plans, contact, privacy), meta charset utf-8, viewport meta, meaningful <title>, alt on every image, no horizontal scroll at 375px, no http:// assets, no secrets, no phone/address/grades.
Do not write any site code yet.

## Complete response
Created README.md and AGENTS.md in the repository root. Added the requested empty documentation files and created src/, ai/, submission/, docs/diagrams/, and docs/evidence/.
No website code was added. Confirmed the files and directories are present; no test run was needed for this scaffolding change.

## Output used
README.md, AGENTS.md and the folder/file skeleton were used as created.

## Problems found
None recorded. The agent created scaffolding only; no website code was written in this exchange.

## Changes made
No manual changes recorded for this exchange.

## Verification
The agent reported that the requested files and directories were present. The structure was later seen in the repository tree (docs/, ai/, src/, submission/).
