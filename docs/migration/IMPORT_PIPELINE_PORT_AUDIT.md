# Import Pipeline Port Audit

## 1. Current Legacy Location Map

### Intake

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Admin orchestration for workbook intake, staging, review, readiness, apply handoff, taxonomy bootstrap, and conflict resolution. | copy-with-edits | Business flow is useful, but Strapi service registry, `strapi.db.connection`, and Strapi admin actor IDs must be replaced. |
| `cms/src/import-admin-integration/controller.ts` | Strapi `ctx` HTTP wrapper, auth actor extraction, and error-to-status mapping. | rewrite-wrapper | Replace with NestJS controller, DTO validation, AuthGuard, PermissionGuard, and AppError mappings. |
| `cms/src/import-admin-integration/routes.ts` | Legacy route registration and Strapi action UID policy mapping. | rewrite-wrapper | Preserve route paths where compatible; replace Strapi UIDs with new API permission codes. |
| `cms/src/import-admin-integration/workbook.ts` | Local XLSX workbook parsing and row-range extraction. | copy-with-edits | Reuse parsing behavior, but isolate filesystem path handling and parser dependency in API service. |

### Raw Data Parsing

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | `parseRawContentObject`, workbook header normalization, `buildDerivedWorkbookRow`, price parsing, deterministic identifier planning. | copy-with-edits | Most helper logic is framework-neutral; DB lookups and transactions need repository adapters. |
| `cms/src/import-admin-integration/identifier-fallback.ts` | Deterministic fallback identifiers for missing group/variant external codes and SKU. | copy | Pure string normalization and deterministic ID generation. |
| `cms/src/import-staging/schema.ts` | Table/status constants for pending rows. | copy-with-edits | Keep enum strings aligned with physical schema. |

### Staging

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-foundation/service.ts` | Import batch creation/update/read helpers. | copy-with-edits | Replace Strapi connection with Knex repository. |
| `cms/src/import-foundation/schema.ts` | `import_batch`, `raw_data`, and status constants. | copy-with-edits | Keep values from `database/ddl/song_thanh_physical_schema_v2.sql`. |
| `cms/src/import-foundation/guardrails.ts` | Foundation validation and state guardrails. | copy-with-edits | Portable rules; replace thrown generic errors with AppError. |
| `cms/src/import-staging/service.ts` | Pending product group/variant creation and review status updates. | copy-with-edits | Reuse state transition rules; replace service registry and Knex source. |
| `cms/src/import-staging/guardrails.ts` | Pending row guardrails. | copy-with-edits | Preserve reserved `applied` status behavior. |

### Taxonomy Bootstrap

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/taxonomy-foundation/service.ts` | Category/brand dependency checks and exact-name category/brand resolution for import. | copy-with-edits | Reuse lookup semantics; replace Strapi registry with injected repositories. |
| `cms/src/taxonomy-foundation/schema.ts` | Taxonomy table constants. | copy-with-edits | Keep schema-backed names only. |
| `cms/src/taxonomy-foundation/guardrails.ts` | Taxonomy dependency guardrails. | copy-with-edits | Keep active/soft-delete checks. |
| `cms/src/import-admin-integration/service.ts` | Batch taxonomy baseline bootstrap from workbook category columns. | copy-with-edits | Preserve idempotency and exact-name reuse; rewrap transaction handling. |

### Conflict Detection

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Detects `invalid_public_price`, duplicate/reimport candidates, and creates conflict rows during intake. | copy-with-edits | Preserve classification and non-destructive behavior. |
| `cms/src/import-resolution-mapping/service.ts` | Conflict resolution and import mapping persistence. | copy-with-edits | Replace DB adapter and actor ID handling. |
| `cms/src/import-resolution-mapping/schema.ts` | `data_conflict`, `conflict_resolution`, and `import_mapping` constants. | copy-with-edits | Keep DDL status/decision strings. |
| `cms/src/import-resolution-mapping/guardrails.ts` | Conflict/mapping validation. | copy-with-edits | Convert errors to AppError codes. |

### Conflict Resolution

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Admin conflict resolution endpoint orchestration. | copy-with-edits | Keep decision semantics, but replace Strapi actor and transaction wrapper. |
| `cms/src/import-resolution-mapping/service.ts` | Creates `conflict_resolution`, updates `data_conflict`, and manages mapping decisions. | copy-with-edits | Repository boundary required. |

### Review Transition

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Parses `target_status`, pending row review updates, taxonomy category assignment, and readiness transition. | copy-with-edits | Preserve `validated`, `in_review`, and `ready_to_apply` allowed target statuses. |
| `cms/src/import-staging/service.ts` | Updates pending product group/variant statuses and reviewed timestamps. | copy-with-edits | Preserve reserved `applied` status restriction. |

### Readiness

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Admin readiness read model. | copy-with-edits | Uses apply validation source and exposes pass/failure summary. |
| `cms/src/import-apply/service.ts` | `validateImportBatchReadyForApply` and row eligibility checks. | copy-with-edits | Strong candidate for port with repository adapters and transaction controls. |
| `cms/src/import-apply/guardrails.ts` | Apply guardrails. | copy-with-edits | Preserve exact preconditions. |

