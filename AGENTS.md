# Agent Guide

## Scope

Build a personal website for university course TSIS #01. It is a static, front-end-only site with no backend, intended for HTTPS hosting on InfinityFree. The site must support Kazakh, Russian, and English. Do not collect or publish private personal information.

## Stack

- Plain HTML, CSS, and JavaScript only.
- Do not use frameworks.
- No backend or server-side application code.

## Conventions

- Use semantic HTML elements and accessible controls.
- Keep content separate from presentation. Store translations/content in i18n JSON or JavaScript data, and keep styling in CSS.
- Use HTTPS for all external assets and links; never load assets over `http://`.
- Do not include secrets, credentials, or private personal information.
- Do not publish a phone number, street address, or grades.

## Acceptance criteria

Every page must satisfy all of the following:

- Provide language-switch buttons with `data-testid="lang-kk"`, `data-testid="lang-ru"`, and `data-testid="lang-en"`.
- Switching languages updates the document's `<html lang>` attribute to the selected language.
- Use `data-section` attributes for the sections `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, and `privacy`.
- Include `<meta charset="utf-8">` and a viewport meta tag.
- Include a meaningful, page-appropriate `<title>`.
- Every image has an `alt` attribute (use an empty value for decorative images).
- The page has no horizontal scrolling at a viewport width of 375px.
- Do not load any asset from an `http://` URL.
- Do not include secrets, phone numbers, street addresses, or grades.
