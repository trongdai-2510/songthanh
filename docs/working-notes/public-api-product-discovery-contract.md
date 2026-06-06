# Public API Product Discovery Contract

## 1. Overview

This document defines the first public website slice for Song Thanh:

- public site shell
- product category discovery
- product group listing
- product group detail by slug
- contact inquiry submit
- quote/RFQ submit

This is documentation and planning only.

This document does **not**:

- create or confirm that these public routes already exist
- modify `api/`, `admin/`, `frontend/`, `database/`, or legacy Strapi runtime
- create frontend code
- change schema, migrations, content types, or permission surfaces

## 2. Context

- Official visual source: Figma page `của chánh iu / cleanup-v1`
- Use only the existing 17 production desktop screens on that page
- Ignore all `[REF]` areas
- `frontend/` is currently empty
- `docs/working-notes/public-fe-cms-mapping-audit.md` already established that:
  - Figma is ready enough for FE visual handoff
  - product discovery has the strongest CMS/schema foundation
  - public API contract is still missing
  - public FE must not call `/song-thanh/...` admin APIs directly

## 3. Source of truth

Priority order for this document:

1. `AGENTS.md`
2. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
3. `database/ddl/song_thanh_physical_schema_v2.sql`
4. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
5. `docs/api-contract.md`
6. `docs/working-notes/public-fe-cms-mapping-audit.md`

Important constraints inherited from source documents:

- This project is a company website, not a full e-commerce platform
- No cart, checkout, payment, or online order flow
- `product_group` is the main public product entity
- `product_variant` stays under `product_group`
- review workflow and publish workflow must remain separate
- soft delete and parent visibility dependencies must be enforced
- public FE must not reuse AuthGuard-protected admin routes as its final contract

## 4. Route summary table

| Route | Method | Purpose | Primary source tables / modules | FE slice priority |
|---|---|---|---|---|
| `/public/site-shell` | `GET` | Header, footer, shared company info | `company_info`, `company_social_link`, `menu`, `menu_item`, `file_metadata` | P0 |
| `/public/product-categories` | `GET` | Product category discovery grid | `product_category`, `file_metadata` | P0 |
| `/public/product-groups` | `GET` | Product discovery listing | `product_group`, `product_category`, `brand`, `file_metadata`, optional `product_image` | P0 |
| `/public/product-groups/:slug` | `GET` | Product detail page | `product_group`, `product_variant`, `product_image`, `spec_group`, `product_spec`, `variant_spec_group`, `variant_spec`, `technical_document`, `brand`, `file_metadata` | P0 |
| `/public/contact-requests` | `POST` | Public contact inquiry intake | `contact_request` | P0 |
| `/public/quote-requests` | `POST` | Public RFQ / quote inquiry intake | `quote_request`, `quote_item` | P0 |

## 5. Shared response conventions

### 5.1 JSON naming

Use `snake_case` consistently.

Reason:

- schema columns already use `snake_case`
- existing admin contracts already use `snake_case`
- it avoids translation friction between database, API, and FE contracts

### 5.2 List response shape

When a route is list-oriented and requires pagination:

```json
{
  "items": [],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total": 0,
    "page_count": 0
  },
  "filters": {}
}
```

For non-paginated list routes such as category discovery, `pagination` may be omitted in the first slice if the route intentionally returns the full active set.

### 5.3 File summary shape

Where a media or document file is returned, use only fields grounded in the current schema and contracts:

```json
{
  "id": "uuid",
  "original_filename": "example.jpg",
  "mime_type": "image/jpeg",
  "storage_location": "r2",
  "stored_path": "path/in/storage"
}
```

Open question:

- whether FE should receive `stored_path` directly
- or whether the public runtime should translate it into a public media URL

This document does **not** invent `url`, `public_url`, or `signed_url` as confirmed fields.

### 5.4 Empty and partial data

If optional data is missing:

- do not fail the whole page if a non-critical image/file is missing
- omit the section when the section has no meaningful content
- keep required product identity fields stable so listing/detail still render

### 5.5 Standard error categories

Recommended public error families:

