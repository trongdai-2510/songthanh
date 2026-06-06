# Public API Product Discovery Decisions

## 1. Purpose

This note locks the minimum implementation decisions for the first public website slice documented in:

- `docs/working-notes/public-api-product-discovery-contract.md`

This note is intentionally narrow. It does not create routes, code, schema changes, or frontend files.

## 2. Scope

These decisions apply only to the first public slice:

- `GET /public/site-shell`
- `GET /public/product-categories`
- `GET /public/product-groups`
- `GET /public/product-groups/:slug`
- `POST /public/contact-requests`
- `POST /public/quote-requests`

## 3. Locked decisions

| Topic | Status | Decision | Reason | Implementation impact | Deferred follow-up |
|---|---|---|---|---|---|
| Response envelope | Locked | List routes use `{ items, pagination?, filters? }`. Detail routes use named root objects. Submit routes return named created objects. | Matches the current planning contract, keeps list/detail/form responses consistent, and stays close to existing admin contract conventions without copying admin envelopes directly. | FE can implement stable typed contracts now for list, detail, and form-submit paths. Backend can keep a simple route-by-route response model. | A global public error envelope is still deferred. |
| Media delivery | Locked | First slice returns file metadata only, including `stored_path`. Do not assume a public `media_url` field yet. | No confirmed public media URL resolver is documented in the current project sources. Returning a derived URL now would invent contract behavior. | FE must treat media as file metadata input. Backend implementation needs only safe file joins, not public URL generation. | Add a dedicated public media URL resolver later if the API layer defines one safely. |
| Homepage hero in `/public/site-shell` | Deferred | Do not include homepage hero data in the first implementation of `/public/site-shell`. | Hero source is not locked clearly enough between banner/page-content style sources. Site shell is already valuable without coupling it to unresolved homepage content ownership. | FE shell work can proceed without blocking on hero content. Home hero may stay as visual placeholder in early FE scaffolding. | Confirm whether homepage hero belongs to `banner`, `page_content`, or another content source before adding it. |
| Product category scope | Locked | `GET /public/product-categories` returns all active public categories, not root-only categories. Include `parent_id` and `sort_order`. | The schema already supports hierarchy through `parent_id`. Returning the full active set avoids inventing a root-only contract and lets FE build tree or flat discovery views. | FE can build top-level and nested category views from one route. Backend must enforce category visibility on every returned row. | If UX later needs root-only optimization, add an explicit query option instead of changing the default behavior. |
| Product listing image fallback | Locked | First slice uses `thumbnail_file_id` and joined file metadata only. Do not fallback to first `product_image` in listing yet. | `thumbnail_file_id` is already explicit in schema and admin contracts. Pulling first gallery image adds more join and ordering assumptions than needed for the first slice. | FE must show placeholder/fallback UI when thumbnail is missing. Backend listing query stays simpler and safer. | Later enhancement may add first active `product_image` fallback after cover-image rules are documented. |
| Product price visibility | Locked | Do not expose product price in the first public slice. Treat the Product Detail Price Reference Figma screen as visual reference only. | This project is not an e-commerce flow, and public price exposure is a business decision that is not confirmed for the first slice. `public_price_mode` exists in schema, but public exposure is still a separate decision. | FE product discovery and PDP must render quote-first behavior, not public pricing. Backend should not include public price fields in the first public contract. | Revisit only after business explicitly confirms public price policy. |
| Technical documents | Locked | Return technical document metadata only when `technical_document` can be joined safely and filtered by `is_public = true`, active status, and active file metadata. Do not expose direct download URL yet. Hide the FE section if empty. | The schema supports `technical_document` and `is_public`, so document listing is grounded. Direct file delivery is still unresolved because public media URL behavior is not locked. | Backend can include public document rows in PDP now. FE can render a documents section only when data exists. | Confirm public file delivery strategy and whether document preview/download UX needs additional fields later. |
| Quote request items rule | Locked | `items[]` is optional. General quote submissions may have no items. Product-context quote submissions should include `product_group_id` when available and `product_variant_id` only when valid in context. | `quote_request` and `quote_item` schema already support both a general inquiry and a product-context inquiry. Making `items[]` mandatory would overconstrain the generic popup flow. | Backend must accept both general and product-context quote submissions. FE popup can work from global CTA and PDP/listing CTA without branching into separate contracts. | If business later requires at least one product item for specific entry points, enforce that in FE flow rules, not in the base route contract. |
| Quote source_page | Deferred | Do not add a new schema field. Do not overload `message` automatically for source tracking in the first slice. | `quote_request` does not currently include `source_page`. Overloading `message` would mix user intent with system context and create inconsistent data quality. | FE and backend can implement quote submit without source tracking dependency. | Add explicit quote source tracking only after schema and contract support it intentionally. |
| Public search | Locked | Full public search is out of the first backend implementation. Basic product search is handled by `q` on `GET /public/product-groups`. | Search scope across products/projects/news/pages is still unresolved. Product discovery is the strongest grounded slice and already needs a query parameter. | FE can implement search input for product discovery now without waiting for cross-domain search. Backend only needs product-group text search in the first slice. | Define a separate `GET /public/search` contract later if cross-domain search is approved. |

## 4. Implementation note

These decisions intentionally keep the first slice narrow:

- shell data
- product categories
- product listing
- product detail by slug
- contact submit
- quote submit

Anything outside this boundary should stay deferred until the current public slice is implemented and verified.
