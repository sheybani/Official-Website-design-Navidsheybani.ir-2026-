# Cloudflare Pages — Portfolio deployment guide

This is a static website for **Cloudflare Pages Direct Upload**. It needs no build process, Worker runtime, Wrangler config, web server, database, or origin pool. The release ZIP has `index.html` at its root and intentionally contains no `wrangler.toml`, `wrangler.json`, or `wrangler.jsonc`.

## 1. Preview first

1. Extract the ZIP into a folder such as `portfolio-cloudflare`.
2. Double-click `index.html` to open it directly in your browser (or use the VS Code **Live Server** extension / Cloudflare Pages Preview URL—no Python or Node server required).
3. Test the English and Persian routes, the language switch, the mobile layout, and the contact links.

## 2. Choose how to upload

**Option A — Direct Upload (quickest for a one-off release):**

1. Sign in at https://dash.cloudflare.com/.
2. Open **Workers & Pages → Create application → Get started → Drag and drop your files**.
3. Name the project `navid-portfolio-v1`.
4. Drag the ZIP file itself into the upload area (or extract it and drag the folder contents). The archive is arranged with `index.html` at its root.
5. Select **Deploy site** and test the generated `*.pages.dev` URL.

If Cloudflare again says the project requires a build process or detects Wrangler configuration, do not use that upload screen for this archive: confirm you are in **Pages → Direct Upload → Drag and drop**, and check that you are uploading the new `navid-portfolio-v1.2.1-pages-github-ready.zip` rather than an older ZIP. This release has no Wrangler configuration or build output directory.

Important: Cloudflare says a Direct Upload project cannot later be switched to Git integration. If you want automatic deploys on every Git push, use Option B from the beginning.

**Option B — Git integration (recommended if we will keep editing V1):**

1. Create a GitHub or GitLab repository, for example `navid-portfolio-v1`.
2. Put the extracted contents of this ZIP at the repository root (so `index.html` is at the root, not inside an extra nested folder). Commit and push.
3. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git** and authorize/select the repository.
4. This is a static HTML project: leave the build command blank and set the build output directory to `.` if the UI requires it. Do not add a Wrangler configuration file.
5. Deploy. Future pushes to the production branch will publish updates automatically.

## 3. Add the .ir domain to Cloudflare DNS

This package uses `navidsheybani.ir` as the intended domain based on the project context. Confirm that you own/control it and that it is renewed. If you use a different `.ir` domain, replace the canonical/alternate URLs in both HTML files and `sitemap.xml` before launch.

1. In Cloudflare, choose **Add a site** and enter `navidsheybani.ir`.
2. Select the Free plan unless you have a specific need for a paid feature.
3. Let Cloudflare scan existing DNS records. Review the imported zone carefully. Manually preserve every needed record, especially `MX`, `TXT`, SPF, DKIM, DMARC, mail hostnames, and any existing subdomains. Changing nameservers without recreating mail records can interrupt email.
4. Cloudflare will assign two authoritative nameservers for this domain. Copy the exact nameserver hostnames shown in your Cloudflare dashboard. Do not use sample hostnames from guides.
5. At the registrar or NIC.IR account that controls the `.ir` domain delegation, open the domain's nameserver / DNS delegation settings and replace the current nameservers with the two exact Cloudflare nameservers. Domain registration stays with the current registrar; only authoritative DNS hosting changes.
6. Check whether DNSSEC is active and whether a DS record is published at the registrar/registry. A stale DS record can prevent resolution after a nameserver change. Coordinate the DNSSEC change with the registrar and Cloudflare first; do not blindly delete or add DS records.
7. Wait until Cloudflare reports the zone as **Active**. If the registrar/NIC.IR rejects the assigned nameservers, stop and ask its support to confirm whether that exact Cloudflare pair can be delegated for your domain. I cannot verify the acceptance from this package alone.

## 4. Attach the domain to the Pages project

After the Pages project is deployed and the DNS zone is Active:

1. Open **Workers & Pages → navid-portfolio-v1 → Custom domains**.
2. Choose **Set up a custom domain** and enter `navidsheybani.ir`. Follow the activation prompt. For an apex domain, Cloudflare requires the domain to be an active zone on the same account and the nameservers to point to Cloudflare.
3. Add `www.navidsheybani.ir` separately under Custom domains if you want the `www` version too. Follow the CNAME setup Cloudflare provides.
4. Choose one canonical host (recommended: `https://navidsheybani.ir`) and redirect the other host to it.
5. Test `https://navidsheybani.ir/`, `/en/`, `/fa/`, and `www` if configured. Check mobile, page refreshes, fonts, and animations.