- `400 Bad Request` for invalid query/body
- `404 Not Found` for missing or non-public resources
- `409 Conflict` for invalid state or reference mismatch
- `429 Too Many Requests` for form abuse/rate-limit
- `500 Internal Server Error` for unexpected server failure

This document does not prescribe an exact global error envelope yet.

## 6. Visibility rules

All public routes in this slice must enforce:

- `deleted_at IS NULL`
- `status = 'active'` where applicable
- `review_status = 'approved'` where applicable
- `publish_status = 'published'` where applicable
- valid public parent category / brand / product group dependencies
- `technical_document.is_public = true` if technical documents are returned
- referenced `file_metadata` rows must be active / non-deleted

Additional dependency rules:

- a `product_group` must not appear publicly if its parent `product_category` is inactive or deleted
- a `product_group` brand summary must not be returned as public branding if the parent `brand` is inactive or deleted
- a `product_variant` must not appear publicly if its parent `product_group` is not public
- a `technical_document` must not appear publicly if its parent product is not public

## 7. Detailed contract: `GET /public/site-shell`

### Purpose

Provide shared public website shell data:

- company logo
- header menu
- footer menu
- company info
- social links

### Source tables / modules

- `company_info`
- `company_social_link`
- `menu`
- `menu_item`
- `file_metadata`
- admin reference surfaces:
  - `GET /song-thanh/website-settings`
  - `GET /song-thanh/menus`
  - `GET /song-thanh/menus/:id`

### Query parameters

None required for the first slice.

### Response shape

```json
{
  "company_info": {
    "id": "uuid",
    "display_name": "Song Thanh",
    "legal_name": "Song Thanh ...",
    "hotline": "string",
    "email": "string",
    "address": "string",
    "map_embed_code": "string | null",
    "working_hours_from": "HH:mm:ss | null",
    "working_hours_to": "HH:mm:ss | null",
    "logo_file_id": "uuid | null",
    "favicon_file_id": "uuid | null",
    "logo_file": {
      "id": "uuid",
      "original_filename": "string",
      "mime_type": "string",
      "storage_location": "local | r2 | other",
      "stored_path": "string"
    } | null,
    "favicon_file": {
      "id": "uuid",
      "original_filename": "string",
      "mime_type": "string",
      "storage_location": "local | r2 | other",
      "stored_path": "string"
    } | null
  } | null,
  "social_links": [
    {
      "id": "uuid",
      "platform": "string",
      "label": "string",
      "url": "string",
      "sort_order": 0,
      "status": "active | inactive"
    }
  ],
  "header_menu": {
    "id": "uuid",
    "name": "string",
    "position": "header",
    "items": [
      {
        "id": "uuid",
        "parent_id": "uuid | null",
        "title": "string",
        "link_type": "internal | external | anchor | group",
        "link_target": "string | null",
        "sort_order": 0,
        "children": []
      }
    ]
  } | null,
  "footer_menu": {
    "id": "uuid",
    "name": "string",
    "position": "footer",
    "items": []
  } | null
}
```

### Required FE fields

- `company_info.display_name`
- `company_info.hotline`
- `header_menu.items`

### Optional FE fields

- `company_info.logo_file`
- `company_info.favicon_file`
- `company_info.email`
- `company_info.address`
- `company_info.map_embed_code`
- `social_links`
- `footer_menu`

### Fallback behavior

- if logo file is missing, FE falls back to text brand name
- if footer menu is missing, render company info block only
- if social links are empty, hide the social link cluster
- if `company_info` is null, FE may still render empty shell scaffolding, but implementation should treat this as a high-priority content issue

### Validation rules

- only one active `company_info` singleton may be returned
- only active, non-deleted social links may be returned
- only active, non-deleted menus and menu items may be returned
- menu item tree must not include archived children

### Error responses

- `404` if no active public shell data exists and the runtime chooses hard failure
- alternatively `200` with `company_info: null` and null menus is allowed only if the product explicitly wants a soft-empty shell behavior

Open question:

- should this route hard fail when the singleton is missing, or soft-return nulls like admin settings does?

