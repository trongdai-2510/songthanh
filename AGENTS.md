# AGENTS.md — Dự án Website Song Thanh

## Project overview

Đây là **website doanh nghiệp**, không phải e-commerce đầy đủ, không phải ERP, không phải POS.

Hệ thống gồm 2 phần chính:

| Thành phần | Công nghệ | Cổng mặc định |
|---|---|---|
| Website công khai | Next.js (App Router) | 3000 |
| Trang quản trị nội dung | Strapi 5 | 1337 |
| Cơ sở dữ liệu | PostgreSQL | 5432 |
| Điều hướng máy chủ | Nginx | 80 / 443 |
| Lưu file / ảnh | Cloudflare R2 | — |
| Bảo vệ & CDN | Cloudflare | — |

Toàn bộ hệ thống hướng tới triển khai bằng Docker Compose.

## Runtime direction update

The primary development direction has changed from the Strapi runtime in `cms/` to a standalone backend and admin frontend.

New folder roles:
- `cms/` is now Strapi legacy/reference. Keep it as the source for already implemented backend logic, contracts, validation rules, and integration behavior until the port is complete.
- `api/` is the new backend API runtime.
- `admin/` is the new standalone admin frontend.
- `frontend/` remains the public website.
- `database/` and `docs/` remain source-of-truth areas.

Rules for this transition:
- Do not develop new custom admin UI in `cms/src/admin`.
- Do not delete `cms/` until the migration has reached feature parity and the removal is explicitly scoped.
- Port backend logic from `cms/` into `api/`; do not rewrite from a blank slate.
- Keep the confirmed behavior in `docs/api-contract.md`, `database/ddl/song_thanh_physical_schema_v2.sql`, the data dictionary, and ERD as the boundary for API and schema decisions.
- Do not invent schema, API shape, fields, permission actions, or workflows unless they are confirmed by the contract or database source of truth.
- Strapi-specific wrappers, Strapi admin UI registration, and Strapi plugin bootstrapping are migration references only, not the target architecture.

## Core project truth

This project is a **company website with content management and product data management**.

It is:
- a public-facing company website
- a standalone backend API and admin frontend target
- a legacy Strapi `cms/` reference during the migration
- a PostgreSQL-backed structured data system
- a controlled import pipeline for product data

It is **not**:
- a full e-commerce platform
- an ERP
- a POS
- a warehouse management system
- an order management system
- an automatic quotation engine
- a place to invent a new auth, role, schema, or API model outside confirmed migration scope

## Current project stage

The project has already passed:
- early spec reading
- ambiguous entity definition
- logical ERD discussion
- data dictionary discussion

The project has already completed:
- logical ERD 44 tables
- data dictionary
- physical schema SQL baseline
- PostgreSQL schema creation

The current stage is:

**controlled Strapi-to-API/admin porting setup**

This means:
- do not re-open fundamental ERD debates unless a real contradiction is found
- do not invent new schema structures casually
- do not code against assumptions when source documents already define the structure
- preserve useful backend logic from `cms/` while moving runtime ownership to `api/` and `admin/`
- treat `cms/` changes as legacy maintenance or migration reference work, not new product direction

## Source of truth (strict priority order)

Always use the following priority order when making decisions:

1. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
2. `database/ddl/song_thanh_physical_schema_v2.sql`
3. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
4. `docs/erd/ERD_Song_Thanh_44Bang_Logical_Revised_v2.md`
5. `docs/sitemap/` contents if relevant

## Documentation rules

- Markdown files inside this repo are the **working source of truth**.
- `.docx` files are **archive/reference only**.
- If a `.md` file exists for the same document, do **not** use the `.docx` file to override it.
- If `.md` and `.docx` conflict, always follow the `.md` file in this repository.
- Do not invent missing fields, tables, relationships, workflows, or UI flows when they can be derived from the files above.
- If documents conflict, explicitly report the conflict instead of guessing.

## Locked architecture decisions

### 1. Admin/auth
- In legacy `cms/`, admin authentication and role management are handled by **Strapi**.
- In the new `api/` and `admin/` direction, authentication and permission handling must be defined explicitly as part of the migration and must preserve the confirmed action UID semantics from `docs/api-contract.md` where applicable.
- Never introduce a competing auth/user/role schema such as `internal_user`, `role`, `role_permission` unless the project scope and database/API contract explicitly confirm it.
- Fields such as `created_by`, `updated_by`, `approved_by`, `assigned_to`, `actor_id`, `resolved_by`, `uploaded_by`, `added_by` are logic user references. During migration, keep their meaning consistent with the existing Strapi-backed behavior until the new auth model is explicitly documented.

