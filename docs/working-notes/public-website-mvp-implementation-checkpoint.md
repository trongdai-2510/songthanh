# Public Website MVP Implementation Checkpoint

## 1. Current project status

### What has already been done

- Core product/content/company data foundations are documented in:
  - `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
  - `database/ddl/song_thanh_physical_schema_v2.sql`
  - `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
  - `docs/api-contract.md`
- The backend runtime direction has already moved to:
  - `api/` as the active backend runtime
  - `admin/` as the standalone admin frontend
  - `frontend/` as the future public website runtime
- The current public visual source has already been cleaned in Figma:
  - source page: `của chánh iu / cleanup-v1`
  - 17 production desktop screens are organized and named
  - `[REF]` areas are separated and must be ignored
  - major sections and several asset/media slots have semantic naming
- Public planning notes already exist:
  - `docs/working-notes/public-fe-cms-mapping-audit.md`
  - `docs/working-notes/public-api-product-discovery-contract.md`
  - `docs/working-notes/public-api-product-discovery-decisions.md`

### What is ready

- The schema foundation for product discovery is strong enough to start implementation planning:
  - `company_info`
  - `company_social_link`
  - `menu`
  - `menu_item`
  - `product_category`
  - `brand`
  - `product_group`
  - `product_variant`
  - `technical_document`
  - `contact_request`
  - `quote_request`
- The `api/` runtime already has admin-oriented modules for most required domains:
  - website settings
  - menu
  - product category
  - product group
  - product variant
  - technical document
  - contact
  - quote
  - service
  - project
  - banner
  - page content
- The first public slice is defined at contract level for:
  - `GET /public/site-shell`
  - `GET /public/product-categories`
  - `GET /public/product-groups`
  - `GET /public/product-groups/:slug`
  - `POST /public/contact-requests`
  - `POST /public/quote-requests`
- Minimum implementation decisions for that slice are already locked in the decisions note.

### What is not ready

- No public API namespace is confirmed as implemented yet.
- Public FE must not call `/song-thanh/...` admin routes directly.
- `frontend/` is currently empty.
- Several public-facing domains still need contract confirmation before production implementation:
  - homepage hero source
  - company/about gallery and capability media
  - partner vs brand ownership
  - certificate/trust ownership
  - service icon/file support
  - technical document delivery
  - news/content typing
  - public media URL resolver

### What is only visual or reference

- The 17 Figma production desktop screens define the current visual MVP scope only.
- Figma images, logos, and media are placeholders only.
- `Product Detail-Price-Reference` is a visual reference, not a confirmed separate public route or public price contract.
- Figma `[REF]` areas are not part of implementation scope.

### What is still documentation-only

- The public API product discovery slice is documented, but not implemented.
- The frontend foundation plan is documented, but no public FE code exists yet.
- The backend public facade namespace and public visibility enforcement are still planning-only.

### Important visual implementation note

- The official visual source is page `của chánh iu / cleanup-v1`.
- Use only the current 17 production desktop screens.
- Ignore all `[REF]` areas.
- Product Detail Figma includes some manual/absolute layout decisions after cleanup. FE must implement clean responsive CSS/grid layout instead of copying absolute positioning literally.

## 2. Current visual scope

