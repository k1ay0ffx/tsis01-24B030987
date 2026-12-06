# Third-Party Asset and Snippet Inventory

## Scope and result

Inspected `src/index.html`, `src/style.css`, `src/app.js`, and `src/i18n/*.json` for external font or image files, icon libraries, third-party scripts, imports, external asset URLs, and identifiable copied snippets.

**No external images, bundled font files, icon packs, runtime libraries, or identifiable copied third-party code snippets were found in `src/`.** The site uses local HTML/CSS/JavaScript/JSON and browser APIs. The CSS contains system-font family references, and the HTML contains Unicode symbols; those are detailed below.

## Referenced resources

| Item | Source / use | Owner | License / status |
|---|---|---|---|
| System font stack | `src/style.css` (`Georgia`, `Times New Roman`, `Avenir Next`, `Avenir`, `Segoe UI`, and generic `serif`/`sans-serif`) | Fonts are resolved from fonts installed on each visitor's platform; the repository does not identify a single owner. | No font files are bundled or fetched. Exact font ownership and terms depend on the platform and are **not established by this repository**. This is flagged rather than assigning a license. Re-check before bundling or redistributing any font files. |
| Inline Unicode symbols | `src/index.html`: `↗` U+2197, `↘` U+2198, `⌖` U+2316, `◎` U+25CE, and `↑` U+2191. They are text characters, not image files or an icon package. | No third-party icon vendor or artwork source is identified. The displayed glyph form is supplied by the visitor's chosen system font. | No separate icon asset or license is present in the repository. No external icon artwork was identified; font terms are covered by the system-font note above. |
| Images | No `<img>`, SVG, data-URI image, or image asset found in `src/`. | Not applicable | None to list. |
| Website runtime libraries | No imported or externally loaded library found in `src/`; `src/app.js` uses browser APIs such as `fetch`, `localStorage`, and the DOM. | Not applicable | None to list. |
| Copied third-party snippets | No attribution headers, source references, or identifiable vendor snippets found in `src/`. | No external author/source identified. | No third-party snippet license found. Source inspection cannot independently prove code provenance. |

## Test-only dependency (outside `src/`)

`package.json` declares `@playwright/test`; `package-lock.json` resolves the following test-only packages. They are not loaded by the deployed website.

| Package | Source | Owner | License |
|---|---|---|---|
| `@playwright/test` 1.65.2 | npm package; repository `https://github.com/microsoft/playwright` | Microsoft Corporation (package metadata) | Apache-2.0 (package metadata and included `LICENSE`) |
| `playwright` 1.65.2 | Transitive npm dependency of `@playwright/test`; repository `https://github.com/microsoft/playwright` | Microsoft Corporation (package metadata) | Apache-2.0 (package metadata and included `LICENSE`) |
| `playwright-core` 1.65.2 | Transitive npm dependency of `playwright`; repository `https://github.com/microsoft/playwright` | Microsoft Corporation (package metadata) | Apache-2.0 (package metadata and included `LICENSE`) |

## Project license note

No repository-wide `LICENSE` file was found in the root listing. This inventory does not assign a license to the project's own source code. Add an explicit project license if you intend to grant reuse rights.
