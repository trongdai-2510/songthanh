# API Integration Review

## 1. Executive Summary

Review date: 2026-04-25.

The standalone `api/` runtime is wired with the expected modules after the Strapi-to-API port. Build, typecheck, migration, seed, import regression case-map, and Super Admin smoke routes pass locally. All `/song-thanh/**` controllers are guarded by `AuthGuard` and `PermissionGuard`; health routes and auth login/refresh/logout remain intentionally public or refresh-token based.

Admin frontend development can start against the current API with known limitations: fixture-backed import regression still needs a QA workbook, legacy integer actor fields are not mapped to UUID admin users, and some actor/assignee display labels return `null`.

## 2. Module Inventory

| Module | Folder path | Routes implemented | Permissions used | Tables touched | Build status | Verification status | Known limitations |
|---|---|---|---|---|---|---|---|
| health | `api/src/modules/health` | `GET /health`, `GET /health/db` | none | DB connection check only | PASS | PASS | Public health endpoints. |
| auth | `api/src/modules/auth` | `POST /auth/login`, `POST /auth/logout`, `POST /auth/refresh`, `GET /auth/me`, `POST /auth/change-password` | access-token guard on me/change-password | `admin_user`, `admin_refresh_session`, role/permission join tables | PASS | PASS | Refresh token rotation is not implemented. |
| admin-permission | `api/src/modules/admin-permission` | no HTTP routes | seed list | `admin_role`, `admin_permission`, relation tables | PASS | PASS | Non-super-admin role matrix remains minimal. |
| file | `api/src/modules/file` | file metadata and usage read/create/archive/restore | `file.*` | `file_metadata`, `file_usage` | PASS | PASS | No binary upload or storage adapter. |
| product-category | `api/src/modules/product-category` | category CRUD/archive/restore | `product_category.*` | `product_category`, `product_group`, `file_metadata`, `file_usage` | PASS | PASS | Actor fields left null. |
| brand | `api/src/modules/brand` | brand CRUD/archive/restore | `brand.*` | `brand`, `product_group`, `file_metadata`, `file_usage` | PASS | PASS | Actor fields left null. |
| product-group | `api/src/modules/product-group` | group CRUD/archive/restore | `product_group.*` | `product_group`, `product_category`, `brand`, `file_metadata`, `file_usage`, `product_variant` | PASS | PASS | No specs/gallery/admin UI. |
| product-variant | `api/src/modules/product-variant` | variant CRUD/archive/restore | `product_variant.*` | `product_variant`, `product_group` | PASS | PASS | No stock/cart/checkout/payment. |
| technical-document | `api/src/modules/technical-document` | document CRUD/archive/restore | `technical_document.*` | `technical_document`, `product_group`, `file_metadata`, `file_usage` | PASS | PASS | No binary download/signed URL. |
| service | `api/src/modules/service` | service CRUD/archive/restore and product group relation attach/detach/restore | `service.*`, `service_product_group.update` | `service`, `service_product_group`, `product_group`, `file_metadata`, `file_usage` | PASS | PASS | Public rendering not implemented. |
| project | `api/src/modules/project` | project CRUD/archive/restore and product group relation attach/detach/restore | `project.*`, `project_product_group.update` | `project`, `project_product_group`, `product_group`, `file_metadata`, `file_usage` | PASS | PASS | Public rendering not implemented. |
| contact | `api/src/modules/contact` | list/detail/status/assignee/internal notes | `contact.*`, `contact_note.create` | `contact_request`, `contact_internal_note` | PASS | PASS | `assigned_to` and `added_by` are legacy integer fields; labels return null. |
| quote | `api/src/modules/quote` | list/detail/status/assignee/internal notes | `quote.*`, `quote_note.create` | `quote_request`, `quote_item`, `quote_internal_note` | PASS | PASS | Quote items are read-only; actor labels return null. |
| website-settings | `api/src/modules/website-settings` | singleton settings and social links | `website_settings.*`, `website_settings_social_link.*` | `company_info`, `company_social_link`, `file_metadata`, `file_usage` | PASS | PASS | Public config rendering not implemented. |
| menu | `api/src/modules/menu` | menu CRUD/archive/restore and menu item create/update/reorder/archive/restore | `menu.*`, `menu_item.*` | `menu`, `menu_item` | PASS | PASS | Public menu renderer not implemented. |
| page-content | `api/src/modules/page-content` | page content CRUD/archive/restore | `page_content.*` | `page_content`, `file_metadata`, `file_usage` | PASS | PASS | No page builder or preview token. |
| banner | `api/src/modules/banner` | banner CRUD/archive/restore | `banner.*` | `banner`, `file_metadata`, `file_usage` | PASS | PASS | No carousel renderer or analytics. |
| redirect | `api/src/modules/redirect` | redirect CRUD/archive/restore | `redirect.*` | `redirect_rule` | PASS | PASS | No public redirect execution. |
| audit-log | `api/src/modules/audit-log` | list/detail | `audit_log.read` | `audit_log` | PASS | PASS | Read-only; no writer/export/rollback. |
| import-workspace | `api/src/modules/import-workspace` | read model plus intake/bootstrap/review/resolve/apply | `import.*` | import tables, `file_metadata`, taxonomy/product tables | PASS | PASS | Full fixture-backed regression needs `IMPORT_REGRESSION_WORKBOOK`. |