| # | Figma screen name | FE route / state | API / data dependency | MVP priority | Notes / gaps |
|---|---|---|---|---|---|
| 1 | `[ST] / Public / Home / Desktop` | `/` | `GET /public/site-shell`; hero/content still unresolved; future service/project/brand data routes | P1 | Home is in visual scope, but only shell + minimal product discovery are grounded now. Hero and many content sections remain contract gaps. |
| 2 | `[ST] / Public / Company / About / Desktop` | `/gioi-thieu` | future about/public content route | P2 | Visual scope only for now. Company gallery/capability media source is not locked. |
| 3 | `[ST] / Public / Product / Category / Desktop` | `/san-pham` | `GET /public/product-categories` | P0 | First product discovery entry screen. |
| 4 | `[ST] / Public / Product / Listing / Desktop` | `/san-pham` | `GET /public/product-groups` | P0 | Main public listing screen for first implementation slice. |
| 5 | `[ST] / Public / Product / Detail / Desktop` | `/san-pham/[slug]` | `GET /public/product-groups/:slug` | P0 | Main PDP target for first implementation slice. |
| 6 | `[ST] / Public / Product / Detail-Price-Reference / Desktop` | same as `/san-pham/[slug]` | same as PDP; public price still deferred | P2 | Visual reference only unless business explicitly confirms public pricing. |
| 7 | `[ST] / Public / Service / Listing / Desktop` | `/dich-vu` | future `GET /public/services` | P2 | Service data foundation exists, but public contract is not part of first backend slice. |
| 8 | `[ST] / Public / Project / Listing / Desktop` | `/du-an` | future `GET /public/projects` | P2 | Project listing is future phase after product discovery. |
| 9 | `[ST] / Public / Project / Detail / Desktop` | `/du-an/[slug]` | future `GET /public/projects/:slug` | P2 | `project_gallery` exists in schema but code-backed public/detail surface is still a gap. |
| 10 | `[ST] / Public / Partner / Listing / Desktop` | `/doi-tac-thuong-hieu` | future public brand/partner routes | P2 | Brand foundation exists; partner ownership and public surface remain unclear. |
| 11 | `[ST] / Public / News / Listing / Desktop` | `/tin-tuc` | future `GET /public/news` | P2 | News typing is unresolved because current schema has `page_content`, not a confirmed news module. |
| 12 | `[ST] / Public / Contact / Desktop` | `/lien-he` | `GET /public/site-shell`, `POST /public/contact-requests` | P0 | Contact info + form are part of the first slice. |
| 13 | `[ST] / Public / Search / Results / Desktop` | `/tim-kiem` | product-only `q` on `GET /public/product-groups` for first slice; full search deferred | P2 | Full public search is deferred. Product-only query support is enough for first slice. |
| 14 | `[ST] / Popup / QuoteRequest / Desktop` | shared modal state | `POST /public/quote-requests` | P0 | Quote popup is part of the first slice. |
| 15 | `[ST] / State / Success / Desktop` | local success state | none required | P1 | Utility state for form submit success. |
| 16 | `[ST] / State / Error / Desktop` | local error state | none required | P1 | Utility state for form submit or page-level error. |
| 17 | `[ST] / Utility / 404 / Desktop` | `not-found.tsx` | optional shell only | P1 | Utility page, no new data domain required. |

## 3. Out-of-scope for now

The following must stay out of scope unless explicitly requested:

- News Detail
- Service Detail
- Brand Detail
- Partner Detail
- Mobile layouts
- Tablet layouts
- Empty states as separate screens
- Loading skeleton screens
- Advanced search
- Partner/certificate public feature expansion
- Full news/content system
- Cart / checkout / payment / order flow

## 4. Existing data/admin foundation

### Reasonably grounded by schema + admin docs

- `company_info`
- `company_social_link`
- `menu`
- `menu_item`
- `product_category`
- `brand`
- `product_group`
- `product_variant`
- `technical_document`
- `service`
- `project`
- `contact_request`
- `quote_request`

### Current backend/admin/public API situation

- `api/` exists and already contains admin-oriented domain modules for the foundations above.
- `admin/` exists as a standalone frontend runtime.
- `frontend/` exists as a folder only and is currently empty.
- `docs/api-contract.md` documents the admin/API surface and explicitly states that no public/content API route registration was found in the currently audited legacy/admin path.
- Public FE therefore cannot be started against a stable production API until a public facade is added in `api/`.

### Uncertain or gap areas

- `partner` admin/API surface
- `certificate` admin/API surface
- `project_gallery` code-backed surface
- news/content typing
- homepage hero source
- public media URL resolver
- technical document delivery
- quote payload exact rules

## 5. Public API MVP scope

### `GET /public/site-shell`

- Purpose: shared company info, logos, social links, header menu, footer menu
- Used by FE screens:
  - Home
  - Contact
  - Product Category
  - Product Listing
  - Product Detail
  - other routed pages with header/footer
- Implementation priority: P0
- Main source tables/modules:
  - `company_info`
  - `company_social_link`
  - `menu`
  - `menu_item`
  - `file_metadata`
  - likely reuse `website-settings` and `menu` domain logic in `api/src/modules`
- Key visibility rules:
  - singleton `company_info` row must be active and non-deleted
  - menu and menu items must be active and non-deleted
  - linked files must be active and non-deleted
- Open decisions:
  - homepage hero is deferred from this route for the first implementation
  - public media URL resolution is still unresolved

