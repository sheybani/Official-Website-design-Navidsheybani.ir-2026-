# Navid Sheybani — Persian-first platform prototype

This feature branch is a Persian-first, RTL, light-theme homepage prototype for **navidsheybani.ir**.

## Brand architecture

- **navidsheybani.ir** — Persian-first digital platform for local-language professional content, practical tools, learning resources and a future digital shop.
- **navid.win** — independent English-first global identity, international portfolio and professional work.
- The domains share one personal identity and visual DNA, but are not translation copies. Cross-link selectively; do not force location-based redirects or duplicate every page.

## Current prototype

- Self-contained Persian RTL landing page at the site root.
- Light, cool-neutral surface palette with navy and blue brand accents.
- Responsive navigation with mobile menu.
- Sticky navigation, scroll-progress indicator, lightweight reveal animation and animated back-to-top control.
- Reduced-motion support, keyboard focus styles and semantic sections.
- SEO description, canonical URL, Open Graph metadata and Person structured data.
- No fabricated metrics, testimonials, public contact details or live product claims.
- Future tools and shop are clearly described as planned, not already available.

## Local project layout

```text
/
├── index.html
├── assets/js/site.js
├── _headers
├── _redirects
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

The first prototype is intentionally static and lightweight. No backend, authentication, user accounts, payments, analytics trackers or third-party AI API integrations are enabled.

## Future roadmap

See the Trello board **Navidsheybani.IR**, list **Advanced Roadmap — Future Implementation**. Future phases include Persian content architecture, digital shop, native Persian tools, analytics, academy, privacy and account controls, performance/SEO, automation/AI integrations, navid.win bridge and release operations.

## Development and release safety

- This work is on branch `navidsheybani-ir-persian-light-v2`.
- `main` is untouched.
- Do not configure a production deployment from this branch until review and explicit approval.
- Do not change DNS, Cloudflare settings, email records or production routing as part of this prototype task.
- Keep secrets out of source code and commit only the minimum information needed.
- The existing Content Security Policy is retained; interactive JavaScript is loaded from the same origin via `assets/js/site.js`.

## Before a public launch

1. Review Persian wording, biography, services and project status.
2. Verify actual public contact paths.
3. Add final brand assets and social preview artwork.
4. Test mobile, accessibility, RTL typography, contrast, route behavior and SEO.
5. Decide whether to connect a Git-based preview and establish a rollback process.
6. Confirm Cloudflare Pages domain configuration and preserve existing mail DNS records before any DNS changes.
