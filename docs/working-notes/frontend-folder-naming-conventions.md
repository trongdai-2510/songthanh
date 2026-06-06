# Frontend Folder & Naming Conventions

## 1. Purpose

This document locks the frontend folder structure and naming conventions before any code is scaffolded in `frontend/`.

Its purpose is to prevent messy generated structure and ensure future Codex tasks create readable, maintainable Next.js public frontend code that stays aligned with:

- `AGENTS.md`
- the current public API slice
- the current Figma MVP scope
- the current public website boundary

This is a rules document only. It does not authorize extra routes, extra screens, or extra feature scope.

## 2. General naming rules

Lock the following rules for the public frontend:

- Folder names: `kebab-case`
- Route segment folders: use Vietnamese public route slugs when they are visible in the URL
- Internal non-route folders: use English `kebab-case`
- React component files: `PascalCase.tsx`
- React component names: `PascalCase`
- Hooks: `useSomething.ts`
- API wrapper files: `kebab-case.ts`
- Type contract files: `kebab-case.ts`
- Utility files: `kebab-case.ts`
- CSS files: `kebab-case.css`
- The Next global stylesheet may use `globals.css`
- Do not use Vietnamese diacritics in file names or folder names
- UI text can and should be Vietnamese
- Do not use raw Figma names such as:
  - `Component 13`
  - `Variant 1`
  - `Frame 47`
  - `div.flex`
  - `section.py-16`
- Do not use vague names such as:
  - `CommonComponent`
  - `DataSection`
  - `ItemBox`
  - `NewCard`
  - `FinalPage`

Examples of visible route segment folders:

- `gioi-thieu`
- `san-pham`
- `du-an`
- `doi-tac-thuong-hieu`
- `tin-tuc`
- `lien-he`
- `tim-kiem`

## 3. Recommended frontend tree

This is the exact recommended first-slice tree for the empty `frontend/` folder:

