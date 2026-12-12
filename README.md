# Navid Sheybani — Official Website

**Repository:** `sheybani/Official-Website-design-Navidsheybani.ir-2026-`  
**Prepared source release:** `v1.3.1` (not yet merged or deployed)  
**Website:** https://navidsheybani.ir

A bilingual static portfolio for Cloudflare Pages Direct Upload. No build step or Wrangler configuration is required. The root page is a language gateway; English and Persian are on separate routes.

## Project structure

```text
portfolio-cloudflare/
├── index.html                  # Bilingual gateway + animated preloader
├── en/index.html               # English portfolio
├── fa/index.html               # Fully pre-rendered Persian RTL portfolio
├── assets/css/                 # Intro, shared portfolio, RTL styles
├── assets/js/                  # Intro + Three.js / GSAP interactions
├── _headers                    # Security headers, HTML revalidation & immutable asset caching
├── _redirects                  # Short language routes
├── robots.txt                  # Search crawler policy
├── sitemap.xml                 # English / Persian alternate URLs
├── CLOUDFLARE-SETUP.md         # Deployment and .ir domain walkthrough
└── README.md
```

## Local preview

Extract the ZIP and double-click `index.html` in your browser (or open with VS Code Live Server / deploy directly to Cloudflare Pages—no Python or backend server needed). The landing page offers English and فارسی.

## What is included

- Professional work: applied AI, content strategy, technical SEO, web engineering, earlier client/employer projects, and education.
- Independent projects: TTG / n4vv1d, Navid Twin, Living Twin, Titan Triangle shelf concept, Mohtawa GFX, Moonrise, NowBahar, and the botanical journal.
- Experimental projects are explicitly marked as concept, exploratory, prototype planning, or in development.
- Persian content is translated directly in the page HTML; there is no partial runtime replacement script. Product names and technical identifiers remain in Latin script.
- The Persian hero tagline “در مقیاس بزرگ.” uses the same Vazirmatn family, weight, and non-italic treatment as the rest of the Persian hero heading.
- The site uses one native page scroller. The story and career timeline are normal-flow sections: there are no long ScrollTrigger pin scenes, no nested scroll panels, and no wrapper velocity skew. The decorative WebGL geometry uses triangular meshes and a Valknut-inspired mark in the ambient scene; the Fusion Core card uses a single clean upright triangle in both English and Persian.

## Before publishing

Confirm that `navidsheybani.ir` is the correct domain and that you control its registration and DNS. Review public contact details, project dates, client descriptions, and Persian copy. Follow `CLOUDFLARE-SETUP.md`.


## GitHub + Cloudflare Git integration

This repository is a static Cloudflare Pages site. In Cloudflare, create a **new** Pages project using **Connect to Git** and select this repository. Set the production branch to `main`, framework preset to `None`, build command to empty, and build output directory to `/` (the repository root). Do not add `wrangler.toml` or a build step for this static release. Keep the current Direct Upload deployment available until the Git-connected preview is verified.

The `.gitignore` excludes local environment files, Wrangler state, and dependency directories. Never commit API tokens, `.env` files, or Cloudflare credentials.

## GitHub publication and code safety

Before creating, editing, running, committing, or publishing code, read [GITHUB-SAFETY-POLICY.md](GITHUB-SAFETY-POLICY.md), [SECURITY.md](SECURITY.md), and [AGENTS.md](AGENTS.md). These rules apply across Navid-owned repositories, especially Python, automation, and security-research projects. Python and legitimate dual-use research are not prohibited by default; the key requirements are lawful purpose, authorized scope, safe defaults, transparent behavior, and compliance with GitHub's current policies. Never evade an account restriction or bypass a secret-protection block. For restricted accounts, use GitHub's official appeal process.

This branch is a policy update, not the complete 1.3.1 source restoration. Do not connect it to production Cloudflare Pages until the complete website source tree has been restored and reviewed.