### `GET /public/product-categories`

- Purpose: category discovery for product browsing
- Used by FE screens:
  - Product Category
  - Home product discovery areas if reused later
- Implementation priority: P0
- Main source tables/modules:
  - `product_category`
  - `file_metadata`
  - likely reuse `product-category` logic in `api/src/modules/product-category`
- Key visibility rules:
  - `deleted_at IS NULL`
  - `status = 'active'`
  - public parent hierarchy must remain valid
- Open decisions:
  - default route returns all active categories with `parent_id`
  - root-only optimization is deferred

### `GET /public/product-groups`

- Purpose: product listing, product browsing, basic product search
- Used by FE screens:
  - Product Listing
  - Search Results in product-only mode for the first slice
  - Home featured/selected product areas later if reused
- Implementation priority: P0
- Main source tables/modules:
  - `product_group`
  - `product_category`
  - `brand`
  - `file_metadata`
  - thumbnail-first image logic
  - likely reuse `product-group` logic and related file/category/brand joins
- Key visibility rules:
  - `deleted_at IS NULL`
  - `status = 'active'`
  - `review_status = 'approved'`
  - `publish_status = 'published'`
  - valid active parent category and brand
- Open decisions:
  - no public price in first slice
  - first slice uses `thumbnail_file_id`, not first gallery image fallback

### `GET /public/product-groups/:slug`

- Purpose: public product detail page
- Used by FE screens:
  - Product Detail
  - Product Detail-Price-Reference as visual reference only
- Implementation priority: P0
- Main source tables/modules:
  - `product_group`
  - `product_variant`
  - `product_image`
  - `spec_group`
  - `product_spec`
  - `variant_spec_group`
  - `variant_spec`
  - `technical_document`
  - `brand`
  - `file_metadata`
  - likely reuse `product-group`, `product-variant`, `technical-document`, and file logic
- Key visibility rules:
  - same rules as listing for group and variants
  - `technical_document.is_public = true`
  - `technical_document.status = 'active'`
  - document file rows must be active and non-deleted
- Open decisions:
  - no public price in first slice
  - no direct document download URL until media delivery is resolved

### `POST /public/contact-requests`

- Purpose: public contact inquiry intake
- Used by FE screens:
  - Contact
- Implementation priority: P0
- Main source tables/modules:
  - `contact_request`
  - likely reuse `contact` module validation and persistence behavior
- Key visibility rules:
  - public route does not read protected content, but must write only validated data
  - no admin-only fields may be accepted from FE
- Open decisions:
  - rate-limit and anti-abuse implementation details
  - whether to return only created contact summary or more trace data

### `POST /public/quote-requests`

- Purpose: public RFQ / quote inquiry intake
- Used by FE screens:
  - Quote Popup
  - Product Detail CTA
  - Product Listing CTA if later connected
- Implementation priority: P0
- Main source tables/modules:
  - `quote_request`
  - `quote_item`
  - likely reuse `quote` module validation and persistence behavior
- Key visibility rules:
  - write only validated public fields
  - referenced `product_group_id` / `product_variant_id` must be valid when provided
- Open decisions:
  - `items[]` is optional
  - `source_page` is deferred because the current `quote_request` schema has no such field

## 6. Naming and display conventions

Future implementation must follow these conventions:

- API JSON uses `snake_case`.
- Do not expose admin-only implementation details unnecessarily.
- FE public routes use Vietnamese route names:
  - `/`
  - `/gioi-thieu`
  - `/san-pham`
  - `/san-pham/[slug]`
  - `/dich-vu`
  - `/du-an`
  - `/du-an/[slug]`
  - `/doi-tac-thuong-hieu`
  - `/tin-tuc`
  - `/lien-he`
  - `/tim-kiem`
- Images and files are optional and require safe fallback handling.
- Missing optional data should hide sections or show safe placeholders, not crash the page.
- Do not hardcode Figma production content into the final FE contract.
- Do not display public price unless business explicitly confirms it.

## 7. Frontend foundation plan

Because `frontend/` is empty, the intended starting foundation is:

- Next.js App Router
- TypeScript
- Tailwind CSS with CSS variables / tokens

### Recommended folders

- `app/`
- `components/`
- `features/`
- `lib/api/`
- `types/contracts/`
- `styles/tokens/`

