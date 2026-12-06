# Design Record

This document describes the visual and interaction design present in `src/`. It records the current implementation rather than proposing additional interface features. Low-fidelity layout sketches are in [`diagrams/wireframe-desktop.md`](diagrams/wireframe-desktop.md) and [`diagrams/wireframe-mobile.md`](diagrams/wireframe-mobile.md).

## Design direction

The implemented design uses a restrained editorial profile style: a light neutral page, dark green accents, serif display headings, compact sans-serif interface text, fine borders, and generous section spacing. The palette and typography choices below are read from the CSS custom properties and rules; they describe implementation, not a claim that every visual property has been independently user-tested.

| Token / role | Value in `src/style.css` |
|---|---|
| Page background (`--paper`) | `#f7f8f6` |
| Card surface (`--surface`) | `#ffffff` |
| Main text (`--ink`) | `#202722` |
| Muted text (`--muted`) | `#68726b` |
| Strong muted text (`--muted-strong`) | `#59675d` |
| Borders (`--line`) | `#dfe5df` |
| Green accent (`--green`) | `#426b55` |
| Dark green (`--green-dark`) | `#294b39` |
| Lime highlight (`--lime`) | `#c6df83` |
| Soft green surface (`--soft-green`) | `#eaf0e8` |

Headings use the system serif stack beginning with Georgia; body and interface text use the system sans-serif stack beginning with Avenir Next and falling back through Avenir and Segoe UI. No webfont download is configured. The page contains no content images; small symbols and marks are text glyphs or CSS shapes. The stylesheet, script, and locale files are loaded from local relative paths.

## Page structure and layout

The header is sticky and contains the Nurs brand link, same-page links to Intro, Education, Projects, and Contact, and the KK/RU/EN language buttons. The mobile menu button is shown at narrow widths. The main page order is:

1. Intro / hero: profile summary, focus tags, two anchor links, and a profile note.
2. Education: current-study and previous-school cards.
3. Subjects.
4. Achievements.
5. Extracurricular activities and interests.
6. Projects: a highlighted linked card for the GitLab account, with the supplied note that there are projects there.
7. Plans.
8. Contact: a dark, centered band with the supplied GitHub and LinkedIn profile links.
9. Privacy statement.
10. Footer with the project label and a back-to-top link.

The desktop hero uses a two-column grid, education cards sit side by side, and inline section headings place a short description alongside the title. Content is centered within a maximum width of 1080px. The project area has a soft-green background; the contact band uses the dark-green background.

At widths up to 760px, the navigation becomes a collapsible menu, the hero becomes a single column, education cards stack, and inline section heading content stacks. At widths up to 430px, spacing and header controls tighten further; the project placeholder drops its arrow column, the privacy icon and text use a narrower grid, and the footer wraps its course note onto a separate line. See the two wireframe documents for text outlines of those layouts.

## Interaction and accessibility features present in source

- A skip-to-content link becomes visible on keyboard focus.
- Navigation, language controls, and the menu use native links and buttons with accessible labels and state attributes.
- The selected language updates localized page text, the document `<html lang>`, the title and meta description, and the language buttons' pressed state. The code saves and reads the choice in `localStorage`; T-13 records an earlier reported reload failure, while a later deployed-site RU/KK reload retest passed in T-18. No repository source fix is recorded, and the differing results are unexplained.
- The mobile menu exposes `aria-expanded`, closes when a navigation link is selected, and closes on Escape while returning focus to its button.
- Keyboard focus has a visible outline style, and hover/focus states are defined for navigation and actions.
- Intro elements use a short rise-in animation; transitions are also used for selected controls. A `prefers-reduced-motion: reduce` media query minimizes animation and transition durations and disables smooth scrolling.
- The design uses semantic sections and headings and contains no image elements requiring alternative text in the current HTML.

These are source-level design notes, not a substitute for recorded verification. Refer to [`04_testing.md`](04_testing.md) and [`tests.csv`](tests.csv) for the recorded passing checks, historical T-13 failure, and passing T-18 retest.