```text
frontend/
  app/
    layout.tsx
    page.tsx
    not-found.tsx
    san-pham/
      page.tsx
      [slug]/
        page.tsx
    lien-he/
      page.tsx
  components/
    layout/
      SiteHeader.tsx
      SiteFooter.tsx
      PublicShell.tsx
    ui/
      Button.tsx
      Card.tsx
      Container.tsx
      EmptyMedia.tsx
      FormField.tsx
    states/
      ErrorState.tsx
      SuccessState.tsx
  features/
    site-shell/
      SiteShellProvider.tsx
      site-shell.mapper.ts
    product-categories/
      ProductCategoryGrid.tsx
      ProductCategoryCard.tsx
    product-groups/
      ProductGroupList.tsx
      ProductGroupCard.tsx
      ProductGroupFilters.tsx
    product-detail/
      ProductDetailOverview.tsx
      ProductGallery.tsx
      ProductVariantSelector.tsx
      ProductSpecs.tsx
      TechnicalDocuments.tsx
      RelatedProducts.tsx
    quote-request/
      QuoteRequestModal.tsx
      QuoteRequestForm.tsx
    contact-request/
      ContactForm.tsx
      ContactInfo.tsx
  lib/
    api/
      public-fetcher.ts
      public-site-shell.ts
      public-product-categories.ts
      public-product-groups.ts
      public-contact-requests.ts
      public-quote-requests.ts
    format/
      text.ts
    guards/
      is-non-empty-array.ts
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

Important:

- This is a recommended first-slice tree, not a huge design system.
- Do not add folders for out-of-scope pages yet.

## 4. Route naming convention

Current first-slice route mapping:

- `/` -> `app/page.tsx`
- `/san-pham` -> `app/san-pham/page.tsx`
- `/san-pham/[slug]` -> `app/san-pham/[slug]/page.tsx`
- `/lien-he` -> `app/lien-he/page.tsx`
- `404` -> `app/not-found.tsx`

Deferred route folders:

- `gioi-thieu`
- `dich-vu`
- `du-an`
- `doi-tac-thuong-hieu`
- `tin-tuc`
- `tim-kiem`

Rules:

- Do not create deferred route folders in the first scaffold unless explicitly requested.
- Do not create route folders for News Detail, Service Detail, Brand Detail, Partner Detail, cart, checkout, payment, or account.

## 5. Feature boundary rules

Lock these feature boundaries:

- `components/ui`: generic reusable visual primitives only
- `components/layout`: site shell shared across pages
- `components/states`: shared local UI states used across multiple routes or forms
- `features/site-shell`: site-shell state, mapping, and shell-specific feature logic
- `features/product-categories`: category-specific UI only
- `features/product-groups`: listing, card, and filter UI for product discovery
- `features/product-detail`: PDP-specific UI only
- `features/quote-request`: RFQ popup and form only
- `features/contact-request`: contact page form and contact info only
- `lib/api`: no React components, only API wrappers and request helpers
- `types/contracts`: no UI props, no React types, only public API contract types

Rules:

- Do not dump everything into `components/`.
- Do not mix API functions into `features/`.
- Do not put page-specific rendering logic into `types/contracts/`.

## 6. Component naming rules

Use business-readable names.

Good:

- `ProductGroupCard`
- `ProductCategoryGrid`
- `ProductDetailOverview`
- `QuoteRequestModal`
- `TechnicalDocuments`
- `SiteHeader`

Bad:

- `Card1`
- `ProductComponent`
- `InfoSection`
- `FrameWrapper`
- `FigmaSection`
- `VariantCard`

Rules:

- Prefer names that reflect business meaning.
- Prefer names that survive Figma cleanup changes.
- Do not encode temporary design import artifacts into component names.

## 7. API naming rules

Use these API wrapper names:

- `getPublicSiteShell`
- `getPublicProductCategories`
- `getPublicProductGroups`
- `getPublicProductGroupBySlug`
- `createPublicContactRequest`
- `createPublicQuoteRequest`

Use these contract type names:

- `PublicSiteShellResponse`
- `PublicProductCategory`
- `PublicProductCategoriesResponse`
- `PublicProductGroupListItem`
- `PublicProductGroupsResponse`
- `PublicProductGroupDetailResponse`
- `PublicContactRequestPayload`
- `PublicContactRequestResponse`
- `PublicQuoteRequestPayload`
- `PublicQuoteRequestResponse`

Rules:

- Keep response field names in `snake_case` to match the backend API.
- Use TypeScript property names exactly as the API returns them.
- Do not camel-case API response fields in contract types.
- Do not invent `media_url`.
- Use file metadata and `stored_path` only until a real public media resolver exists.

## 8. Styling naming rules

- Use Tailwind classes for layout and common spacing behavior
- Use CSS variables in `styles/tokens.css` for:
  - brand colors
  - surface colors
  - text colors
  - border colors
  - radius values
- Avoid random hardcoded hex values inside components
- Avoid inline style except for unavoidable dynamic values
- Do not use pixel-perfect absolute positioning copied from Figma
- Use a container component or container class for consistent max-width behavior

Rules:

- Product Detail Figma currently has some manual/absolute layout risk.
- The frontend must implement clean responsive CSS/grid instead of copying that structure literally.

## 9. Mock naming rules

If temporary mock data is needed:

- Put it under `features/*/__mocks__/`
- File name must be `*.mock.ts`
- Mock types must satisfy the public API contract types
- Add a visible comment at the top:

```ts
// TEMP MOCK: remove after public API is connected
```

Rules:

- Do not mix mock data directly into component files.
- Do not shape components around ad hoc mock fields.
- Mock data is allowed only for temporary local scaffolding, not as a final production contract.

## 10. Import path rules

- Prefer relative imports within the same feature
- Prefer project aliases only if aliases are configured
- Do not create deep messy imports if avoidable

If aliases are configured, use:

- `@/components/...`
- `@/features/...`
- `@/lib/...`
- `@/types/...`
- `@/styles/...`

Rules:

- Keep imports shallow and readable.
- Do not create long unstable relative import chains across unrelated features.

## 11. Guardrails

- Before creating frontend code, Codex must summarize planned folders and files
- Do not generate route folders outside the first-slice scope
- Do not create a massive component library before the first slice works
- Do not use raw Figma layer names as code names
- Do not create cart, checkout, payment, order, or account components
- Do not call admin APIs from the public frontend
- Do not invent `media_url`
- Do not expose public price
- Do not scaffold deferred route folders unless explicitly requested

## 12. Source of truth reminder

Frontend code generation must stay aligned with:

- Figma page `của chánh iu / cleanup-v1`
- only the 17 production desktop screens
- ignore all `[REF]` areas
- all Figma images/logos are placeholders
- the current public API product discovery slice only

Anything outside that boundary must be explicitly requested before scaffolding expands.