### Route map

- `/`
- `/gioi-thieu`
- `/san-pham`
- `/san-pham/[slug]`
- `/dich-vu`
- `/du-an`
- `/du-an/[slug]`
- `/doi-tac-thuong-hieu`
- `/tin-tuc`
- `/lien-he`
- `/tim-kiem`
- quote popup as shared modal state
- success/error as local route or modal state depending flow
- `404` via `not-found.tsx`

### Layout shell plan

- Root app shell provides:
  - header
  - footer
  - base container system
  - site-wide quote trigger
- Shell must be driven by `GET /public/site-shell`
- Do not hardcode production hotline, email, logo, or menu tree

### API client plan

- Use typed fetch wrappers in `lib/api/`
- Use server component data fetching for read routes where appropriate
- Use client submit flows for contact and quote forms where appropriate
- Temporary mock data is allowed only for local UI scaffolding and must not become the production contract

### Component grouping based on Figma

- Shell:
  - Header
  - Footer
  - Quote trigger
- Product discovery:
  - Product category tiles
  - Product cards
  - Breadcrumb
  - Pagination
  - Search input
  - Filter panel
- Product detail:
  - Gallery
  - Summary panel
  - Variant selector
  - Shared spec groups
  - Technical document list
  - Related products
- Forms and utility:
  - Contact form
  - Quote form modal
  - Success / Error state
  - 404

### Design token starting point

- Build only the minimum tokens needed to support the 17 current desktop screens
- Start with:
  - color
  - typography
  - spacing
  - radius
  - elevation / shadow if used
- Do not over-build a design system before the first slice works

### Mock data policy

- Temporary mock data is allowed only to unblock local UI scaffolding
- It must never become the final production contract
- Route types and component props must always converge back to the documented public API contract

## 8. Backend implementation plan

Recommended order:

### 1. Public route namespace / facade

- Likely files/modules involved:
  - `api/src/app.module.ts`
  - new public-facing module namespace under `api/src/modules/public/` or equivalent
  - shared public DTO / query / mapper helpers
- Expected tests / manual verification:
  - confirm routes are public-facing and separate from admin `/song-thanh/...` routes
  - confirm no admin auth or RBAC dependency leaks into public facade
- Visibility rules to enforce:
  - central reusable public visibility checks
- Risks:
  - duplicating business logic instead of reusing existing domain services

### 2. `GET /public/site-shell`

- Likely files/modules involved:
  - `website-settings`
  - `menu`
  - `file`
  - public facade mapper
- Expected tests / manual verification:
  - menu tree shape
  - logo/favicon file mapping
  - singleton empty/null handling
- Visibility rules to enforce:
  - active company info, active social links, active menu items
- Risks:
  - mixing unresolved hero content into shell too early

### 3. `GET /public/product-categories`

- Likely files/modules involved:
  - `product-category`
  - `file`
  - public facade mapper
- Expected tests / manual verification:
  - root and child categories returned correctly
  - parent_id hierarchy preserved
  - inactive/deleted categories filtered out
- Visibility rules to enforce:
  - `deleted_at IS NULL`
  - `status = 'active'`
- Risks:
  - returning broken hierarchy when parent rows are inactive

### 4. `GET /public/product-groups`

- Likely files/modules involved:
  - `product-group`
  - `brand`
  - `product-category`
  - `file`
  - public listing query / mapper
- Expected tests / manual verification:
  - listing pagination
  - product-only query search via `q`
  - category and brand visibility dependency
  - thumbnail fallback behavior
- Visibility rules to enforce:
  - `deleted_at IS NULL`
  - `status = 'active'`
  - `review_status = 'approved'`
  - `publish_status = 'published'`
  - parent category / brand valid
- Risks:
  - leaking inactive or draft product rows
  - introducing public price accidentally

### 5. `GET /public/product-groups/:slug`

- Likely files/modules involved:
  - `product-group`
  - `product-variant`
  - `technical-document`
  - `file`
  - likely direct spec-query assembly if existing service does not already expose public-ready shape
- Expected tests / manual verification:
  - slug lookup
  - product not found vs not public behavior
  - variant filtering
  - technical document filtering
  - optional/missing image or document handling
- Visibility rules to enforce:
  - product visibility
  - variant visibility
  - technical document `is_public = true`
  - active/non-deleted document files