## 5. Edge caching, compression & avoiding redundant rules

This package is designed for zero-origin static edge delivery on Cloudflare Pages (no PHP server, Worker, or always-on backend):

- **Native Brotli / Gzip compression:** Cloudflare Pages automatically compresses HTML, CSS, JS, XML, and SVG responses with Brotli (or Gzip fallback) at the edge—do not pre-compress assets into `.br`/`.gz` files or add custom compression Workers.
- **HTML revalidation (`max-age=0, must-revalidate`):** `_headers` sets `Cache-Control: public, max-age=0, must-revalidate` on `/`, `/index.html`, `/en/`, `/en/index.html`, `/fa/`, and `/fa/index.html` so browsers and edge caches always revalidate HTML after a new deploy.
- **Long caching for versioned static assets (`max-age=31536000, immutable`):** All local CSS and JS references include a version query string (`?v=1.2.0`), and `_headers` serves `/assets/*` with `Cache-Control: public, max-age=31536000, immutable`. When updating CSS or JS in future releases, bump `?v=...` in the HTML files.
- **Avoid redundant Cloudflare Cache Rules:** Do **not** create custom Cache Rules or Page Rules ("Cache Everything") in the Cloudflare dashboard for this site. Cloudflare Pages already honors `_headers` natively, and adding overlapping Cache Rules can override `must-revalidate` on HTML or cause stale deployments.

## 6. Baseline safety and traffic controls

- Keep **Always Use HTTPS** enabled.
- Use Cloudflare-managed WAF protections available on your plan. Start with managed rules and review Security Events before adding aggressive blocks.
- Start bot controls cautiously and monitor false positives.
- Do not rate-limit normal static page views. Add rate limits only if you later add dynamic endpoints such as an API, login, or form handler.
- Preserve DNSSEC continuity and enable it only after the nameserver setup is stable and the registrar supports the correct DS update process.
- Keep mail-related DNS records unchanged unless you are deliberately migrating email.

## Traffic-balancing note

For this portfolio, Cloudflare Pages already distributes static assets at the edge. A separate Cloudflare Load Balancer is unnecessary. Use origin pools and health checks only if the site later depends on multiple dynamic origins that actually need traffic steering.

## Production-hardening note

The design currently uses external CDNs for Tailwind Play CDN, Three.js, GSAP, ScrollTrigger, and Google Fonts. `_headers` permits the current dependencies. For a stricter production pass, compile Tailwind at build time, vendor pinned libraries and fonts where licensing allows, remove the browser-side Tailwind runtime, then tighten the Content Security Policy and test every interaction again.

## Official Cloudflare references

- Pages Direct Upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Pages custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Pages overview: https://developers.cloudflare.com/pages/
- Add a domain / DNS onboarding: https://developers.cloudflare.com/dns/get-started/
- Full DNS setup and nameservers: https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- Nameserver changes: https://developers.cloudflare.com/dns/nameservers/update-nameservers/
- DNSSEC: https://developers.cloudflare.com/dns/dnssec/


## If you prefer the Wrangler CLI

This is a **Pages** project, so the Pages command is `npx wrangler pages deploy <DIRECTORY> --project-name=navid-portfolio-v1` (for this archive, deploy the extracted project directory). The ZIP itself is not accepted by the Wrangler CLI; use the extracted directory. `wrangler deploy` is the Workers deployment command and is not the command for this Pages Direct Upload package.

## Scroll stability / geometry notes

The story chapters and career cards use native document flow. ScrollTrigger only observes sections and animates reveal states; it does not pin sections or create multi-thousand-pixel scroll tracks. The page wrapper is not skewed during scroll. The ambient Three.js objects are triangular meshes around a Valknut-inspired central emblem.


## GitHub publication gate

Follow `GITHUB-SAFETY-POLICY.md`, `SECURITY.md`, and `AGENTS.md` before committing or publishing. A successful Git push is not proof of deployment. Keep the existing production deployment available until the complete source tree is restored, the Git-connected preview is checked, and all language routes and assets pass review.
