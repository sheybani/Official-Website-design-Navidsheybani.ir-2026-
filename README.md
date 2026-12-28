# Navid Sheybani — Persian-first platform

**Release candidate:** v2.5.5 · Content Research Kit  
**Domain:** https://navidsheybani.ir  
**Deployment:** Static Cloudflare Pages assets; no build step or server-side runtime required.

## Domain separation

- **navidsheybani.ir** — Persian-first portfolio, native tools, learning resources and digital shop.
- **navid.win** — separate English-first global environment and interactive project ecosystem.
- These domains share one owner but are not translation copies. Keep their source, assets and product framing separate.

## Current release structure

```text
/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers
├── _redirects
├── assets/
│   └── js/
│       ├── site.js
│       └── content-research-kit.js
└── tools/
    └── content-research-kit/
        └── index.html
```

## Public contact

The confirmed public email address is **hi@navidsheybani.ir**. Keep this portfolio separate from navid.win. Preserve all owner-managed MX, SPF, DKIM, DMARC and email-forwarding records during site work.

## First native tool

**Content Research Kit v0.1** provides:
- Topic, audience, intent and decision framing.
- Source and evidence ledger.
- Competitor / creator content-pattern analysis.
- Evidence-backed content brief.
- Content quality gate.
- JSON, Markdown and CSV export.
- Local-browser persistence only; no account, server or third-party AI API.

The kit is an early product prototype. It does not claim to verify URLs or facts automatically; the researcher must check evidence and citations.

## Preview and validation

Run from the repository root:

```bash
python -m http.server 8000
```

Open `http://127.0.0.1:8000/` and test:
- Homepage navigation and mobile menu.
- `/tools/content-research-kit/` on desktop and mobile.
- Add/delete source and competitor rows.
- Local save and restore after refresh.
- JSON, Markdown and CSV exports.
- Print / Save as PDF.
- Reduced-motion and keyboard focus behavior.

## Cloudflare Pages

This is a static site. Keep the repository root as the build output directory and do not add Wrangler configuration or a Worker runtime for this release. Use the Pages project’s existing deployment method; do not modify DNS, MX, SPF, DKIM, DMARC or email-forwarding records as part of website releases.

## Release discipline

- Keep the working Persian-light baseline as the visual source.
- Avoid unnecessary files, duplicated changelogs and versioned copies of the same assets.
- Keep one concise README and use Git history for change tracking.
- Never commit secrets, API keys or local environment files.
- A GitHub release candidate is not the same as a verified Cloudflare production deployment.
- Do not deploy without checking the actual local preview and the currently live production behavior.