### Security / rate-limit notes

- public GET route
- cacheable at CDN layer if desired
- no admin identifiers such as `created_by` / `updated_by` should be returned

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/website-settings`
- `GET /song-thanh/website-settings/social-links`
- `GET /song-thanh/menus`
- `GET /song-thanh/menus/:id`

### Open questions

- should homepage hero configuration also live here, or in a separate homepage route later?
- should FE receive a resolved media URL or only file metadata?

## 8. Detailed contract: `GET /public/product-categories`

### Purpose

Provide product category discovery data for:

- Home category section
- Product Category screen
- Product Listing entry point filters

### Source tables / modules

- `product_category`
- `file_metadata`
- admin reference surface:
  - `GET /song-thanh/product-categories`

### Query parameters

For the first slice:

- no query parameters required

Optional future-safe parameters, not required now:

- `parent_id`
- `q`

### Response shape

```json
{
  "items": [
    {
      "id": "uuid",
      "name": "string",
      "slug": "string",
      "parent_id": "uuid | null",
      "description": "string | null",
      "icon_file_id": "uuid | null",
      "sort_order": 0,
      "status": "active",
      "icon_file": {
        "id": "uuid",
        "original_filename": "string",
        "mime_type": "string",
        "storage_location": "local | r2 | other",
        "stored_path": "string"
      } | null
    }
  ]
}
```

### Required FE fields

- `id`
- `name`
- `slug`

### Optional FE fields

- `description`
- `icon_file`
- `parent_id`
- `sort_order`

### Fallback behavior

- if `icon_file` is missing, render text-only category tile
- if `description` is missing, hide secondary description text
- if there are no active public categories, FE should render an empty product discovery state, but this state is out of current visual MVP scope and should not be generated as a new screen yet

### Visibility rules

- `product_category.deleted_at IS NULL`
- `product_category.status = 'active'`
- if `parent_id` is not null, the parent category must also be active and non-deleted
- if `icon_file_id` is present, the referenced file must be active and non-deleted

### Validation rules

- no archived or deleted categories in the result
- no orphaned categories whose active parent chain is broken

### Error responses

- `500` on query failure
- `200` with empty `items` if no public categories are available

### Security / rate-limit notes

- public GET route
- cacheable

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/product-categories`
- `GET /song-thanh/product-categories/:id`

### Open questions

- should the first slice return all active categories or only root / level-2 categories curated for the public website?
- should category image use `icon_file_id` only, or is there another image slot planned later?

## 9. Detailed contract: `GET /public/product-groups`

### Purpose

Provide public product discovery listing for:

- Product Listing screen
- Product Category screen when category tiles drill into a list
- Search-ready product discovery foundation

### Source tables / modules

- `product_group`
- `product_category`
- `brand`
- `product_image` (optional summary source)
- `file_metadata`
- admin reference surfaces:
  - `GET /song-thanh/product-groups`
  - `GET /song-thanh/brands`
  - `GET /song-thanh/product-categories`

### Query parameters

- `q?: string`
- `category_id?: uuid`
- `brand_id?: uuid`
- `page?: number` default `1`
- `page_size?: number` default `20`, max recommended `40`

Do not add public sort parameters in the first slice unless explicitly needed.

### Response shape

```json
{
  "items": [
    {
      "id": "uuid",
      "name": "string",
      "slug": "string",
      "category_id": "uuid",
      "category_name": "string | null",
      "category_level_1_id": "uuid | null",
      "category_level_1_name": "string | null",
      "category_level_2_id": "uuid | null",
      "category_level_2_name": "string | null",
      "brand_id": "uuid | null",
      "brand_name": "string | null",
      "short_description": "string | null",
      "detailed_description": "string | null",
      "thumbnail_file_id": "uuid | null",
      "thumbnail_file": {
        "id": "uuid",
        "original_filename": "string",
        "mime_type": "string",
        "storage_location": "local | r2 | other",
        "stored_path": "string"
      } | null,
      "review_status": "approved",
      "publish_status": "published",
      "status": "active",
      "sort_order": 0,
      "variant_count": 0,
      "document_count": 0
    }
  ],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total": 0,
    "page_count": 0
  },
  "filters": {
    "q": "string | null",
    "category_id": "uuid | null",
    "brand_id": "uuid | null"
  }
}
```

