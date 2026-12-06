# Deployment Record

## Deployment details

- **Platform:** InfinityFree
- **Site URL:** [https://softwaretsis01.freehosting.dev](https://softwaretsis01.freehosting.dev)
- **Launch date:** 2026-12-06
- **Deployment type:** Static front-end files (HTML, CSS, JavaScript, and locale JSON); no server-side application is required.
- **Observed result:** The owner reports opening the deployed site over HTTPS and that it works. This is a user-reported smoke check, not an independent uptime or security assessment (T-09 in `docs/tests.csv`).

## Evidence

The supplied deployed-site screenshots are stored in `docs/evidence/`:

- `2026-12-06-193000_hyprshot.png`
- `2026-12-06-193044_hyprshot.png`
- `2026-12-06-193058_hyprshot.png`

The screenshot references and HTTPS smoke result are recorded together as T-09 in `docs/tests.csv`.

## Known limitations

- The site is a static frontend with no backend or authentication.
- There is no contact form; visitors can use the supplied public GitHub and LinkedIn profile links.
- Completed subjects, achievements, and plans remain TODO because details have not been supplied.
- The projects section links to the supplied GitLab account and says there are projects there; individual project descriptions have not been supplied.
- The selected-language restoration after reload was reported to fail (T-13 in `docs/tests.csv`), despite localStorage read/write code in the client.
- InfinityFree plan-specific quotas, availability guarantees, and account/SSL configuration details are not recorded or independently verified here. The HTTPS smoke check does not establish those details.
- No deployment credentials are included in this document.