### Apply

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-apply/service.ts` | Applies approved pending groups and variants to official `product_group` and `product_variant`; records `import_mapping`; writes `import_error_log` on failure. | copy-with-edits | Core logic is portable but DB operations must be repository-backed and transactional. |
| `cms/src/import-apply/schema.ts` | Apply constants and entity type names. | copy-with-edits | Keep entity type strings stable. |
| `cms/src/import-admin-integration/service.ts` | Admin apply wrapper. | rewrite-wrapper | Replace Strapi wrapper with NestJS route and permission guard. |

### Idempotency

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Remaps reimported rows from `import_mapping`, official identifiers, and deterministic fallback identifiers. | copy-with-edits | Critical logic; must be ported with tests before apply is enabled. |
| `cms/src/import-resolution-mapping/service.ts` | Stores mapping decisions and official IDs. | copy-with-edits | Keep mappings soft-delete aware. |
| `cms/src/import-admin-integration/identifier-fallback.ts` | Deterministic fallback identity helpers. | copy | Pure helper. |

### Price Rules

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/service.ts` | Parses workbook public price values, creates `invalid_public_price` conflicts, and backfills invalid rerun placeholders from official variant price. | copy-with-edits | Must preserve no-overwrite safety for valid existing prices. |
| `cms/src/import-apply/service.ts` | Validates pending variant price consistency before create/update apply. | copy-with-edits | Keep `public_price` and `contact_for_quote` only. |

### Routes / Controllers

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `cms/src/import-admin-integration/routes.ts` | Legacy Strapi routes and action UIDs. | rewrite-wrapper | Route inventory source; new API uses NestJS controller/module. |
| `cms/src/import-admin-integration/controller.ts` | Legacy Strapi HTTP boundary. | rewrite | Do not copy `ctx` handling. |

### Docs / Tests / Scripts

| Path | Purpose | Portability rating | Notes |
|---|---|---|---|
| `docs/api-contract.md` | Existing admin contract and route/action documentation. | reference | Do not edit in this audit. |
| `database/ddl/song_thanh_physical_schema_v2.sql` | Physical schema source for import tables. | reference | Do not edit. |
| `docs/migration/STRAPI_TO_API_PORTING_PLAN.md` | Overall Strapi-to-API migration plan. | reference | Tiny status note may link to this audit. |
| repository search for `TC-IMP`, `TC-IDEMP`, `TC-PRICE` | Test case IDs requested for preservation. | reference gap | No executable test files with these IDs were found in the repo search; preserve the cases as acceptance tests from documented/legacy behavior, without claiming pass status. |

## 2. Existing Legacy Route Inventory

| Method | Path | Legacy controller/service | Request shape | Response shape | Strapi action UID | New API permission recommendation | Port difficulty |
|---|---|---|---|---|---|---|---|
| POST | `/song-thanh/import-batches/intake` | `controller.intakeImportBatch` -> `intakeWorkbookForAdmin` | `{ source_workbook_path: string, batch_name?: string|null, notes?: string|null, row_ranges?: Array<{ start_row: number, end_row: number }> }`; `source_workbook_path` must be absolute `.xlsx`; row ranges start at row 2. | `{ batch, source_file, workbook, staging_summary, next_step: "review" }` | `admin::song-thanh.import.intake` | `import.intake` | high |
| GET | `/song-thanh/import-batches` | `controller.listImportBatches` -> admin service list | Query pagination/filter shape is legacy service-backed; confirm exact query DTO in Slice IMP-A. | Paginated import batch read model. | `admin::song-thanh.import.read` | `import.read` | medium |
| GET | `/song-thanh/import-batches/:id` | `controller.getImportBatchDetail` -> admin service detail | `id` UUID path param. | Import batch detail with summary counts. | `admin::song-thanh.import.read` | `import.read` | medium |
| GET | `/song-thanh/import-batches/:id/pending-product-groups` | `controller.listPendingProductGroups` -> admin service list | `id` UUID path param plus pagination/filter query from legacy service. | Paginated pending product group rows. | `admin::song-thanh.import.read` | `import.read` | medium |
| GET | `/song-thanh/import-batches/:id/pending-variants` | `controller.listPendingVariants` -> admin service list | `id` UUID path param plus pagination/filter query from legacy service. | Paginated pending variant rows with deterministic identifier preview fallback. | `admin::song-thanh.import.read` | `import.read` | medium |
| GET | `/song-thanh/import-batches/:id/conflicts` | `controller.listConflicts` -> admin service list | `id` UUID path param plus pagination/filter query from legacy service. | Paginated conflict rows, including resolution/mapping summary where available. | `admin::song-thanh.import.read` | `import.read` | medium |
| GET | `/song-thanh/import-batches/:id/readiness` | `controller.getImportBatchReadiness` -> `getImportBatchReadinessForAdmin` -> `validateImportBatchReadyForApply` | `id` UUID path param. | `{ batch_id, batch_status, required_batch_status, validation: { source, passes_current_apply_checks, failure_message, summary } }` | `admin::song-thanh.import.read` | `import.read` | medium |
| POST | `/song-thanh/import-batches/:id/taxonomy-baseline-bootstrap` | `controller.bootstrapImportBatchTaxonomyBaseline` -> `bootstrapTaxonomyBaselineForImportBatchFromAdmin` | `id` UUID path param; no confirmed body in legacy route. | Taxonomy bootstrap result with reused/created official product categories and row updates. | `admin::song-thanh.import.taxonomy-bootstrap` | `import.taxonomy_bootstrap` | high |
| POST | `/song-thanh/import-batches/:id/review-transition` | `controller.reviewTransitionImportBatch` -> `reviewTransitionImportBatchFromAdmin` | `{ target_status?: "validated"|"in_review"|"ready_to_apply", pending_product_groups?: Array<{ id, status?, category_id?, review_note? }>, pending_variants?: Array<{ id, status?, review_note? }> }` | `{ batch_id, previous_status, next_status, review_updates, readiness }` | `admin::song-thanh.import.review-transition` | `import.review` | high |
| POST | `/song-thanh/import-conflicts/:id/resolve` | `controller.resolveImportConflict` -> `resolveImportConflictFromAdmin` | Conflict decision payload from legacy resolution mapping service; exact DTO should be rechecked in IMP-A before implementation. | Resolved conflict and resolution/mapping result. | `admin::song-thanh.import.resolve` | `import.conflict_resolve` | high |
| POST | `/song-thanh/import-batches/:id/apply` | `controller.applyImportBatch` -> `applyImportBatchFromAdmin` -> `applyImportBatch` | `id` UUID path param; no body required by legacy apply wrapper. | `{ batch_id, applied: true, summary }` | `admin::song-thanh.import.apply` | `import.apply` | high |