### Required FE fields

- `id`
- `name`
- `slug`
- `category_id`

### Optional FE fields

- `brand_name`
- `short_description`
- `thumbnail_file`
- `variant_count`
- `document_count`

### Fallback behavior

- if `thumbnail_file` is missing, render image placeholder frame or text-first card
- if `short_description` is missing, render title-only or title + metadata
- if `brand_name` is missing, hide brand label
- if `document_count = 0`, do not imply technical docs availability on the card

### Visibility rules

- `product_group.deleted_at IS NULL`
- `product_group.status = 'active'`
- `product_group.review_status = 'approved'`
- `product_group.publish_status = 'published'`
- parent `product_category` must be active and non-deleted
- if `brand_id` is present, parent `brand` must be active and non-deleted
- `thumbnail_file` must be active and non-deleted if present

### Validation rules

- `page >= 1`
- `1 <= page_size <= 40`
- `category_id` must reference an active public category if provided
- `brand_id` must reference an active public brand if provided

### Error responses

- `400` invalid query params
- `404` optional if a filter references a category/brand that does not exist
- `200` with empty `items` if no results match

### Security / rate-limit notes

- public GET route
- cacheable with query-aware caching

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/product-groups`
- `GET /song-thanh/brands`
- `GET /song-thanh/product-categories`

### Open questions

- should list cards use `thumbnail_file_id` only, or can they fall back to first active `product_image`?
- should variant counts and document counts always be returned, or can they be omitted for performance?

## 10. Detailed contract: `GET /public/product-groups/:slug`

### Purpose

Provide the public Product Detail Page data.

### Source tables / modules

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
- admin reference surfaces:
  - `GET /song-thanh/product-groups/:id`
  - `GET /song-thanh/product-variants`
  - `GET /song-thanh/technical-documents`

### Query parameters

None required in the first slice.

### Response shape

```json
{
  "product_group": {
    "id": "uuid",
    "name": "string",
    "slug": "string",
    "category_id": "uuid",
    "category_name": "string | null",
    "brand_id": "uuid | null",
    "brand_name": "string | null",
    "short_description": "string | null",
    "detailed_description": "string | null",
    "thumbnail_file_id": "uuid | null",
    "thumbnail_file": {
      "id": "uuid",
      "original_filename": "string",
      "mime_type": "string",
      "storage_location": "local | r2 | other",
      "stored_path": "string"
    } | null,
    "review_status": "approved",
    "publish_status": "published",
    "status": "active",
    "sort_order": 0
  },
  "brand": {
    "id": "uuid",
    "name": "string",
    "slug": "string",
    "logo_file_id": "uuid | null",
    "logo_file": {
      "id": "uuid",
      "original_filename": "string",
      "mime_type": "string",
      "storage_location": "local | r2 | other",
      "stored_path": "string"
    } | null
  } | null,
  "images": [
    {
      "id": "uuid",
      "product_group_id": "uuid",
      "file_id": "uuid",
      "alt_text": "string | null",
      "sort_order": 0,
      "file": {
        "id": "uuid",
        "original_filename": "string",
        "mime_type": "string",
        "storage_location": "local | r2 | other",
        "stored_path": "string"
      }
    }
  ],
  "variants": [
    {
      "id": "uuid",
      "product_group_id": "uuid",
      "external_code": "string | null",
      "sku": "string",
      "model_code": "string | null",
      "variant_name": "string",
      "public_price_mode": "public_price | contact_for_quote",
      "public_price_amount": 0,
      "sort_order": 0,
      "spec_groups": [
        {
          "id": "uuid",
          "group_name": "string",
          "sort_order": 0,
          "items": [
            {
              "id": "uuid",
              "spec_name": "string",
              "spec_value": "string",
              "sort_order": 0
            }
          ]
        }
      ]
    }
  ],
  "shared_spec_groups": [
    {
      "id": "uuid",
      "group_name": "string",
      "sort_order": 0,
      "items": [
        {
          "id": "uuid",
          "spec_name": "string",
          "spec_value": "string",
          "sort_order": 0
        }
      ]
    }
  ],
  "technical_documents": [
    {
      "id": "uuid",
      "product_group_id": "uuid",
      "product_variant_id": "uuid | null",
      "document_name": "string",
      "document_type": "datasheet | manual | catalogue | certificate | other",
      "file_id": "uuid",
      "version": "string | null",
      "is_public": true,
      "sort_order": 0,
      "file": {
        "id": "uuid",
        "original_filename": "string",
        "mime_type": "string",
        "storage_location": "local | r2 | other",
        "stored_path": "string"
      }
    }
  ]
}
```

### Required FE fields

- `product_group.id`
- `product_group.name`
- `product_group.slug`

### Optional FE fields

- `brand`
- `images`
- `variants`
- `shared_spec_groups`
- `technical_documents`
- `short_description`
- `detailed_description`

### Fallback behavior

- if `images` is empty, fall back to `thumbnail_file` if available
- if both `images` and `thumbnail_file` are missing, render text-first PDP without gallery
- if `variants` is empty, hide variant selector
- if `shared_spec_groups` and variant `spec_groups` are both empty, hide specs section
- if `technical_documents` is empty, hide technical documents section
- if `brand.logo_file` is missing, render brand text only

### Visibility rules

- `product_group` must pass full public visibility checks
- `variants` must each satisfy:
  - `deleted_at IS NULL`
  - `status = 'active'`
  - `review_status = 'approved'`
  - `publish_status = 'published'`
- `technical_documents` must each satisfy:
  - `deleted_at IS NULL`
  - `status = 'active'`
  - `is_public = true`
- `product_image` rows must be active / non-deleted
- referenced files must be active / non-deleted

### Validation rules

- slug must match one active public `product_group`
- if a `technical_document.product_variant_id` is present, it must belong to the same `product_group`

### Error responses

- `404` if slug does not resolve to a public product group
- `500` on aggregation failure

### Security / rate-limit notes

- public GET route
- cacheable
- do not expose internal admin user IDs

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/product-groups/:id`
- `GET /song-thanh/product-variants`
- `GET /song-thanh/technical-documents`
- any file admin endpoint as a public media delivery shortcut