### 2. Product model
- `product_group` is the main public-facing product entity.
- `product_variant` represents model/configuration variants under a `product_group`.
- Product specs exist at two levels:
  - shared specs at `product_group` level
  - variant-specific specs at `product_variant` level
- Never flatten all variants into standalone public product pages without explicit scope change.

### 3. Import flow
- Never import external/raw data directly into official product data.
- Import must follow the controlled pipeline:
  - `import_batch`
  - `raw_data`
  - `pending_product_group`
  - `pending_variant`
  - `data_conflict`
  - `conflict_resolution`
  - `import_mapping`
  - `import_error_log`

### 4. Soft delete and visibility
- The system uses `deleted_at` across the schema.
- Normal delete behavior should be treated as disable/archive/soft delete, not hard delete.
- Hard delete is exceptional and should be treated as a highly privileged operation.
- Public visibility depends on business state, not only row existence.
- If a parent entity is inactive or soft-deleted, related public-facing child data must not appear publicly.

### 5. Public workflow
For public-facing core entities, keep review and publish logic separate:
- `review_status` = internal approval workflow
- `publish_status` = public visibility workflow

Never collapse them into a single meaning in implementation logic.

## Database rules

- `database/ddl/song_thanh_physical_schema_v2.sql` is the physical schema baseline.
- Do not silently create a second competing schema model in code.
- Do not change schema assumptions in code without updating the schema file and related docs.
- Business PK/FK use UUID unless explicitly tied to Strapi-managed user identifiers.
- Status and decision fields use `VARCHAR + CHECK constraint`, not PostgreSQL ENUM.
- Soft delete is represented by `deleted_at`.
- `created_at` and `updated_at` are expected across all tables.
- Use the physical schema as the canonical structure when implementing CMS logic, backend logic, and data access.

## Rules for work inside `cms/`

`cms/` is now a Strapi legacy/reference area, not the main development target.

Before changing anything in `cms/`, read in this order:
1. `AGENTS.md`
2. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
3. `database/ddl/song_thanh_physical_schema_v2.sql`
4. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`

When working in `cms/`:
- do not develop new custom admin UI in `cms/src/admin`
- do not add new business modules to the Strapi runtime unless the task is explicitly legacy-maintenance scoped
- do not remove or move `cms/` while it is still needed as a migration reference
- prefer extracting and porting backend logic to `api/` over expanding Strapi-specific wrappers
- do not invent content types that contradict the schema
- do not invent admin workflows outside the spec
- do not create a separate auth system
- do not simplify away the import pipeline
- do not assume all public entities are just generic pages
- respect review/publish workflow for public-facing entities

## Rules for work inside `api/`

`api/` is the new backend API runtime.

Before changing anything in `api/`, read in this order:
1. `AGENTS.md`
2. `docs/api-contract.md`
3. `database/ddl/song_thanh_physical_schema_v2.sql`
4. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
5. relevant legacy logic in `cms/src/`

When working in `api/`:
- port existing backend logic from `cms/src/` instead of rewriting from scratch
- preserve confirmed request/response shapes from `docs/api-contract.md`
- preserve validation, soft-delete, dependency guards, review/publish separation, import traceability, and file usage semantics
- replace Strapi wrappers with the new API framework boundary, but keep business behavior equivalent unless the contract changes
- do not invent endpoints, fields, permissions, statuses, or schema behavior that are not confirmed by docs or database source of truth
- keep permission action UID semantics aligned with the existing admin contract until a new documented permission model replaces them

## Rules for work inside `admin/`

`admin/` is the new standalone admin frontend.

Before changing anything in `admin/`, read in this order:
1. `AGENTS.md`
2. `docs/design/ADMIN_CONTENT_DESIGN_HANDOFF_SONG_THANH.md`
3. `docs/api-contract.md`

When working in `admin/`:
- build against the live API contract from `docs/api-contract.md`
- do not copy Strapi Admin plugin registration, `addMenuLink`, `app.tsx`, or other Strapi-only mount logic
- reuse the admin UX rules, labels, permission-aware behavior, and state requirements from the design handoff unless that document is updated
- do not invent fake production data, endpoints, fields, or permission actions
- keep public website concerns in `frontend/`, not in the admin app

## Rules for work inside `frontend/`

Before changing anything in `frontend/`, read in this order:
1. `AGENTS.md`
2. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
3. `docs/sitemap/` if available
4. relevant sections of `database/ddl/song_thanh_physical_schema_v2.sql`
5. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md` when field meaning is needed

