# Navid Sheybani — Persian platform

**Release candidate:** v2.5.5 · Content Research Kit  
**Canonical domain:** https://navidsheybani.ir  
**Runtime:** Static HTML, CSS and JavaScript.

## Domain boundaries

- **navidsheybani.ir** is the Persian-first portfolio, native tools, learning resources and digital shop.
- **navid.win** is the separate English-first global environment and interactive project ecosystem.
- Keep their source, assets, content and deployment histories separate.

## Repository structure

```text
/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers
├── _redirects
├── README.md
├── CLOUDFLARE-SETUP.md
├── assets/
│   └── js/
│       ├── site.js
│       └── content-research-kit.js
└── tools/
    └── content-research-kit/
        └── index.html
```

## Content Research Kit v0.1

Available at `/tools/content-research-kit/`.

- Topic, audience, intent and decision framing.
- Research source ledger and evidence-strength tracking.
- Competitor / creator content-pattern analysis.
- Evidence-backed content brief and quality scoring.
- Local-browser save and restore.
- JSON, Markdown and CSV export; print / Save as PDF.

The kit does not automatically verify URLs or factual claims. It is local-first and does not send research data to a NAVID server or a third-party AI service.

## Local preview

Run from the repository root:

```bash
python -m http.server 8000
```

Open `http://127.0.0.1:8000/` and `http://127.0.0.1:8000/tools/content-research-kit/`.

## Public contact and safety

The confirmed public email is **hi@navidsheybani.ir**. Keep it separate from the navid.win contact address. Preserve all owner-managed MX, SPF, DKIM, DMARC and email-forwarding records. Never commit credentials, API keys or local environment files.

## Release discipline

- Keep the Persian-light page as the source design.
- Keep filenames stable; do not create versioned duplicates.
- Use Git history rather than root-level changelog files.
- Keep the site static until a backend is specifically justified.
- A GitHub release candidate is not a verified Cloudflare production deployment.
- Do not deploy until the preview, mobile layout, route, browser storage and export actions are tested.