### Open questions

- should the public route expose one default selected variant or only the array?
- does FE need direct file delivery URLs for technical documents in this slice?
- should `public_price_mode/public_price_amount` be exposed now, or kept hidden until business confirms the public pricing policy?

## 11. Detailed contract: `POST /public/contact-requests`

### Purpose

Create a public contact inquiry only.

This is **not** an order, cart, or checkout action.

### Source tables / modules

- `contact_request`
- admin reference surfaces:
  - `GET /song-thanh/contacts`
  - `GET /song-thanh/contacts/:id`

### Request body

```json
{
  "full_name": "string",
  "phone": "string",
  "email": "string | null",
  "company_name": "string | null",
  "message": "string",
  "source_page": "string | null"
}
```

### Response shape

```json
{
  "contact_request": {
    "id": "uuid",
    "full_name": "string",
    "phone": "string",
    "email": "string | null",
    "company_name": "string | null",
    "message": "string",
    "source_page": "string | null",
    "status": "new",
    "created_at": "timestamp"
  }
}
```

### Required FE fields

- `full_name`
- `phone`
- `message`

### Optional FE fields

- `email`
- `company_name`
- `source_page`

### Fallback behavior

- if `email` is omitted, request is still valid
- if `company_name` is omitted, request is still valid
- if `source_page` is omitted, backend may still accept the request, but FE should send it when possible for traceability

### Visibility rules

Not applicable as a read route, but the created record must use the existing schema defaults:

- `status = 'new'`
- `deleted_at = NULL`

### Validation rules

Grounded in current schema:

- `full_name` must be non-blank
- `phone` must be non-blank
- `email`, if provided, must match the existing email format rule
- `message` must be non-blank

