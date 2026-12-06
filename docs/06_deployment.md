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
- Subject and achievement details are deliberately not published; those sections show a neutral notice. Plans contain a short statement about continuing DevSecOps and Cloud Engineering studies at KBTU.
- The projects section links to the supplied GitLab account and says there are projects there; individual project descriptions have not been supplied.
- T-13 records an earlier reported failure to restore the selected language after reload. The deployed-site browser retest passed for RU and KK (T-18; evidence: `docs/evidence/2026-12-06-locale-persistence-retest.png`). No repository source fix is recorded, and the difference between the two results is unexplained.
- InfinityFree plan-specific quotas, availability guarantees, and account/SSL configuration details are not recorded or independently verified here. The HTTPS smoke check does not establish those details.
- No deployment credentials are included in this document.
