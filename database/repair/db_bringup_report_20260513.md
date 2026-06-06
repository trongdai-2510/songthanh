# Song Thanh DB Bring-Up Report - 2026-05-13

## Scope

Inspected the current project at `D:\WebSongThanh` and checked the local PostgreSQL database without running destructive migrations, destructive seeds, deletes, resets, or schema-changing SQL against the live DB.

## Confirmed Stack

- `api/`: NestJS 10 backend API, TypeScript, Knex, PostgreSQL (`pg`).
- `admin/`: standalone Next.js 15 admin frontend, React 19, Tailwind, TanStack Query.
- `frontend/`: public Next.js 15 website, React 19, Tailwind.
- `database/ddl/song_thanh_physical_schema_v2.sql`: physical schema baseline.
- No active `cms/` folder is present in this checkout; Strapi tables still exist in the inspected database as legacy residue/reference data.

## Environment Check

- Node.js: `v24.11.0`
- npm: `11.6.1` via `npm.cmd`
- Git: `2.52.0.windows.1`
- `npm` PowerShell shim is blocked by ExecutionPolicy, so commands were run with `npm.cmd`.
- `psql` was not found in `PATH`; DB checks used the project's installed `pg` client package.
- PostgreSQL port check:
  - `127.0.0.1:5432`: open
  - `127.0.0.1:5433`: closed
- PostgreSQL connection succeeded:
  - host: `127.0.0.1`
  - port: `5432`
  - database: `song_thanh_cms`
  - user: `postgres`
  - server: PostgreSQL 18.3

## Env Changes

Changed only `api/.env`:

- `DATABASE_PORT=5433` -> `DATABASE_PORT=5432`

Backup created before edit:

- `api/.env.backup-20260513-bringup`

No admin/frontend DB env was changed because neither frontend uses the database directly. Admin and frontend API clients default to `http://localhost:4000` / `http://127.0.0.1:4000` when `NEXT_PUBLIC_API_BASE_URL` or `API_BASE_URL` is not set.

## DB Metadata Summary

Full metadata export:

- `database/repair/db_metadata_20260513.json`

Summary:

- Schemas: `public`
- Tables: 95
- Columns: 909
- Constraints: 851
- Indexes: 282
- Triggers: 63
- Views: 0
- Sequences: 43
- User-defined PostgreSQL enum types: none found; status/decision fields follow `VARCHAR + CHECK`.
- Project functions present:
  - `st_set_updated_at`
  - `st_sync_status_on_soft_delete`
  - `st_sync_public_workflow_on_soft_delete`

Baseline DDL comparison:

- DDL tables expected: 46
- Missing DDL tables: none
- Missing DDL columns: `product_group.view_count`
- Extra DB tables: mainly legacy Strapi tables plus `knex_migrations` and standalone admin auth tables.

Selected `COUNT(*)` checks:

- `file_metadata`: 3250
- `file_usage`: 3641
- `company_info`: 1
- `menu`: 2
- `menu_item`: 12
- `product_category`: 32
- `product_group`: 395
- `product_variant`: 1563
- `variant_attribute`: 23539
- `product_image`: 3243
- `customer_profile`: 4
- `quote_request`: 7
- `quote_item`: 9
- `import_batch`: 1
- `raw_data`: 1563
- `pending_product_group`: 395
- `pending_variant`: 1563
- `import_mapping`: 1958

## Findings

### CRITICAL

None found for missing baseline tables. All 46 DDL baseline tables exist.

### HIGH

1. Missing `product_group.view_count`