### Error responses

- `400` invalid body or validation failure
- `429` rate limited / spam protection
- `500` server error

### Security / rate-limit notes

- public POST route
- should capture `ip_address` and `user_agent` server-side because schema supports them
- should apply rate limiting
- captcha / anti-bot strategy is an open question

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/contacts`
- `GET /song-thanh/contacts/:id`
- `PUT /song-thanh/contacts/:id/status`
- `PUT /song-thanh/contacts/:id/assignee`
- `POST /song-thanh/contacts/:id/internal-notes`

### Open questions

- is `source_page` required by business for reporting, or only recommended?
- is there any additional abuse screening beyond rate limit and IP capture?

## 12. Detailed contract: `POST /public/quote-requests`

### Purpose

Create a public quote inquiry / RFQ.

This is **not**:

- cart submission
- checkout
- payment
- online order placement

### Source tables / modules

- `quote_request`
- `quote_item`
- `product_group`
- `product_variant`
- admin reference surfaces:
  - `GET /song-thanh/quotes`
  - `GET /song-thanh/quotes/:id`

### Request body

```json
{
  "full_name": "string",
  "company_name": "string | null",
  "phone": "string",
  "email": "string | null",
  "address": "string | null",
  "message": "string | null",
  "items": [
    {
      "product_group_id": "uuid",
      "product_variant_id": "uuid | null",
      "quantity": 1,
      "notes": "string | null"
    }
  ]
}
```

### Response shape

```json
{
  "quote_request": {
    "id": "uuid",
    "full_name": "string",
    "company_name": "string | null",
    "phone": "string",
    "email": "string | null",
    "address": "string | null",
    "message": "string | null",
    "status": "new",
    "created_at": "timestamp"
  },
  "items": [
    {
      "id": "uuid",
      "quote_request_id": "uuid",
      "product_group_id": "uuid",
      "product_variant_id": "uuid | null",
      "quantity": 1,
      "notes": "string | null"
    }
  ]
}
```

### Required FE fields

- `full_name`
- `phone`

### Optional FE fields

- `company_name`
- `email`
- `address`
- `message`
- `items`
- each item `quantity`
- each item `notes`

### Fallback behavior

- if `items` is empty or omitted, the request may still be accepted as a general RFQ, subject to business confirmation
- if `product_variant_id` is omitted, the request may still target a `product_group`
- if `quantity` is omitted, backend may store `null`

### Visibility rules

For referenced product selections:

- if `items` are supplied, referenced `product_group` must be active, non-deleted, approved, and published
- referenced `product_variant`, if supplied, must belong to the selected `product_group` and also be active, non-deleted, approved, and published

### Validation rules

Grounded in current schema:

- `full_name` must be non-blank
- `phone` must be non-blank
- `email`, if provided, must match existing email format
- `quantity`, if provided, must be greater than `0`
- `product_group_id`, if provided in an item, must exist
- `product_variant_id`, if provided, must belong to the same `product_group`

### Error responses

- `400` invalid body or validation failure
- `404` referenced `product_group` or `product_variant` not found
- `409` variant-group mismatch or invalid public visibility state
- `429` rate limited / spam protection
- `500` server error

### Security / rate-limit notes

- public POST route
- should capture `ip_address` and `user_agent` server-side
- should apply rate limiting
- captcha / anti-bot strategy is an open question

### Admin APIs that must NOT be reused directly

- `GET /song-thanh/quotes`
- `GET /song-thanh/quotes/:id`
- `PUT /song-thanh/quotes/:id/status`
- `PUT /song-thanh/quotes/:id/assignee`
- `POST /song-thanh/quotes/:id/internal-notes`

### Open questions

- are quote requests allowed without `items`, or must at least one item be present when coming from PDP/listing?
- should FE send `source_page` for quote requests as well, even though current `quote_request` schema does not include that field?

## 13. Contact / quote validation rules

### Contact request

Minimum required:

- `full_name`
- `phone`
- `message`

Recommended:

- `source_page`

### Quote request

Minimum required:

- `full_name`
- `phone`
- `email`

Recommended:

- `items`

Item-level validation:

- `product_group_id` required if an item object is submitted
- `product_variant_id` optional
- `quantity` optional, but if present must be a positive integer

### Shared security rules

- trim string input
- reject blank strings for required fields
- apply server-side rate limiting
- log IP and user agent
- treat spam screening and captcha as unresolved contract questions

## 14. Frontend Foundation Plan

### 14.1 Recommended frontend stack

Recommended baseline:

- Next.js App Router
- TypeScript
- Tailwind CSS with CSS variables for tokens

Reason:

- matches project direction in `AGENTS.md`
- works well for server component data fetching
- works well for route-first public website structure
- allows clean responsive implementation without copying Figma absolute layout behavior

### 14.2 Recommended folder structure

```txt
frontend/
  app/
    (public)/
      page.tsx
      gioi-thieu/page.tsx
      san-pham/page.tsx
      san-pham/[slug]/page.tsx
      dich-vu/page.tsx
      du-an/page.tsx
      du-an/[slug]/page.tsx
      doi-tac-thuong-hieu/page.tsx
      tin-tuc/page.tsx
      lien-he/page.tsx
      tim-kiem/page.tsx
      not-found.tsx
    api/                     // only if FE-side route handlers are needed later
  components/
    layout/
    ui/
    states/
  features/
    site-shell/
    product-categories/
    product-groups/
    product-detail/
    contact-request/
    quote-request/
  lib/
    api/
      fetcher.ts
      public-site-shell.ts
      public-product-categories.ts
      public-product-groups.ts
      public-contact-requests.ts
      public-quote-requests.ts
    format/
    guards/
  types/
    contracts/
      public-site-shell.ts
      public-product-categories.ts
      public-product-groups.ts
      public-contact-requests.ts
      public-quote-requests.ts
  styles/
    globals.css
    tokens.css
