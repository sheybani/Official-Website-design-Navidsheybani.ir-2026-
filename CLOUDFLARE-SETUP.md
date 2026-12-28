# Cloudflare Pages — NAVID Persian site

This repository is a static site for **navidsheybani.ir**. It uses root-level HTML, CSS and JavaScript assets. There is no build command, Worker runtime, database, login system or backend requirement for this release candidate.

## Preview before deployment

From the repository root:

```bash
python -m http.server 8000
```

Check:

- `/` — Persian homepage, navigation, contact links and back-to-top controls.
- `/tools/content-research-kit/` — research kit, source rows, competitor rows, local save/restore and exports.
- Desktop and mobile layouts.
- Browser console for missing assets or JavaScript errors.

## Cloudflare Pages

Use the existing NAVID Pages project and its already established deployment method. Do not create a new project, change the deployment mode, or replace the live deployment until the preview has been checked.

For a static Pages Git deployment, use the repository root as the output directory and leave the build command empty. Do not add Wrangler configuration or use the Workers `wrangler deploy` command for this static site.

## DNS and email protection

No DNS or email-record changes are required for a website release. Preserve all MX, SPF, DKIM, DMARC, email-forwarding and other owner-managed DNS records. Never copy secrets or forwarding targets into this repository.

## Release gate

A GitHub commit or preview URL is not proof that production is ready. Confirm the Persian copy, public contact, mobile layout, tool route, cache behavior and rollback source before promoting a release. Production deployment is a separate explicit step.