Compatibility note: the confirmed legacy taxonomy route is `/song-thanh/import-batches/:id/taxonomy-baseline-bootstrap`. Do not silently rename it to `/taxonomy-bootstrap` during the API port.

## 3. Existing Database Table Map

| Table | Purpose | Primary key | Important fields | Status fields | Relationships | Used by flow | Port risk |
|---|---|---|---|---|---|---|---|
| `import_batch` | Top-level import batch and lifecycle state. | `id uuid` | `batch_name`, `source_file_name`, `source_file_id`, `uploaded_by`, `total_rows`, `error_count`, `conflict_count`, `notes`, timestamps. | `status`: `created`, `validated`, `in_review`, `ready_to_apply`, `applied`, `cancelled`; `deleted_at`. | `source_file_id` -> `file_metadata`; child rows in raw/staging/conflict/mapping/error tables. | intake, list/detail, taxonomy bootstrap, review, readiness, apply. | high: status transitions and applied idempotency must be exact. |
| `raw_data` | Original workbook rows as JSON. | `id uuid` | `import_batch_id`, `row_number`, `external_code`, `raw_content`, timestamps. | `status`: `new`, `parsed`, `error`, `ignored`; `deleted_at`. | `import_batch_id` -> `import_batch`. | intake, raw parsing, staging, error trace. | medium: raw JSON shape must stay stable. |
| `pending_product_group` | Staged product group records before official apply. | `id uuid` | `import_batch_id`, `external_code`, `product_name`, `category_name`, `brand_name`, `short_description`, `conflict_id`, `mapped_official_id`, `review_note`, timestamps. | `status`: `pending_review`, `approved`, `rejected`, `applied`; `deleted_at`. | `import_batch_id`; optional `conflict_id`; optional `mapped_official_id` -> `product_group`. | staging, taxonomy review, readiness, apply. | high: official identity and category mapping are sensitive. |
| `pending_variant` | Staged product variant records before official apply. | `id uuid` | `import_batch_id`, `pending_product_group_id`, `external_code`, `sku`, `model_code`, `variant_name`, `public_price_mode`, `public_price_amount`, `conflict_id`, `mapped_official_id`, timestamps. | `status`: `pending_review`, `approved`, `rejected`, `applied`; `deleted_at`. | `pending_product_group_id`; optional `conflict_id`; optional `mapped_official_id` -> `product_variant`. | staging, price rules, readiness, apply. | high: price safety and parent handoff must be preserved. |
| `data_conflict` | Conflict records needing admin decision. | `id uuid` | `import_batch_id`, `entity_type`, `entity_id`, `conflict_type`, `existing_data`, `incoming_data`, timestamps. | `status`: `open`, `resolved`, `skipped`; `deleted_at`. | `import_batch_id` -> `import_batch`. | conflict detection, conflict list, resolution, readiness. | high: unsafe conflict decisions can corrupt official data. |
| `conflict_resolution` | Resolution history for data conflicts. | `id uuid` | `conflict_id`, `decision`, `note`, `resolved_by`, `resolved_at`, timestamps. | `deleted_at`. | `conflict_id` -> `data_conflict`; `resolved_by` is legacy integer actor reference. | conflict resolution, audit/read model. | medium: actor type changes from Strapi integer to new API user UUID need handling. |
| `import_mapping` | Idempotency and official row mapping. | `id uuid` | `import_batch_id`, `external_code`, `entity_type`, `official_id`, `decision`, timestamps. | `deleted_at`; decision values `created_new`, `updated_existing`, `merged`, `skipped`. | `import_batch_id` -> `import_batch`; `official_id` is text to official entity. | reimport, apply, review transition sync. | high: mistakes create duplicate official product rows. |
| `import_error_log` | Apply/intake error trace. | `id uuid` | `import_batch_id`, `raw_data_id`, `error_code`, `error_message`, `severity`, timestamps. | `deleted_at`; severity values `low`, `medium`, `high`, `critical`. | `import_batch_id`; optional `raw_data_id`. | failed intake/apply diagnostics. | medium: must not hide failed apply reasons. |
| `product_category` | Official taxonomy target. | `id uuid` | `name`, `slug`, `parent_id`, `status`, timestamps. | `status`; `deleted_at`. | Self parent; referenced by `product_group`. | taxonomy bootstrap, review transition, apply validation. | medium: exact-name reuse and hierarchy must be idempotent. |
| `brand` | Official brand target. | `id uuid` | `name`, `slug`, `status`, timestamps. | `status`; `deleted_at`. | Referenced by `product_group`. | staging/apply brand resolution if present. | medium. |
| `product_group` | Official product group target. | `id uuid` | `name`, `slug`, `category_id`, `brand_id`, descriptions, workflow/status fields. | `status`, `review_status`, `publish_status`, `deleted_at`. | `category_id`, `brand_id`, variants. | apply official create/update. | high: product group vs variant separation must be preserved. |
| `product_variant` | Official product variant target. | `id uuid` | `product_group_id`, `variant_name`, `sku`, `external_code`, `model_code`, `public_price_mode`, `public_price_amount`, workflow/status fields. | `status`, `review_status`, `publish_status`, `deleted_at`. | `product_group_id` -> `product_group`. | apply official create/update, price safety. | high: no stock/ecommerce fields; price branch only. |
| `file_metadata` | Source workbook file metadata. | `id uuid` | `original_name`, `stored_name`, `mime_type`, `file_size`, `storage_provider`, `storage_key`, `public_url`, `status`. | `status`; `deleted_at`. | `import_batch.source_file_id`. | intake source workbook reference. | medium: API port must not add binary upload here. |
| `audit_log` | Possible future audit trace. | `id uuid` | Schema-backed audit fields only. | none beyond table schema. | Actor/entity references by stored fields. | not written by import slice yet. | low for port audit; writer instrumentation is out of scope. |