```

### 14.3 API client plan

- use typed fetch wrappers in `lib/api`
- prefer server component data fetching for:
  - site shell
  - product category discovery
  - product group listing
  - product detail
- use client-side submit handlers for:
  - contact request form
  - quote request form
- mock adapter is allowed only as a temporary development fallback
- mock adapter must never become the final production contract

### 14.4 Design handoff notes from Figma

- source page: `của chánh iu / cleanup-v1`
- use only the 17 production desktop screens
- ignore all `[REF]` areas
- all images in Figma are placeholders only
- Product Detail Figma contains some manual / absolute positioning after cleanup intervention
- FE should implement clean responsive CSS/grid layouts instead of copying absolute structure

## 15. FE route mapping

### 15.1 Route mapping for the 17 current screens

| Figma screen | FE route / state mapping | MVP status |
|---|---|---|
| Home | `/` | MVP |
| Company / About | `/gioi-thieu` | MVP visual scope |
| Product Category | `/san-pham` | MVP |
| Product Listing | `/san-pham` | MVP |
| Product Detail | `/san-pham/[slug]` | MVP |
| Product Detail-Price-Reference | `/san-pham/[slug]` visual reference variant only | MVP visual reference |
| Service Listing | `/dich-vu` | MVP visual scope |
| Project Listing | `/du-an` | MVP visual scope |
| Project Detail | `/du-an/[slug]` | MVP visual scope |
| Partner Listing | `/doi-tac-thuong-hieu` | MVP visual scope |
| News Listing | `/tin-tuc` | MVP visual scope |
| Contact | `/lien-he` | MVP visual scope |
| Search Results | `/tim-kiem` | MVP visual scope |
| Quote Popup | shared modal / overlay, no dedicated path required in first slice | MVP UI pattern |
| Success | form success state, local UI state or modal state | MVP UI pattern |
| Error | form error state, local UI state or modal state | MVP UI pattern |
| 404 | `not-found.tsx` | MVP |

### 15.2 Which 17 screens are in MVP scope

All 17 current production desktop screens are in **visual MVP scope** for handoff.

However, API-backed implementation priority in the first slice is narrower:

- `/`
- `/san-pham`
- `/san-pham/[slug]`
- contact / quote entry points
- shared shell

### 15.3 Future phase items that must not be generated now

- News Detail
- Service Detail
- Brand Detail
- Mobile layouts
- Empty states as separate new screens
- Loading states as separate new screens

These may be implemented later, but they are not part of the current visual source scope.

## 16. Frontend Display Requirements

### 16.1 Required fields for stable rendering

#### Site shell

- `company_info.display_name`
- `company_info.hotline`
- header menu items

#### Product category

- `id`
- `name`
- `slug`

#### Product group card

- `id`
- `name`
- `slug`
- `category_id`

#### Product detail

- `product_group.id`
- `product_group.name`
- `product_group.slug`

#### Contact submit

- `full_name`
- `phone`
- `message`

#### Quote submit

- `full_name`
- `phone`

### 16.2 Optional fields

- all images and file summaries
- descriptions
- brand summary
- product variants
- spec groups
- technical documents
- social links
- company email/address/map

### 16.3 Fallback behavior

- missing logo -> render text brand fallback
- missing category image -> render text-only tile
- missing product thumbnail -> render image placeholder area, keep card size stable
- missing PDP gallery -> fall back to thumbnail; if none, hide gallery
- missing brand logo -> render brand text only
- missing specs -> hide specs section
- missing technical documents -> hide document section
- missing service/project/news image -> render card with text-only or neutral media placeholder
- missing contact map -> hide map block, keep contact info block visible

### 16.4 Empty data behavior

- do not crash when arrays are empty
- hide sections that have no usable items
- avoid rendering fake production placeholders as real content
- empty states are not part of current screen generation scope, so implementation may use minimal generic empty containers until visual states are explicitly designed

### 16.5 Text truncation guidance

- product card titles: max 2 lines
- short descriptions / excerpts: max 2-3 lines
- long PDP text: no forced truncation in main description block
- menu labels: never wrap if avoidable

### 16.6 Section hide / show rules

- hide gallery section if no gallery images exist
- hide variants selector if no public variants exist
- hide specs section if there are no shared or variant specs
- hide technical documents if none pass public visibility rules
- hide social links block if empty
- hide map if `map_embed_code` is null

### 16.7 JSON naming convention

- use `snake_case` end-to-end
- avoid mixed `camelCase` / `snake_case` contracts in the first slice

## 17. Out-of-scope items

Out of scope for this document and first public slice:

- cart
- checkout
- payment
- online order flow
- order history
- customer account
- marketplace behavior
- inventory or warehouse flows
- admin-side editing features
- mobile-specific screen generation
- detail routes not represented in the 17 current production screens

## 18. Open questions

1. Should `/public/site-shell` also carry homepage hero configuration, or should homepage get its own future route?
2. Should public image/file responses expose `stored_path` only, or a resolved public media URL?
3. Should `/public/product-categories` return all active categories or only curated public levels?
4. Should product cards use `thumbnail_file_id` only, or fallback to first active `product_image`?
5. Should PDP expose public price fields now, or keep them hidden until business confirms the rule?
6. How should technical documents be delivered publicly: metadata only, direct path, or signed file delivery?
7. Are quote requests valid without any `items`, or should at least one RFQ item be required when submitted from product flows?
8. Should quote requests carry `source_page`, even though `quote_request` currently lacks that field?
9. What is the search scope for phase 1: product only, or product + project + service + content?
10. How should `page_content` be filtered into `/tin-tuc` without a dedicated content type field in current schema?

## 19. Recommended next implementation step

Recommended next step:

1. Review and approve this public contract note
2. Choose the exact public response envelope policy
3. Confirm open questions for:
   - media delivery field
   - homepage hero source
   - quote payload rules
   - product price visibility
4. Then create API implementation tasks only for:
   - `GET /public/site-shell`
   - `GET /public/product-categories`
   - `GET /public/product-groups`
   - `GET /public/product-groups/:slug`
   - `POST /public/contact-requests`
   - `POST /public/quote-requests`

Recommended first coded vertical slice after approval:

- site shell
- product category discovery
- product listing
- product detail by slug
- quote/contact entry point
