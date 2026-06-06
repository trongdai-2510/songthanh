# Frontend Public Implementation Rules

## 1. Frontend source of truth

Use the following as the public frontend source of truth:

- `AGENTS.md`
- `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
- `database/ddl/song_thanh_physical_schema_v2.sql`
- `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
- `docs/api-contract.md`
- `docs/working-notes/public-fe-cms-mapping-audit.md`
- `docs/working-notes/public-api-product-discovery-contract.md`
- `docs/working-notes/public-api-product-discovery-decisions.md`
- `docs/working-notes/public-website-mvp-implementation-checkpoint.md`

Figma rules:

- official visual source: page `của chánh iu / cleanup-v1`
- use only the 17 current production desktop screens
- ignore all `[REF]` areas
- all Figma images and logos are placeholders only
- Product Detail in Figma has some manual / absolute layout risk; frontend must implement clean responsive CSS/grid layout instead of copying absolute positioning literally

## 2. Scope for first frontend implementation

### In scope

- Home
- Product Category
- Product Listing
- Product Detail
- Contact
- Quote popup
- Header / Footer
- Success / Error / 404 states as local UI states

### Visual-only or deferred

- About
- Service Listing
- Project Listing
- Project Detail
- Partner Listing
- News Listing
- Search Results

### Out of scope

- News Detail
- Service Detail
- Brand Detail
- Partner Detail
- Mobile layouts
- Tablet layouts
- Empty states as separate screens
- Loading skeleton screens
- Cart
- Checkout
- Payment
- Order flow
- Customer account

## 3. Stack rules

- Use Next.js App Router
- Use TypeScript
- Use Tailwind CSS plus CSS variables / tokens
- UI text must support Vietnamese correctly
- Do not make e-commerce assumptions anywhere in routing, components, copy, or state handling

## 4. Folder structure rules

Recommended structure:

```text
frontend/
  app/
  components/
  features/
  lib/api/
  types/contracts/
  styles/
```

Recommended intent:

- `app/`: route entrypoints, layouts, `not-found`, route-level loading/error boundaries only when later in scope
- `components/`: shared UI pieces used across multiple features
- `features/`: feature/domain-specific UI and logic such as product discovery, site shell, contact, quote
- `lib/api/`: typed fetch wrappers, endpoint functions, request helpers
- `types/contracts/`: public API response/request types
- `styles/`: tokens, global styles, shared CSS variables

## 5. API usage rules

- Public frontend must only call `/public/...` routes
- Do not call `/song-thanh/...` admin APIs from public FE
- Use the contracts in `docs/working-notes/public-api-product-discovery-contract.md`
- Keep API response types in `snake_case`
- Do not invent `media_url`
- Use file metadata plus `stored_path` only until a public media resolver is explicitly added
- Do not expose product price in the first frontend slice
- Quote flow is RFQ / inquiry only, not ordering

## 6. Data and mock rules

- Do not hardcode production content into final frontend code
- Temporary mock data is allowed only for local scaffolding
- Mock data must live in a clearly named mock file and must be removable
- Components must be typed against the public API contract, not against ad hoc mock shapes
- If a public route is not implemented yet, document the gap rather than inventing a final data contract

## 7. UI / display rules

- Missing image: keep a stable placeholder area
- Missing specs: hide the specs section
- Missing technical documents: hide the documents section
- Missing brand logo: show brand text only
- Missing menu or logo: render a safe shell fallback instead of breaking the page
- Product card title: maximum 2 lines
- Menu labels must not wrap
- Quote flow is inquiry only, not checkout
- Do not expose inactive, draft, archived, or soft-deleted public data
- Do not show sections that depend on missing optional data unless the section still has meaningful content

## 8. Design system rules

- Start minimal
- Create only the first required tokens for:
  - color
  - typography
  - spacing
  - radius
- Do not overbuild a component library before the first slice works
- Create reusable components only when a pattern clearly repeats at least 2 to 3 times
- Prefer business-aligned UI naming over generic imported design names

## 9. Implementation order

Frontend implementation should start only after or alongside the public API implementation in this order:

1. scaffold frontend foundation
2. tokens and global CSS
3. API types and client wrappers
4. Header / Footer from `GET /public/site-shell`
5. Product Category
6. Product Listing
7. Product Detail
8. Quote popup
9. Contact form
10. remaining visual pages

Notes:

- Home can start as a minimal shell plus safe sections only
- Product discovery pages are the first truly API-driven milestone
- Deferred visual pages should not block the first product discovery slice

## 10. Guardrails for Codex

- Before coding, summarize the planned files
- Do not add routes outside the current scope
- Do not generate new Figma screens
- Do not add cart, checkout, payment, order, or account flows
- Do not call admin APIs from public FE
- Do not copy absolute positioning from the Product Detail Figma literally
- Report data and contract gaps instead of inventing missing fields or workflows

## 11. Final implementation rule

The first public frontend implementation must stay aligned to:

- the 17 production desktop screens only
- the documented public API slice only
- the B2B company website scope only

Anything outside that boundary must be explicitly requested before implementation expands.