## 4. Existing Service / Function Map

| Name | File path | Purpose | Inputs | Outputs | Side effects | DB tables touched | Depends on Strapi? | Depends on filesystem? | Depends on Excel parser? | Portability rating |
|---|---|---|---|---|---|---|---|---|---|---|
| `intakeWorkbookForAdmin` | `cms/src/import-admin-integration/service.ts` | Admin intake orchestration from local workbook to batch/raw/staging/conflicts. | `actorId`, `{ source_workbook_path, batch_name, notes, row_ranges }`, optional DB. | Intake result with batch, source file, workbook summary, staging summary. | Creates/reuses file metadata; creates import batch, raw rows, pending rows, conflicts, mappings. | `file_metadata`, `import_batch`, `raw_data`, `pending_product_group`, `pending_variant`, `data_conflict`, `import_mapping`. | yes | yes | yes | copy-with-edits |
| `parseLocalWorkbook` | `cms/src/import-admin-integration/workbook.ts` | Parse `.xlsx` workbook and optional row ranges into normalized row objects. | Absolute workbook path, row ranges. | Workbook rows and parse metadata. | Reads local file. | none directly. | no | yes | yes | copy-with-edits |
| `normalizeAbsoluteWorkbookPath` | `cms/src/import-admin-integration/service.ts` | Validate source workbook path. | unknown value. | absolute `.xlsx` path. | none. | none. | no | yes | no | copy-with-edits |
| `normalizeRowRanges` | `cms/src/import-admin-integration/service.ts` | Validate optional `row_ranges`. | unknown value. | `WorkbookRowRange[] | null`. | none. | none. | no | no | no | copy |
| `parseRawContentObject` | `cms/src/import-admin-integration/service.ts` | Ensure raw JSON content is object-shaped. | `rawContent`. | record object. | none. | none. | no | no | no | copy |
| `buildDerivedWorkbookRow` | `cms/src/import-admin-integration/service.ts` | Convert raw workbook JSON row to staged group/variant data and source identifiers. | `RawDataAdminRecord`. | derived row object. | none. | none directly. | no | no | no | copy-with-edits |
| `parseWorkbookPublicPriceAmount` | `cms/src/import-admin-integration/service.ts` | Parse price cell with VND suffix/grouping support. | workbook cell value. | parsed price amount or parse error. | none. | none. | no | no | no | copy |
| `buildDeterministicGroupExternalCode` | `cms/src/import-admin-integration/identifier-fallback.ts` | Build deterministic group code when workbook lacks one. | seed fields. | external code string. | none. | none. | no | no | no | copy |
| `buildDeterministicVariantExternalCode` | `cms/src/import-admin-integration/identifier-fallback.ts` | Build deterministic variant code when workbook lacks one. | seed fields. | external code string. | none. | none. | no | no | no | copy |
| `buildDeterministicVariantSku` | `cms/src/import-admin-integration/identifier-fallback.ts` | Build deterministic fallback SKU. | seed fields. | SKU string. | none. | none. | no | no | no | copy |
| `listImportBatchesForAdmin` | `cms/src/import-admin-integration/service.ts` | Read paginated import batches. | query, DB. | paginated list. | none. | `import_batch`. | yes | no | no | rewrite-wrapper |
| `getImportBatchDetailForAdmin` | `cms/src/import-admin-integration/service.ts` | Read one batch with summary. | batch ID, DB. | detail read model. | none. | `import_batch` and child tables. | yes | no | no | copy-with-edits |
| `listPendingProductGroupsForAdmin` | `cms/src/import-admin-integration/service.ts` | Read staged product groups. | batch ID, query, DB. | paginated pending groups. | none. | `pending_product_group`. | yes | no | no | copy-with-edits |
| `listPendingVariantsForAdmin` | `cms/src/import-admin-integration/service.ts` | Read staged variants with identifier fallback preview. | batch ID, query, DB. | paginated pending variants. | none. | `pending_variant`, `pending_product_group`. | yes | no | no | copy-with-edits |
| `listConflictsForAdmin` | `cms/src/import-admin-integration/service.ts` | Read conflicts for a batch. | batch ID, query, DB. | paginated conflict read model. | none. | `data_conflict`, `conflict_resolution`. | yes | no | no | copy-with-edits |
| `resolveImportConflictFromAdmin` | `cms/src/import-admin-integration/service.ts` | Resolve one conflict from admin. | actor ID, conflict ID, decision payload, DB. | resolved conflict result. | Creates resolution and updates conflict/mapping state. | `data_conflict`, `conflict_resolution`, `import_mapping`. | yes | no | no | copy-with-edits |
| `bootstrapTaxonomyBaselineForImportBatchFromAdmin` | `cms/src/import-admin-integration/service.ts` | Create/reuse minimal official taxonomy baseline from workbook category columns. | actor ID, batch ID, DB. | bootstrap result. | Creates/reuses `product_category`; updates staged group category mapping where supported. | `product_category`, `pending_product_group`. | yes | no | no | copy-with-edits |
| `reviewTransitionImportBatchFromAdmin` | `cms/src/import-admin-integration/service.ts` | Apply pending row review decisions and move batch status. | actor ID, batch ID, review transition body, DB. | transition result and readiness. | Updates pending rows and batch status; may sync import mappings. | `import_batch`, `pending_product_group`, `pending_variant`, `import_mapping`. | yes | no | no | copy-with-edits |
| `getImportBatchReadinessForAdmin` | `cms/src/import-admin-integration/service.ts` | Read apply readiness without mutating official product rows. | batch ID, DB. | readiness result. | none. | import/staging/mapping tables. | yes | no | no | copy-with-edits |
| `validateImportBatchReadyForApply` | `cms/src/import-apply/service.ts` | Validate batch preconditions before apply. | `{ import_batch_id }`, DB. | validation summary or error. | none. | import/staging/conflict/mapping/official product tables. | yes | no | no | copy-with-edits |
| `applyImportBatch` | `cms/src/import-apply/service.ts` | Apply approved staged rows to official product tables. | `{ import_batch_id }`, DB. | apply result. | Creates/updates `product_group` and `product_variant`, writes `import_mapping`, marks pending/batch applied, logs errors on failure. | `import_batch`, `pending_product_group`, `pending_variant`, `product_group`, `product_variant`, `import_mapping`, `import_error_log`. | yes | no | no | copy-with-edits |
| `resolveCategoryUsableByExactNameForImport` | `cms/src/taxonomy-foundation/service.ts` | Resolve active category by exact name for import. | category name, DB. | category or null/error. | none. | `product_category`. | yes | no | no | copy-with-edits |
| `resolveOptionalBrandUsableByExactNameForImport` | `cms/src/taxonomy-foundation/service.ts` | Resolve optional active brand by exact name for import. | brand name, DB. | brand or null/error. | none. | `brand`. | yes | no | no | copy-with-edits |

