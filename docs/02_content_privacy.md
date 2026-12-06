# Content and Privacy

## Purpose and content boundary

The site is a single-page personal profile for the TSIS #01 course project. It presents information supplied by the owner. For sections whose details are deliberately unpublished, it displays a neutral notice rather than inventing facts.

## Current public content and omissions

| Section | Public content currently shown | Private / omitted content | Current status |
|---|---|---|---|
| Intro | Nurs; Computer Systems & Software Engineering at KBTU in Almaty; DevSecOps and Cloud Engineering focus | No phone number, street address, grades, or credentials are published | Supplied profile facts are present in the three locales |
| Education | Current program at KBTU in Almaty; previous school Talant 1 | No additional education details supplied | Supplied details shown |
| Subjects | Section heading, explanatory copy, and “Details for this section are not published yet.” | Subject names have not been supplied or published | Details are deliberately unpublished; the notice is shown |
| Achievements | Section heading, explanatory copy, and “Details for this section are not published yet.” | Achievement details have not been supplied or published | Details are deliberately unpublished; the notice is shown |
| Activities / interests | `speedqubeing, caedistry` | No other activities or interests supplied | Supplied text shown as written |
| Projects | Link to `https://gitlab.com/k1ay0ffx`; text says it is the owner's GitLab account and there are projects there | Individual project names, descriptions, and links have not been supplied | Account link shown; no specific project details claimed |
| Plans | Section heading, explanatory copy, and a short statement about continuing DevSecOps and Cloud Engineering studies at KBTU | No detailed personal or academic plan list is published | General supplied statement shown |
| Contact | Owner-supplied public GitHub and LinkedIn profile links | No email address, phone number, or street address is displayed | Both supplied profile links are shown; no contact form |
| Privacy | Statement that the static site shares intentionally added information, has no contact form or tracking, and should not include private details | Host-side logging and data practices are not described by the page | Short project statement; not a comprehensive legal privacy notice |

The page uses the same content structure in Kazakh, Russian, and English. Translations are in `src/i18n/kk.json`, `src/i18n/ru.json`, and `src/i18n/en.json`; structure is in `src/index.html` and presentation is in `src/style.css`.

## Privacy statement and data handling

The page has no backend, authentication, contact form, or analytics/tracking code in `src/`. The locale preference is written to and read from browser `localStorage` using the key `nurs-site-language`. T-13 records an earlier reported reload failure; a later deployed-site browser retest passed for RU and KK in T-18. No repository source fix is recorded, and the discrepancy between the results is unexplained.

The site contains owner-supplied public profile links. It does not publish a phone number, street address, grades, secrets, or credentials. The deployed hosting provider may have operational practices outside the source code's control; this document makes no claims about host-side logs or data handling.

## Content and privacy maintenance rules

- Add personal details only when supplied and approved by the owner; use the neutral unpublished-details notice where details are deliberately withheld.
- Do not add credentials, secrets, a phone number, street address, grades, or other private information.
- Keep contact links limited to owner-approved public profiles; the current page shows the supplied GitHub and LinkedIn links.
- Keep every added or changed user-facing string synchronized across the three locale files.
- Revisit this document if the site later adds a form, analytics, external services, or other data collection; none are part of the current source implementation.
