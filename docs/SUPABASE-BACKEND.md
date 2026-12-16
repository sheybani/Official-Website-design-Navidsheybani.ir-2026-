# navidsheybani.ir — Supabase backend foundation

**Release:** backend-0.1.0  
**Status:** scaffolded; not connected to a hosted Supabase project  
**Scope:** additive backend only. The existing frontend and Cloudflare deployment are unchanged.

## Architecture

- Static frontend remains on Cloudflare Pages.
- Supabase provides PostgreSQL, Auth, Storage, and later Edge Functions.
- The frontend may use only the project URL and publishable key. These are public client configuration, not secrets.
- The service-role/secret key, database password, and Supabase access token must never enter browser code, Git, screenshots, or chat.
- The .ir site remains Persian-first and independent from navid.win.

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

## Local setup (when at your desktop)

1. Install the Supabase CLI using the official installation method for your operating system.
2. In this repository, run `supabase start` to start the local development stack.
3. Run `supabase db reset` to apply the migration to the local database and verify the clean setup.
4. Create or select the hosted Supabase project in your account.
5. Authenticate with the Supabase CLI locally, then link the repository using the hosted project's reference:

       supabase login
       supabase link --project-ref YOUR_PROJECT_REF

6. Review the target project and migration, then apply it:

       supabase db push

Do not paste your database password or access token into chat. Enter credentials only into the local CLI prompt or official dashboard.

## Create the first admin safely

1. Keep public sign-ups disabled for this admin-only phase. Create or invite your own account from the Supabase dashboard, then verify the email if confirmation is enabled.
2. In the Supabase SQL Editor, run the following after replacing the email with your own verified account email:

       insert into public.user_roles (user_id, role)
       select id, 'admin'::public.app_role
       from auth.users
       where lower(email) = lower('YOUR-VERIFIED-EMAIL')
       on conflict (user_id, role) do nothing;

3. Confirm exactly one row was inserted. Never expose a public admin-registration route. No admin is auto-created by this migration.

## Frontend connection — later step

The current repository main branch is an older root-only static snapshot; its README describes en/ and fa/ directories that are absent from the actual tree. A newer .ir v2.5.0 package exists in the project Library, so reconcile the intended frontend source before adding client integration.

When the correct frontend source is restored, use only:
- Supabase project URL
- Supabase publishable key

For a no-build static site, these values can be included in a small public runtime config file or provided through an approved Cloudflare Worker. Do not assume Cloudflare Pages build-time environment variables are injected into static HTML automatically.

## Security notes

- RLS is enabled on every application table.
- Admin assignment is owner-only and is not exposed through client grants.
- The role helper is SECURITY DEFINER, has an empty fixed search path, and accepts no arbitrary user ID.
- Public content queries return published records only.
- Contact submissions have bounded fields, an empty honeypot requirement, and no public read policy.
- Contact RLS validation is not a complete anti-abuse solution. Before enabling the live form, add server-side rate limiting and, if appropriate, a challenge/verification step through an Edge Function or Cloudflare Worker.
- Private product file paths are stored in an admin-only table. Full files belong in the private product-files bucket; do not use public URLs for them.
- Public preview files belong in product-previews.

## Iran connectivity check

Before depending on Supabase for essential visitor-facing functions, test dashboard, Auth, REST, and Storage connectivity from the networks that matter, including an Iranian connection. Keep the static portfolio usable if the backend is unreachable; avoid making the whole site depend on a live database response.

## Validation status

- Build brief JSON Schema Draft 2020-12: passed before implementation.
- Build brief instance validation: passed before implementation.
- Hosted migration application: not run (project not yet selected).
- Local Supabase migration test: not run (CLI/runtime not available in this build environment).
- RLS integration tests: not run.
- Frontend integration: not run.
- Cloudflare deployment: not run.