- DB current state: `product_group` has no `view_count` column.
- Missing index: `idx_product_group_view_count`.
- Source of truth:
  - `database/ddl/song_thanh_physical_schema_v2.sql`
  - `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
  - `docs/api-contract.md`
  - `api/migrations/202605100001_add_public_product_group_view_count_and_mpe_brand.js`
- Code usage:
  - `api/src/modules/public/public.repository.ts`
    - sorts popular product groups by `coalesce(product_group.view_count, 0)`
    - increments `view_count` in public PDP view tracking
  - `api/src/modules/public/public.types.ts`
  - `frontend/lib/api/public-product-groups.ts`
- Risk:
  - Public product list/detail routes that touch popular sorting or view tracking can fail with `column product_group.view_count does not exist`.
- Suggested repair:
  - Apply the safe patch in `database/repair/repair_missing_db_objects_20260513.sql`.

### MEDIUM

1. `knex_migrations` is behind current repo migrations.

- DB has migrations through `202605080001_create_customer_profile.js`.
- Repo also has `202605100001_add_public_product_group_view_count_and_mpe_brand.js`.
- The current migration includes both safe schema work and data mutation that creates/activates MPE brand and updates product groups with null brand.
- Because the task forbids seed/overwrite-like data mutation, the migration was not run automatically.
- Suggested path:
  - First apply the safe SQL patch for `view_count`.
  - Review the data mutation part of `202605100001...` separately before running `knex migrate:latest`.

### LOW

1. Legacy Strapi tables remain in DB.

- Examples: `strapi_*`, `admin_users`, `admin_roles`, `up_users`, `files`, `upload_folders`.
- They are extra relative to `database/ddl/song_thanh_physical_schema_v2.sql`.
- No deletion recommended during bring-up. Current project stage explicitly treats Strapi as legacy/reference, and the task forbids destructive cleanup.

2. Multiple root lockfiles warning during Next build.

- `D:\WebSongThanh\package-lock.json` exists and Next selected it as workspace root.
- App lockfiles also exist in `admin/` and `frontend/`.
- Build still passed. This is a warning, not a runtime blocker.

## Safe Patch Created

- `database/repair/repair_missing_db_objects_20260513.sql`

Patch contents only:

- `ALTER TABLE ... ADD COLUMN IF NOT EXISTS view_count INTEGER NOT NULL DEFAULT 0`
- guarded `CHECK (view_count >= 0)`
- `CREATE INDEX IF NOT EXISTS idx_product_group_view_count`

The patch was not executed.

Suggested command to apply manually after review:

```powershell
psql -h 127.0.0.1 -p 5432 -U postgres -d song_thanh_cms -f database\repair\repair_missing_db_objects_20260513.sql
```

If `psql` is not in `PATH`, use pgAdmin/another PostgreSQL client, or add PostgreSQL client tools to `PATH`.

## Commands Run

Dependency install:

- `api`: `npm.cmd install` - passed, 0 vulnerabilities.
- `admin`: `npm.cmd install` - passed, 0 vulnerabilities, cleanup warnings for optional old `node_modules` folders.
- `frontend`: `npm.cmd install` - passed, 0 vulnerabilities, cleanup warnings for optional old `node_modules` folders.

Checks:

- `api`: `npm.cmd run typecheck` - passed.
- `admin`: `npm.cmd run typecheck` - passed.
- `frontend`: `npm.cmd run typecheck` - passed.
- `api`: `npm.cmd run build` - passed.
- `admin`: `npm.cmd run build` - passed.
- `frontend`: `npm.cmd run build` - passed.
- `api`: `npm.cmd run db:check` - passed.
- `api`: `npm.cmd run test:import` - passed as documentation-only map; integration execution skipped because `IMPORT_REGRESSION_WORKBOOK` is not set.

Notes:

- Initial API build failed under the previous sandbox with `EPERM` unlinking `api/dist/app.module.d.ts`; rerun after continuation passed.
- Initial admin/frontend builds were interrupted and left background Next build processes; those build processes were stopped before clean rerun.

## Dev Run Commands

Open three terminals:

```powershell
cd D:\WebSongThanh\api
npm.cmd run dev
```

```powershell
cd D:\WebSongThanh\admin
npm.cmd run dev
```

```powershell
cd D:\WebSongThanh\frontend
npm.cmd run dev
```

Expected local URLs:

- API: `http://localhost:4000`
- Admin: `http://localhost:3001`
- Public frontend: `http://localhost:3000`

Important:

- Apply or otherwise address `product_group.view_count` before relying on public product popularity/view tracking routes.
- Full API server startup may synchronize admin permission seed data through `AdminPermissionBootstrapService`; this report did not run the long-lived API server to avoid unreviewed DB writes.