## 5. Business Rules Preserved

- Pending rows are not deleted after apply; they move to `applied` and keep `applied_at`.
- Official `product_group` and `product_variant` counts must not change on unauthorized, failed, or not-ready operations.
- Apply is allowed only when `import_batch.status = ready_to_apply` and `applied_at` is null.
- An applied batch cannot be applied again.
- Duplicate re-import must reuse or update official rows through `import_mapping` and official identifiers, not create duplicate official products.
- Invalid public price must create a `data_conflict` and must not overwrite a valid existing official price.
- Reimport invalid price placeholders must be backfilled from current official variant price when mapping exists, so parse errors do not wipe existing price.
- `manual_edit` or similarly explicit admin decisions are required for unsafe conflict resolutions when the legacy guardrails require it.
- Taxonomy bootstrap must be idempotent and reuse exact-name active categories before creating missing root/leaf categories.
- Category/product official identity must remain deterministic across reruns.
- Product group and product variant separation must be preserved.
- Variant price modes are only `public_price` and `contact_for_quote`.
- `public_price` requires positive `public_price_amount`; `contact_for_quote` requires null amount.
- Pending status `applied` is reserved for the apply flow and cannot be set by normal staging/review updates.
- Review and apply are separate phases; review transition must not mutate official product rows.
- Apply must be transactional and must write `import_error_log` on failed apply attempts where legacy behavior does so.
- Source workbook file metadata must remain traceable through `import_batch.source_file_id`.
- Strapi legacy actor fields such as `uploaded_by` and `resolved_by` are integer admin references; API port must explicitly handle the new admin user identity mapping instead of guessing.

## 6. Strapi-Coupled Code That Must Be Rewritten

| Legacy coupling | Files | Why it cannot be copied directly | New API replacement |
|---|---|---|---|
| `ctx` request/response handling | `cms/src/import-admin-integration/controller.ts` | Strapi HTTP context and response helpers are not available in NestJS. | NestJS controller methods, DTOs, AppError, standard response interceptor/error filter. |
| `ctx.state.user.id` numeric admin actor | `cms/src/import-admin-integration/controller.ts` | New API auth uses standalone admin users and JWT context. | `AuthGuard`, `CurrentUser`, explicit actor mapping for legacy integer fields or schema-aligned decision. |
| `strapi.db.connection` | all import services | The new runtime owns Knex through `KnexService`. | Injectable repositories using API Knex service. |
| `Core.Strapi` types and `WeakMap<Core.Strapi>` service registries | all import services | Strapi plugin/service lifecycle does not exist in NestJS. | NestJS providers/modules with DI. |
| `strapi.admin.services.permission.actionProvider.registerMany` and `admin::hasPermissions` | route/registration code | Strapi RBAC action UIDs are legacy. | `PermissionGuard` and new codes: `import.read`, `import.intake`, `import.taxonomy_bootstrap`, `import.review`, `import.conflict_resolve`, `import.apply`. |
| Strapi bootstrap registration | `cms/src/index.ts` via legacy route/service registration | No plugin bootstrap in standalone API. | `ImportModule` imported by `api/src/app.module.ts` in future implementation. |
| Generic `Error` messages with `[cms:*]` prefixes | services/guardrails | Admin API should return stable machine-readable errors. | `AppError` with import-specific codes and safe messages. |
| Local filesystem workbook path trust boundary | workbook/admin service | API deployment may not share Strapi local filesystem assumptions. | Dedicated API intake adapter; keep absolute path only if explicitly retained by contract, otherwise scope a later upload/storage handoff. |

## 7. Portable Code That Can Be Reused

