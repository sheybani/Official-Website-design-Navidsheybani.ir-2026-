# navidsheybani.ir — backend foundation

**Release:** backend-0.1.1  
**Status:** database/auth/storage scaffolded; provider selection is not approved for production  
**Scope:** additive backend only. The existing frontend and Cloudflare deployment are unchanged.

## Provider eligibility gate — must be resolved first

Supabase's published Terms of Service contain sanctions-compliance restrictions covering the Customer and Authorized Users, including location, organization/residence, and access/use from comprehensively sanctioned jurisdictions. The terms explicitly include VPNs, proxies, and other means of concealing location, and permit suspension or termination.

- Do not use a Cloudflare Worker, reverse proxy, VPN, gateway, or other routing layer to conceal a restricted user's location or bypass a provider's terms.
- Choosing a European or other project region is a data-residency decision; it does not override account or user eligibility.
- If the project operator or an Authorized User falls within the terms' restricted categories, do not use Supabase Cloud for that use.
- Whether anonymous visitors to a public Supabase-backed site are treated as Authorized Users or otherwise constitute prohibited access should be confirmed directly with Supabase in writing before exposing the service to those visitors.
- This is a third-party provider constraint, not a decision to make the site or product regional. The application architecture should remain global and provider-portable.

Reference: https://supabase.com/terms

Until the eligibility question is resolved, treat the existing Supabase SQL as a PostgreSQL/Supabase candidate schema and migration reference only. Do not link or push it to a hosted Supabase project.

## Architecture intent

- Static frontend remains independently deployable.
- Backend services are accessed through a server-side API boundary; provider-specific SDKs should not spread across page components.
- Keep the data model, API contract, authentication provider, file storage and admin interface as replaceable modules.
- The .ir site remains Persian-first and independent from navid.win.
- Do not make public portfolio pages depend on a live database response for their basic rendering.

## Included modules

| Module | Initial backend support |
|---|---|
| Admin | Auth-linked profiles and an owner-assigned admin role |
| Content | Locale-aware Persian/English content records |
| Portfolio | Locale-aware project records |
| Tools | Separate site tools/resource catalogue |
| Shop | Product metadata and public preview path |
| Private fulfilment | Admin-only private asset paths and private storage bucket |
| Contact | Public insert-only intake; admin-only inbox |
| Storage | Public site media/previews; private product files |

The initial shop intentionally has no checkout, payment, orders, subscriptions, tax calculation, or automatic fulfilment. Products default to preview_only; manual requests can be enabled per approved product later.

## Local development and migration

The migration is currently written for PostgreSQL and includes Supabase-specific roles, Auth references and Row Level Security policies. It is not a provider-neutral SQL package yet.

Before choosing a production provider:

1. Compare managed and self-hosted options against the intended operator and audience locations, the provider's current terms, data-residency requirements, support model and export path.
2. Keep the existing schema as a reference. Separate portable tables and constraints from Supabase-specific Auth, storage and policy bindings.
3. Validate the selected provider's legally permitted use before provisioning production resources.
4. Test the chosen backend locally, including migrations, authentication, permissions, storage and backups.
5. Only then link or provision the production project and request explicit deployment approval.

Never paste database passwords, service-role/secret keys, personal access tokens, or provider access tokens into chat or Git. Use local secret storage or the provider's official secret manager.

## Frontend connection — later step

The current repository main branch is an older root-only static snapshot; its README describes en/ and fa/ directories that are absent from the actual tree. A newer .ir v2.5.0 package exists in the project Library, so reconcile the intended frontend source before adding client integration.

Do not bind page components directly to a provider SDK. Use a small typed API client against our own endpoint contract so the data provider can change without rewriting the frontend.

## Security notes

- Enforce authorization on the server and database, not just by hiding dashboard controls.
- Admin assignment is owner-only and is not exposed through public client grants.
- Public content queries return published records only.
- Contact submissions have bounded fields, an empty honeypot requirement, and no public read policy.
- Contact authorization checks are not a complete anti-abuse solution. Add server-side rate limiting and, if appropriate, a challenge/verification step before enabling a live form.
- Full product files belong in private storage; public previews must use a separate public path/bucket.
- Keep provider secrets out of browser code, Git, screenshots and public configuration.
- Maintain audit logs for privileged admin actions and a tested backup/restore procedure.

## Validation status

- Build brief JSON Schema Draft 2020-12: passed before implementation.
- Build brief instance validation: passed before implementation.
- Hosted migration application: not run; provider eligibility and selection are unresolved.
- Local database migration test: not run in this build environment.
- RLS integration tests: not run.
- Frontend integration: not run.
- Cloudflare deployment: not run.