- Risks:
  - spec assembly complexity
  - document delivery ambiguity

### 6. `POST /public/contact-requests`

- Likely files/modules involved:
  - `contact`
  - public validation DTOs
  - optional rate-limit / abuse-protection helper
- Expected tests / manual verification:
  - valid payload accepted
  - invalid email / missing required fields rejected
  - trace fields recorded server-side only
- Visibility rules to enforce:
  - write route only; reject admin-only fields
- Risks:
  - spam / abuse without rate-limit protection

### 7. `POST /public/quote-requests`

- Likely files/modules involved:
  - `quote`
  - `product-group` / `product-variant` validation
  - public validation DTOs
  - optional rate-limit / abuse-protection helper
- Expected tests / manual verification:
  - general quote accepted without items
  - product-context quote accepted with valid item references
  - invalid product or variant references rejected
- Visibility rules to enforce:
  - write route only; validate references strictly
- Risks:
  - ambiguity around optional items
  - future confusion around source context if not documented clearly

## 9. Frontend implementation plan

Recommended order after the public API exists:

### 1. Scaffold frontend foundation

- Create app shell, route structure, API client layer, shared types
- No production data hardcoding

### 2. Tokens and global styles

- Set container system, typography scale, color tokens, spacing tokens
- Match the cleaned Figma desktop scope only

### 3. Header / Footer from site-shell

- First truly reusable FE milestone
- Requires `GET /public/site-shell`

### 4. Home minimal

- Start with shell + safe static/placeholder sections only if required
- Do not block product discovery slice on unresolved hero/service/project/news content

### 5. Product Category

- First clean API-driven discovery page
- Uses `GET /public/product-categories`

### 6. Product Listing

- Main discovery page
- Uses `GET /public/product-groups`

### 7. Product Detail

- Main product detail page
- Uses `GET /public/product-groups/:slug`

### 8. Quote popup

- Shared form modal
- Uses `POST /public/quote-requests`

### 9. Contact form

- Contact page info from shell
- Form submit via `POST /public/contact-requests`

### 10. Remaining visual pages from the 17-screen scope

- Implement visually only after their data contracts exist, or keep them as deferred pages
- Specifically:
  - About
  - Service Listing
  - Project Listing
  - Project Detail
  - Partner Listing
  - News Listing
  - Search Results

### Static / visual-first vs API-driven

- API-driven first:
  - shell
  - product category
  - product listing
  - product detail
  - quote popup
  - contact form
- Visual-first only when explicitly acceptable as temporary scaffolding:
  - home unresolved content blocks
  - about
  - service
  - project
  - partner
  - news
  - full search results

## 10. Risk register

| Risk | Impact | Mitigation | Owner / next action |
|---|---|---|---|
| Public API does not exist yet | FE cannot be implemented against real contract | Build backend public facade first | Backend |
| Media URL resolver is unclear | FE cannot safely display production media from stored files | Keep first slice on file metadata only; add resolver later | Backend / architecture |
| Product Detail Figma uses manual/absolute layout in places | Literal copy could create brittle FE layout | Implement clean CSS/grid responsive layout instead | Frontend |
| Public price policy is unclear | Wrong business exposure risk | Keep price out of first public slice | Product / business |
| Technical document delivery is unclear | PDP docs section may be incomplete or unusable | Return metadata only first; hide section if empty | Backend |
| Quote items optional vs required can drift | Inconsistent RFQ flow across entry points | Keep `items[]` optional in first slice and document entry-point behavior | Backend / frontend |
| News typing is unclear | News page cannot be built on stable contract | Keep news out of first backend slice | Product / backend |
| Partner / certificate ownership is unclear | Partner page and trust sections may be modeled incorrectly | Defer partner/certificate public implementation until ownership is confirmed | Product / backend |

## 11. Final recommendation

Do not add more Figma screens right now.

Do not code FE against fake production data as the final contract.

The next safe implementation step is:

1. start backend public API product discovery slice first
2. implement the 6 documented public routes under a dedicated public facade
3. then scaffold `frontend/` against those routes using the 17 Figma desktop screens as the current visual scope

This keeps the project aligned with:

- the source-of-truth documents
- the cleaned Figma scope
- the current empty state of `frontend/`
- the rule that public FE must not call admin `/song-thanh/...` APIs directly