| Logic | Source | Reuse mode | Notes |
|---|---|---|---|
| Non-empty string, UUID, positive integer, row range validation | import admin/foundation/staging guardrails | copy almost directly | Convert thrown errors to AppError/validation errors. |
| Deterministic identifier fallback | `identifier-fallback.ts` | copy almost directly | Pure helper and important for idempotency. |
| Workbook row/header normalization | `workbook.ts`, admin service helpers | copy with DB adapter | Parser and filesystem adapter need API ownership. |
| `parseRawContentObject` and `buildDerivedWorkbookRow` | admin service | copy almost directly | Keep workbook aliases and derived source identifier semantics. |
| Public price parsing | admin service | copy almost directly | Preserve VND suffix/grouped integer handling and invalid price conflict behavior. |
| Conflict classification for invalid price and duplicate candidate rows | admin service | copy with DB adapter | Requires repositories for official/mapping lookups. |
| Pending row review transition predicates | import staging/admin service | copy with DB adapter | Preserve reserved `applied` status and reviewed timestamp logic. |
| Readiness predicates | import apply service | copy with DB adapter | Must be covered before apply route is enabled. |
| Idempotency decision logic | admin/apply/resolution mapping services | copy with DB adapter | High-risk; port with acceptance tests. |
| Taxonomy exact-name reuse and bootstrap rules | taxonomy foundation/admin service | copy with DB adapter | Keep hierarchy and active/soft-delete checks. |
| Apply sequencing for product groups before variants | import apply service | copy with DB adapter | Must remain transactional. |
| Import error logging pattern | import apply service | copy with DB adapter | Keep failure trace, but sanitize exposed errors. |

## 8. New API Route Plan

| Method | Path | Permission | Request body | Response summary | Source legacy route | Port slice |
|---|---|---|---|---|---|---|
| GET | `/song-thanh/import-batches` | `import.read` | none; query DTO to be confirmed in IMP-A | Paginated import batch list. | GET `/song-thanh/import-batches` | IMP-A |
| GET | `/song-thanh/import-batches/:id` | `import.read` | none | Import batch detail and counts. | GET `/song-thanh/import-batches/:id` | IMP-A |
| GET | `/song-thanh/import-batches/:id/pending-product-groups` | `import.read` | none; query DTO to be confirmed in IMP-A | Paginated staged product groups. | same | IMP-A |
| GET | `/song-thanh/import-batches/:id/pending-variants` | `import.read` | none; query DTO to be confirmed in IMP-A | Paginated staged variants. | same | IMP-A |
| GET | `/song-thanh/import-batches/:id/conflicts` | `import.read` | none; query DTO to be confirmed in IMP-A | Paginated conflicts. | same | IMP-A |
| GET | `/song-thanh/import-batches/:id/readiness` | `import.read` | none | Readiness summary from apply validation. | same | IMP-D |
| POST | `/song-thanh/import-batches/intake` | `import.intake` | `{ source_workbook_path, batch_name?, notes?, row_ranges? }` unless contract is changed later. | Batch/source/workbook/staging summary. | same | IMP-B |
| POST | `/song-thanh/import-batches/:id/taxonomy-baseline-bootstrap` | `import.taxonomy_bootstrap` | no confirmed body. | Created/reused taxonomy baseline and staged mapping updates. | same | IMP-C |
| POST | `/song-thanh/import-batches/:id/review-transition` | `import.review` | `{ target_status?, pending_product_groups?, pending_variants? }` | Batch status transition, review update counts, readiness. | same | IMP-C |
| POST | `/song-thanh/import-conflicts/:id/resolve` | `import.conflict_resolve` | Conflict decision payload to be frozen in IMP-D from legacy resolution service. | Conflict resolution and mapping result. | same | IMP-D |
| POST | `/song-thanh/import-batches/:id/apply` | `import.apply` | no body. | Apply summary. | same | IMP-E |

## 9. New API Permission Plan

| Legacy Strapi action UID | New API permission | Confirmation |
|---|---|---|
| `admin::song-thanh.import.read` | `import.read` | confirmed in `cms/src/import-admin-integration/routes.ts` and `docs/api-contract.md`. |
| `admin::song-thanh.import.intake` | `import.intake` | confirmed. |
| `admin::song-thanh.import.taxonomy-bootstrap` | `import.taxonomy_bootstrap` | confirmed. |
| `admin::song-thanh.import.review-transition` | `import.review` | confirmed. |
| `admin::song-thanh.import.resolve` | `import.conflict_resolve` | confirmed; new name makes conflict scope explicit. |
| `admin::song-thanh.import.apply` | `import.apply` | confirmed. |

Seed impact for the future implementation: add the six new API permissions to `api/src/modules/admin-permission/permission-seed.ts` only when the import runtime slice is implemented.

## 10. Data Flow Map

### Main Flow

```txt
Workbook file/path
-> file_metadata source workbook reference
-> import_batch
-> raw_data
-> pending_product_group / pending_variant
-> data_conflict when unsafe or ambiguous
-> taxonomy baseline bootstrap
-> review transition
-> readiness
-> apply
-> product_group / product_variant / import_mapping
-> import_error_log if failed
```

### Rerun / Idempotency Flow

```txt
Workbook rerun
-> raw_data rows parsed
-> deterministic external_code / sku fallback where missing
-> import_mapping lookup by external_code + entity_type
-> official product_group/product_variant lookup
-> pending rows mapped to official IDs
-> review-transition syncs updated_existing mappings for approved mapped rows
-> apply updates official rows instead of creating duplicates
```

### Invalid Price Flow

```txt
Workbook price cell invalid, zero, negative, too large, or unsupported
-> pending_variant defaults to contact_for_quote/null amount or mapped safe current official value on rerun
-> data_conflict conflict_type invalid_public_price
-> no overwrite of existing valid official public_price_amount
-> readiness/apply blocked until safe resolution rules pass
```

### Duplicate Variant Flow

```txt
Variant identifiers collide or map to existing official variant
-> data_conflict duplicate_variant_candidate where legacy detection classifies it
-> admin resolution records decision in conflict_resolution/import_mapping
-> apply creates or updates according to approved mapping decision
```

