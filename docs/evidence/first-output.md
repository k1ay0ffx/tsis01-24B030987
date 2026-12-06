## Output used
The first implementation is in place. I’m checking the generated markup, translation JSON, and JavaScript now; I’ll also remove a stray empty CSS import and make the focus labels translate with the selected language.

## Verification
Audit results
All requested acceptance criteria pass for the single page, src/index.html:
Language buttons: KK, RU, and EN buttons with the required data-testid values are present. src/ contains one HTML page.
Language switching: Switching languages updates <html lang> and saves the selection in localStorage.
Sections: All required data-section values are present.
Metadata: UTF-8 charset, viewport meta tag, and meaningful title are present.
Image alt text: The page contains no images.
375px layout: Chromium DevTools measured scrollWidth and clientWidth as 375 in KK, RU, and EN.
Links and assets: Internal section links and local asset paths resolve; no http:// asset references were found.