When working in `frontend/`:
- do not invent API shapes
- do not invent fields
- do not invent workflows
- do not expose inactive / archived / soft-deleted data publicly
- do not assume a product is visible just because its own row exists
- always respect visibility dependencies from parent entities such as brand, category, and product group

## Rules for work inside `database/`

Before changing anything in `database/`, read in this order:
1. `AGENTS.md`
2. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
3. `docs/erd/ERD_Song_Thanh_44Bang_Logical_Revised_v2.md`
4. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
5. `database/ddl/song_thanh_physical_schema_v2.sql`

When working in `database/`:
- treat `song_thanh_physical_schema_v2.sql` as the main schema baseline
- do not create incompatible duplicate structures
- do not remove constraints casually
- do not weaken import traceability
- do not remove fields that support auditability, review, publish, import trace, or file usage trace
- if a schema change is proposed, explain exactly:
  - what changes
  - why it changes
  - which tables are affected
  - which CMS/frontend flows are affected

## File and media rules

- Files and images are not disposable local-only assets.
- Keep file metadata and usage trace meaningful.
- Do not allow hard deletion of file metadata while the file is still referenced.
- Public file visibility must respect business/public state.
- Do not treat file references as optional noise when they are part of product, content, or company identity.

## Implementation behavior rules

- Prefer explicit, readable, business-aligned logic over hidden assumptions.
- Prefer safe defaults over aggressive destructive behavior.
- Prefer disabling/archive/soft delete over hard delete.
- Prefer reporting a conflict over guessing.
- Prefer preserving business history over “cleaning” data destructively.

## What must never be done

- Never reinterpret this project as a full e-commerce system.
- Never add a parallel internal auth system beside Strapi without a scope change.
- Never bypass the import review pipeline.
- Never expose not-yet-approved or not-yet-valid public data as published content.
- Never treat `.docx` as stronger than `.md` in this repo.
- Never invent fields, tables, statuses, or UI flows that are not supported by the source-of-truth documents.
- Never silently rewrite database assumptions in implementation code.
- Never hard delete broadly as a default behavior.

## Conflict handling

If you find a conflict between:
- spec
- physical schema
- data dictionary
- ERD
- existing code

then:
1. stop guessing
2. identify the exact conflict
3. follow the source-of-truth priority order in this file
4. if still unresolved, surface the contradiction explicitly before continuing

## Expected behavior from Codex

When asked to implement or modify anything in this repo:
- first align with `AGENTS.md`
- then align with the source-of-truth files
- then make the smallest coherent change that fits the current project stage
- do not broaden scope on your own
- do not convert unresolved ambiguity into invented implementation
## Admin UI/UX design source of truth

Khi làm việc liên quan đến:
- admin UI/UX
- standalone admin app in `admin/`
- legacy Strapi admin custom pages in `cms/src/admin`
- admin shell
- dashboard admin
- quản lý nội dung trong admin
- taxonomy / product group / product variant admin
- contact / quote / file manager admin
- permission-aware admin behavior
- frontend mapping cho admin
- design handoff, screen inventory, component tree, design tokens, interaction rules

BẮT BUỘC đọc và bám theo file:
- `docs/design/ADMIN_CONTENT_DESIGN_HANDOFF_SONG_THANH.md`

Migration note:
- Until this handoff is rewritten for the standalone admin app, treat it as the source of truth for admin UX, labels, screen inventory, permissions, states, and design tokens.
- Treat Strapi-specific mount/register details in old code or handoff notes as legacy references only.
- Do not create new custom admin UI in `cms/src/admin`; new admin UI work belongs in `admin/`.

Quy tắc bắt buộc:
- Không được tự invent screen structure nếu file này đã mô tả rõ.
- Không được tự đổi built-in vs custom boundary nếu file này đã chốt.
- Không được tự đổi permission behavior, screen inventory, design tokens, interaction rules nếu file này đã chốt.
- Nếu task liên quan đến admin UI/UX mà không bám file này, phải dừng và đọc file trước.
- Nếu prompt hiện tại mâu thuẫn với file này, phải nêu rõ mâu thuẫn trước khi tiếp tục.
