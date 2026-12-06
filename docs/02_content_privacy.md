# Content and Privacy

## Purpose and content boundary

The site is a single-page personal profile for the TSIS #01 course project. It presents information supplied by the owner and keeps the remaining unsupplied facts as TODOs; no biography details are inferred.

## Current public content and omissions

| Section | Public content currently shown | Private / omitted content | Current status |
|---|---|---|---|
| Intro | Nurs; Computer Systems & Software Engineering at KBTU in Almaty; DevSecOps and Cloud Engineering focus | No phone number, street address, grades, or credentials are published | Supplied profile facts are present in the three locales |
| Education | Current program at KBTU in Almaty; previous school Talant 1 | No additional education details supplied | Supplied details shown |
| Subjects | Section heading and explanatory copy; TODO for completed subjects | Subject names have not been supplied or published | TODO remains |
| Achievements | Section heading and explanatory copy; TODO for achievements | Achievement details have not been supplied or published | TODO remains |
| Activities / interests | `speedqubeing, caedistry` | No other activities or interests supplied | Supplied text shown as written |
| Projects | Link to `https://gitlab.com/k1ay0ffx`; text says it is the owner's GitLab account and there are projects there | Individual project names, descriptions, and links have not been supplied | Account link shown; no specific project details claimed |
| Plans | Section heading and explanatory copy; TODO for personal and academic plans | Plan details have not been supplied or published | TODO remains |
| Contact | Owner-supplied public GitHub and LinkedIn profile links | No email address, phone number, or street address is displayed | Both supplied profile links are shown; no contact form |
| Privacy | Statement that the static site shares intentionally added information, has no contact form or tracking, and should not include private details | Host-side logging and data practices are not described by the page | Short project statement; not a comprehensive legal privacy notice |

The page uses the same content structure in Kazakh, Russian, and English. Translations are in `src/i18n/kk.json`, `src/i18n/ru.json`, and `src/i18n/en.json`; structure is in `src/index.html` and presentation is in `src/style.css`.

## Privacy statement and data handling

The page has no backend, authentication, contact form, or analytics/tracking code in `src/`. The locale preference is written to and read from browser `localStorage` using the key `nurs-site-language`. However, the reported check found that the selected language was not restored after reload; this is recorded as FAIL in T-13 of `docs/tests.csv`. This document does not assume a cause.

The site contains owner-supplied public profile links. It does not publish a phone number, street address, grades, secrets, or credentials. The deployed hosting provider may have operational practices outside the source code's control; this document makes no claims about host-side logs or data handling.

## Content and privacy maintenance rules

- Add personal details only when supplied and approved by the owner; retain TODOs for details still missing.
- Do not add credentials, secrets, a phone number, street address, grades, or other private information.
- Keep contact links limited to owner-approved public profiles; the current page shows the supplied GitHub and LinkedIn links.
- Keep every added or changed user-facing string synchronized across the three locale files.
- Revisit this document if the site later adds a form, analytics, external services, or other data collection; none are part of the current source implementation.
