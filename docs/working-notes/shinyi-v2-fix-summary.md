# SHINYI v2 data fix summary

Date: 2026-06-01

Workbook: `C:\Users\daikh\Downloads\SHINYI_42cot_v2.xlsx`

## Scope

- Brand: SHINYI
- Product groups matched: 156/156
- Match method:
  - Exact product name: 142
  - Product name without redundant `Shin Yi` brand token: 14
- Skipped sheet: `Cần review` because rows are crawl/review candidates, not deterministic official product rows.
- Image path columns from sheet 2 were not imported because they point to local crawl paths, while official media must stay in the file library/file metadata flow.

## Applied data changes

- Corrected `product_variant.model_code`: 156 rows
- Corrected `product_variant.sku` to match corrected model code: 156 rows
- Cleared `product_group.short_description`: 156 rows after user requested no short descriptions.
- Cleared `product_group.detailed_description`: 156 rows after user requested no detailed descriptions.
- Cleared `product_variant.detailed_description`: 156 rows after user requested no variant detailed descriptions.
- Inserted SHINYI workbook attributes into `variant_attribute`: 650 rows
- Existing matching workbook attributes left unchanged: 14 rows

## Verification

- Post-clear dry-run result: 0 pending model code, SKU, description, or attribute changes.
- DB verification:
  - SHINYI variants: 156
  - Distinct SHINYI model codes: 156
  - Rows where `sku = model_code`: 156
  - Product groups with short description: 0
  - Product groups with detailed description: 0
  - Variants with detailed description: 0
  - Active SHINYI variant attributes remain present.
- API typecheck passed: `npm.cmd run typecheck` in `api`.
- Public API sample checked:
  - `/public/product-groups/van-cong-tin-hieu-dn350`
  - Returned corrected model code `RRSX-DN350`
  - Returned null short/detail descriptions and SHINYI attribute rows.

## Script

Reusable script:

```txt
api/scripts/fix-shinyi-from-v2-workbook.ts
```

Default behavior now keeps SHINYI descriptions empty. Use `--include-descriptions` only if the workbook descriptions intentionally need to be imported again.

Dry-run:

```txt
npm.cmd exec -- ts-node --project tsconfig.json scripts/fix-shinyi-from-v2-workbook.ts --dry-run --workbook "C:\Users\daikh\Downloads\SHINYI_42cot_v2.xlsx"
```

Apply:

```txt
npm.cmd exec -- ts-node --project tsconfig.json scripts/fix-shinyi-from-v2-workbook.ts --apply --workbook "C:\Users\daikh\Downloads\SHINYI_42cot_v2.xlsx"
```