## 3. Route Inventory

Public or auth routes:
- `GET /health`
- `GET /health/db`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh`
- `GET /auth/me`
- `POST /auth/change-password`

Business route groups under `/song-thanh/**`:
- File: `GET/POST /files`, `GET /files/:id`, `GET /files/:id/usages`, `GET /file-usages/:usageId`, `POST /files/:id/archive`, `POST /files/:id/restore`
- Product Category: `GET/POST /product-categories`, `GET/PUT /product-categories/:id`, archive/restore
- Brand: `GET/POST /brands`, `GET/PUT /brands/:id`, archive/restore
- Product Group: `GET/POST /product-groups`, `GET/PUT /product-groups/:id`, archive/restore
- Product Variant: `GET/POST /product-variants`, `GET/PUT /product-variants/:id`, archive/restore
- Technical Document: `GET/POST /technical-documents`, `GET/PUT /technical-documents/:id`, archive/restore
- Service: `GET/POST /services`, `GET/PUT /services/:id`, archive/restore, product group attach/detach/restore
- Project: `GET/POST /projects`, `GET/PUT /projects/:id`, archive/restore, product group attach/detach/restore
- Contact: `GET /contacts`, `GET /contacts/:id`, `PUT /contacts/:id/status`, `PUT /contacts/:id/assignee`, `POST /contacts/:id/internal-notes`
- Quote: `GET /quotes`, `GET /quotes/:id`, `PUT /quotes/:id/status`, `PUT /quotes/:id/assignee`, `POST /quotes/:id/internal-notes`
- Website Settings: `GET/PUT /website-settings`, social link list/create/update/archive/restore
- Menu: menu list/create/detail/update/archive/restore; menu item create/update/reorder/archive/restore
- Page Content: `GET/POST /page-contents`, `GET/PUT /page-contents/:id`, archive/restore
- Banner: `GET/POST /banners`, `GET/PUT /banners/:id`, archive/restore
- Redirect: `GET/POST /redirects`, `GET/PUT /redirects/:id`, archive/restore
- Audit Log: `GET /audit-logs`, `GET /audit-logs/:id`
- Import Workspace: batch list/detail, pending groups, pending variants, conflicts, readiness, intake, taxonomy baseline bootstrap, review transition, conflict resolve, apply

Route review result: all business route controllers use `@UseGuards(AuthGuard, PermissionGuard)` and method-level `@RequirePermissions(...)`. No duplicate route was found in the controller inventory.

## 4. Permission Inventory

Permission sources compared:
- `@RequirePermissions(...)` decorators in `api/src/**`
- `api/src/modules/admin-permission/permission-seed.ts`
- `api/seeds/202604250001_admin_auth_seed.js`
- `api/README.md`

Result:
- No decorator permission is missing from either seed source.
- No `admin::song-thanh.*` permission UID exists in `api/src/**`.
- Naming uses `domain.action` or `domain.sub_action`.
- Import permissions are present: `import.read`, `import.intake`, `import.taxonomy_bootstrap`, `import.review`, `import.conflict_resolve`, `import.apply`.

## 5. Auth / Guard Review

- `AuthGuard` validates Bearer access tokens, loads the active user from DB, rejects inactive/locked users, and attaches current user context.
- `PermissionGuard` checks all required permissions from the current DB-loaded user permissions.
- Access token expiry is configured as 15 minutes.
- Refresh sessions store HMAC-SHA256 hashes, not raw refresh tokens.
- Logout revokes refresh sessions by token hash.
- Change password verifies current password, hashes the new password, and revokes existing sessions.
- `super_admin` is assigned all seeded permissions idempotently.
- Smoke check confirmed unauthenticated protected route returns 401.
- Missing-permission 403 was not executed because no low-permission test admin user is provisioned.

## 6. Response / Error Contract Review

- `ApiResponseInterceptor` wraps successful responses as `{ ok, data, meta }`.
- `ApiErrorFilter` wraps errors as `{ ok: false, error: { code, message, details } }`.
- Production mode suppresses unexpected exception cause details.
- Smoke routes returned through the wrapper.
- Some legacy/import validation messages remain technical in English; this is documented as a non-blocking admin copy polish item.

## 7. Database / Migration / Seed Review

- `npm run migrate:latest`: PASS.
- `npm run seed:run`: PASS.
- Migration folder contains auth migration only.
- No business migrations exist under `api/migrations`.
- Permission seed is idempotent through conflict ignores.
- Existing Super Admin password is not overwritten by seed reruns.
- `.env.example` includes DB, JWT, and Super Admin seed keys.
- No baseline DDL file was modified by this review.

## 8. Cross-Module Dependency Review

- File usage sync is implemented for product category, brand, product group, technical document, service, project, website settings, page content, and banner.
- File archive is blocked when active `file_usage` exists.
- Product category archive checks active product group dependency.
- Brand archive checks active product group dependency.
- Product group references category and brand; product variant, technical document, service/project relations, quote items, and import apply reference product groups through schema-backed fields.
- Product variant is referenced by quote items and import apply.
- Restore behavior follows soft-delete reversal without hard delete.

Known limitation: not every actor label can be resolved because legacy actor columns are integer fields while new admin users use UUIDs.

## 9. Legacy Actor ID vs New UUID Auth Review

Fields reviewed: `created_by`, `updated_by`, `assigned_to`, `added_by`, `actor_id`, `uploaded_by`, `resolved_by`.

Findings:
- Content/product modules generally write `created_by`/`updated_by` as `null`.
- File/import upload fields `uploaded_by` are left `null`.
- Import conflict `resolved_by` is left `null`.
- Contact/Quote `assigned_to` and internal note `added_by` are legacy integer fields; labels currently return `null`.
- Audit log `actor_id` remains an integer filter/read field.

Decision: no UUID-to-integer actor mapping was invented. Admin frontend can use IDs and null labels for now, with future migration needed for actor display names and assignment lookup.

## 10. Import Pipeline Review

- All import read and mutation routes are registered.
- All import permissions are seeded.
- IMP-A read routes still pass smoke checks.
- Intake creates `import_batch`, `raw_data`, pending rows, and conflicts; it does not create official product rows.
- Taxonomy bootstrap uses exact active category name reuse and is idempotent.
- Review transition updates review state and does not apply.
- Conflict resolution updates conflict/resolution/pending price only; it does not update official product rows.
- Readiness is read-only.
- Apply runs in a Knex transaction, blocks not-ready batches, blocks applied batches, preserves pending rows, and writes mapping records.
- Price rules restrict modes to `public_price` and `contact_for_quote`; invalid public price requires safe resolution.
- `npm run test:import` runs the case map; fixture-backed execution is skipped until `IMPORT_REGRESSION_WORKBOOK` is provided.

## 11. Documentation Drift

Updated or confirmed:
- `api/README.md` already documents current route groups, permissions, import route limitations, and test command.
- `docs/migration/STRAPI_TO_API_PORTING_PLAN.md` records import mutation core status.
- `docs/migration/IMPORT_PIPELINE_PORT_AUDIT.md` records IMP-B through IMP-F implemented status.

No `docs/api-contract.md` change was required in this review.

## 12. Issues Found and Fixes Applied

No runtime code changes were required by this integration review.

Issues documented:
- Missing-permission 403 smoke test lacks a dedicated low-permission admin fixture.
- Full import regression requires a QA workbook fixture path.
- Legacy integer actor labels are unresolved under UUID auth.

Fixes applied:
- Created this integration review document.

## 13. Remaining Blockers

No blocker prevents starting standalone admin frontend development.

Non-blocking follow-ups:
- Add a low-permission test admin fixture for repeatable 403 checks.
- Provide `IMPORT_REGRESSION_WORKBOOK` for full import pipeline regression.
- Define future actor mapping/display strategy for legacy integer actor fields.

## 14. Admin Frontend Readiness Decision

Decision: READY.

Reason: all expected modules are wired, guarded, seeded, buildable, and smoke-verified with Super Admin. The remaining items are test fixture and actor-label limitations, not blockers for beginning admin frontend integration.