### Apply-Not-Ready Flow

```txt
POST apply
-> validateImportBatchReadyForApply
-> reject if batch status is not ready_to_apply
-> reject if open conflicts remain
-> reject if pending review/applied rows are inconsistent
-> reject if no approved pending rows exist
-> no official product rows changed
```

### Already-Applied Flow

```txt
POST apply on applied batch
-> batch has status applied or applied_at set
-> reject as conflict/invalid state
-> pending rows and official rows remain unchanged
```

## 11. Test Case Preservation Map

Repository search did not find executable files named with these test IDs. The cases below are preservation targets derived from legacy code and existing contract behavior; they must be materialized as API acceptance tests during the port and must not be reported as passed until executed.

| Test case | Legacy behavior summary | Tables affected | Expected HTTP result | New API test category | Port slice |
|---|---|---|---|---|---|
| TC-IMP-001 | Intake rejects missing source workbook path or missing source workbook file. | none or `file_metadata` lookup only | 400 for invalid payload, 404 for missing source workbook. | intake validation | IMP-B |
| TC-IMP-002 | Intake rejects invalid `.xlsx` path or invalid `row_ranges`. | none | 400 | intake validation | IMP-B |
| TC-IMP-003 | Successful intake creates batch, raw rows, staged groups/variants, and conflicts without official product mutation. | `file_metadata`, `import_batch`, `raw_data`, `pending_product_group`, `pending_variant`, `data_conflict` | 200/201 | intake staging | IMP-B |
| TC-IMP-004 | Batch list returns paginated import batches. | `import_batch` | 200 | read model | IMP-A |
| TC-IMP-005 | Batch detail returns summary counts. | `import_batch`, child import tables | 200 | read model | IMP-A |
| TC-IMP-006 | Pending product group list returns staged group rows for a batch. | `pending_product_group` | 200 | read model | IMP-A |
| TC-IMP-007 | Pending variant list returns staged variants and deterministic identifier preview when identifiers were missing. | `pending_variant`, `pending_product_group` | 200 | read model/idempotency preview | IMP-A |
| TC-IMP-008 | Conflict list returns open/resolved conflicts and latest resolution where present. | `data_conflict`, `conflict_resolution` | 200 | read model/conflict | IMP-A |
| TC-IMP-009 | Taxonomy bootstrap is idempotent and reuses active exact-name categories. | `product_category`, `pending_product_group` | 200 | taxonomy | IMP-C |
| TC-IMP-010 | Resolve conflict creates resolution and updates conflict state/mapping according to decision. | `data_conflict`, `conflict_resolution`, `import_mapping` | 200 or 409 for unsafe invalid decision | conflict resolution | IMP-D |
| TC-IMP-011 | Review transition updates pending group/variant statuses and review timestamps. | `import_batch`, `pending_product_group`, `pending_variant`, `import_mapping` | 200 | review | IMP-C |
| TC-IMP-012 | Readiness blocks unresolved conflicts or incomplete review prerequisites. | import/staging/conflict tables | 200 for readiness read with failing summary, or 409 on ready transition/apply when enforced | readiness | IMP-D |
| TC-IMP-013 | Transition to `ready_to_apply` runs readiness checks and rolls back on failure. | `import_batch`, staging tables | 409 on failed readiness transition | review/readiness | IMP-D |
| TC-IMP-014 | Apply succeeds only when batch is `ready_to_apply`. | all import tables plus `product_group`, `product_variant` | 200 on ready; 409 otherwise | apply | IMP-E |
| TC-IMP-015 | Applied batch cannot be applied again; pending rows remain stored. | `import_batch`, staging tables | 409 on second apply | apply idempotency | IMP-E |
| TC-IDEMP-001 | Duplicate reimport remaps rows through `import_mapping` instead of creating duplicate official rows. | `import_mapping`, staging tables, official product tables | 200 with unchanged official row count | idempotency | IMP-E |
| TC-IDEMP-002 | Review transition syncs current-batch mapping rows with `updated_existing` for approved mapped rows. | `import_mapping`, staging tables | 200 | idempotency/review | IMP-E |
| TC-PRICE-001 | Valid workbook price becomes `public_price` with a positive amount. | `pending_variant`, later `product_variant` | 200 | price parsing/apply | IMP-B/IMP-E |
| TC-PRICE-002 | Invalid or non-positive workbook price creates `invalid_public_price` conflict and does not overwrite valid existing price. | `pending_variant`, `data_conflict`, official variant unchanged | 200 intake with conflict; 409 if unsafe apply attempted | price safety | IMP-B/IMP-E |
| TC-PRICE-003 | Rerun with invalid price backfills mapped placeholder from current official variant price so official price is not wiped. | `pending_variant`, `import_mapping`, official variant unchanged | 200 | price idempotency | IMP-E |

## 12. Proposed Port Slices

### Slice IMP-A: Import Read Model + Route Inventory

- IMP-A status: implemented in `api`.
- Scope: create read-only repositories/services/controllers for batch list/detail, pending groups, pending variants, conflicts, and route DTO inventory.
- Routes: GET batch list/detail, pending groups, pending variants, conflicts.
- Tables touched: `import_batch`, `pending_product_group`, `pending_variant`, `data_conflict`, `conflict_resolution`, `import_mapping`.
- Logic reused: read models, pagination, identifier preview.
- Logic rewritten: NestJS route/controller/permission wrapper.
- Verification required: TC-IMP-004 through TC-IMP-008; unauthenticated 401 and missing permission 403.
- Risk level: medium.

### Slice IMP-B: Intake + raw_data + Staging

