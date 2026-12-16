# Supabase RLS verification plan

Run these checks against a disposable local Supabase database first, then repeat against the hosted project before enabling frontend writes.

## Test identities

- Anonymous request using the publishable key with no user session.
- Authenticated non-admin test account.
- Owner/admin account after the manual role bootstrap.

## Expected access matrix

| Test | Anonymous | Signed-in non-admin | Admin |
|---|---:|---:|---:|
| Read published content/projects/tools/products | Allow | Allow | Allow |
| Read draft/archived records | Deny | Deny | Allow |
| Create/update/delete content, projects, tools, products | Deny | Deny | Allow |
| Read own profile | N/A | Allow | Allow |
| Read another user's profile | N/A | Deny | Allow |
| Read own role row | N/A | Allow | Allow |
| Insert/update/delete role rows through API | Deny | Deny | Deny (manual SQL only) |
| Submit valid contact message | Allow | Allow | Allow |
| Read contact inbox | Deny | Deny | Allow |
| Read private product asset metadata/files | Deny | Deny | Allow |
| Read public preview/site media | Allow | Allow | Allow |
| Upload/delete storage objects | Deny | Deny | Allow |

## Negative and boundary tests

1. Submit a contact message with an empty name, malformed email, short message, oversized message, non-empty honeypot, or non-new status. Each must be rejected.
2. Attempt to select contact_messages with the anon key. It must return no accessible rows / a permission error.
3. Attempt to insert a user_roles row through the authenticated API, including for the current user. It must fail.
4. Attempt to fetch an object from the private product-files bucket without an authenticated admin session. It must fail.
5. Attempt to query a draft product with the anon key. It must not be returned.
6. Verify a new Auth user receives exactly one profiles row and no admin role.

## Release gate

Do not connect the live contact form or admin UI until the relevant tests pass. Add server-side rate limiting and an abuse challenge before exposing anonymous contact intake to production traffic. Test dashboard, Auth, REST and Storage from an Iranian network before treating Supabase as an essential dependency.
