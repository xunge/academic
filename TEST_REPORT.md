# v1.0.0 verification

- Node.js 22.16.0: `npm test` passed (12 HTML pages, 164 internal references, 9 BibTeX entries, sitemap, unique IDs).
- Chromium: rendered generated HTML with local CSS, JS and avatar inlined; checked publication search, year/topic/type filters, citation copy fallback, language target, dark mode, 390px responsive layout and mobile menu. No page JavaScript errors in those checks.
- Browser HTTP navigation is blocked by the execution environment; clipboard success in a secure live origin, persistent theme across live page navigation, actual GitHub Actions deployment, DNS and TLS were not verified. External DOI and project URLs are not end-to-end tested. Screenshots use actual generated markup and styling, not a design mockup.