- Scope: port workbook parser, intake payload validation, file metadata source workbook reference, raw row creation, pending row staging, initial conflicts.
- Routes: POST `/song-thanh/import-batches/intake`.
- Tables touched: `file_metadata`, `import_batch`, `raw_data`, `pending_product_group`, `pending_variant`, `data_conflict`, `import_mapping`.
- Logic reused: workbook parsing, row range validation, derived row builder, price parser, deterministic identifiers.
- Logic rewritten: filesystem adapter, repository writes, transactions, actor handling.
- Verification required: TC-IMP-001 through TC-IMP-003, TC-PRICE-001, TC-PRICE-002.
- Risk level: high.

### Slice IMP-C: Taxonomy Bootstrap + Review Transition

- Scope: port taxonomy baseline bootstrap and review transition without official product apply.
- Routes: POST taxonomy baseline bootstrap; POST review-transition.
- Tables touched: `product_category`, `import_batch`, `pending_product_group`, `pending_variant`, `import_mapping`.
- Logic reused: exact-name category reuse, status transition rules, reviewed timestamp rules.
- Logic rewritten: category repository, actor handling, AppError mapping.
- Verification required: TC-IMP-009, TC-IMP-011.
- Risk level: high.

### Slice IMP-D: Conflict Resolution + Readiness

- Scope: port conflict decision handling and readiness read model.
- Routes: POST conflict resolve; GET readiness.
- Tables touched: `data_conflict`, `conflict_resolution`, `import_mapping`, all staging/import tables needed by readiness.
- Logic reused: conflict guardrails, resolution decisions, apply validation predicates.
- Logic rewritten: transaction wrapper and error codes.
- Verification required: TC-IMP-010, TC-IMP-012, TC-IMP-013.
- Risk level: high.

### Slice IMP-E: Apply + Idempotency + Price Safety

- Scope: port apply execution, official product group/variant create/update, mapping persistence, error logging, no-overwrite price safety.
- Routes: POST apply.
- Tables touched: `import_batch`, `pending_product_group`, `pending_variant`, `product_group`, `product_variant`, `product_category`, `brand`, `data_conflict`, `import_mapping`, `import_error_log`.
- Logic reused: apply sequencing, readiness lock, product group before variant handoff, price consistency, mapping decisions.
- Logic rewritten: official product repositories and transaction boundary.
- Verification required: TC-IMP-014, TC-IMP-015, TC-IDEMP-001, TC-IDEMP-002, TC-PRICE-003.
- Risk level: very high.

### Slice IMP-F: Test Harness Preservation

- Scope: convert preserved legacy behaviors into runnable API tests and fixtures.
- Routes: all import routes.
- Tables touched: all import tables and official product tables used by apply.
- Logic reused: test scenarios from contract/legacy behavior.
- Logic rewritten: seed/fixture setup for new API auth and Knex.
- Verification required: all TC-IMP, TC-IDEMP, and TC-PRICE cases.
- Risk level: high.

## 13. Risks / Blockers

| Risk / blocker | Why it matters | Mitigation |
|---|---|---|
| Excel parser dependency | Intake cannot work without matching parser behavior and dependency availability. | Isolate parser in an API adapter; pin dependency only in implementation slice; test with known workbooks. |
| Filesystem path handling | Legacy requires absolute local `.xlsx`; standalone API deployment may not share local paths. | Keep legacy path route only if contract stays; otherwise scope a future upload/storage handoff explicitly. |
| Legacy actor integer vs new UUID admin user | `uploaded_by` and `resolved_by` are integer fields in legacy schema while new API auth uses UUID admin users. | Decide and document an actor mapping strategy before mutation slices; do not coerce blindly. |
| Transaction boundaries | Partial intake/apply can corrupt staging or official rows. | Use Knex transactions around intake and apply; preserve validation-before-mutation flow. |
| Idempotency mistakes | Duplicate official products can be created on rerun. | Port mapping logic before apply; test TC-IDEMP cases before enabling apply. |
| Invalid price overwrite risk | Bad workbook data can erase valid public price. | Preserve `invalid_public_price` conflict and mapped rerun backfill behavior; test TC-PRICE cases. |
| Batch status transition drift | Misordered transitions can allow unsafe apply. | Centralize allowed states and readiness checks; use DDL values exactly. |
| Large workbook performance | Large XLSX parsing/staging may be slow or memory-heavy. | Keep parser streaming/chunking behavior if present; benchmark during IMP-B. |
| Taxonomy bootstrap duplicates | Exact-name mismatch can create duplicate categories. | Preserve exact-name active category reuse and idempotency tests. |
| Official identity ambiguity | Product group vs variant identity must be deterministic. | Keep deterministic fallback identifiers and mapping table as the source for reruns. |
| Error code drift | Legacy errors are generic strings; admin API needs stable errors. | Define import AppError codes in the implementation slice and map legacy failure classes. |
| Missing executable legacy test artifacts | Requested test IDs were not found as repo test files. | Treat this audit's preservation map as acceptance-test inventory for IMP-F; do not claim historical pass status. |

## 14. Final Recommendation

Do not port Import Pipeline in one giant slice.

Port it in the proposed slices:

1. Slice IMP-A: Import read model + route inventory.
2. Slice IMP-B: Intake + raw_data + staging.
3. Slice IMP-C: Taxonomy bootstrap + review transition.
4. Slice IMP-D: Conflict resolution + readiness.
5. Slice IMP-E: Apply + idempotency + price safety.
6. Slice IMP-F: Test harness preservation.

Start with Slice IMP-A. Keep `cms/` import code read-only as the migration reference. Preserve the previous TC-IMP, TC-IDEMP, and TC-PRICE behaviors as acceptance tests before enabling the apply route in the new API.

IMP-B through IMP-F status: implemented in `api/`.
