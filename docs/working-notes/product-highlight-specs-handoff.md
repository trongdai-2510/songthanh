# Product Highlight Specs Handoff

Ngày cập nhật: 2026-05-29

## Mục tiêu

Admin quản lý được block `Thông số nổi bật` đang hiển thị trên public product detail page.

Quyết định UX/API hiện tại:

- Quản lý chính theo từng `product_variant`, vì public PDP luôn chọn biến thể hiện tại trước.
- Không tạo menu admin riêng cho highlight specs.
- Không giới hạn số dòng highlight do admin chọn.
- Group-level highlight vẫn được API hỗ trợ như fallback, nhưng hiện chưa phải flow chính.
- `product_highlight_spec` chỉ là dữ liệu curate để hiển thị nhanh, không thay thế `variant_attribute`, `variant_spec`, hay `product_spec`.

## Các file chính

Schema và migration:

- `database/ddl/song_thanh_physical_schema_v2.sql`
- `api/migrations/202605290003_create_product_highlight_specs.js`
- `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`

API contract và backend:

- `docs/api-contract.md`
- `api/src/modules/product-group/product-group.controller.ts`
- `api/src/modules/product-group/product-group.service.ts`
- `api/src/modules/product-group/product-group.repository.ts`
- `api/src/modules/product-group/product-group.dto.ts`
- `api/src/modules/product-group/product-group.types.ts`
- `api/src/modules/public/public.service.ts`
- `api/src/modules/public/public.repository.ts`

Admin UI:

- `admin/src/features/product-domain/ProductDomainBusinessPages.tsx`

Public UI:

- `frontend/features/product-detail/ProductQuickSpecs.tsx`
- `frontend/features/product-detail/ProductDetailOverview.tsx`
- `frontend/types/contracts/public-product-groups.ts`

Backfill:

- `api/scripts/backfill-product-highlight-specs.ts`
- `api/package.json`, script `backfill:product-highlights`

## API hiện có

Admin scoped under product group:

```txt
GET  /song-thanh/product-groups/:id/highlight-specs?variant_id=:variantId
GET  /song-thanh/product-groups/:id/highlight-spec-suggestions?variant_id=:variantId
POST /song-thanh/product-groups/:id/highlight-specs
PUT  /song-thanh/product-groups/:id/highlight-specs/:highlightId
POST /song-thanh/product-groups/:id/highlight-specs/reorder
POST /song-thanh/product-groups/:id/highlight-specs/:highlightId/archive
```

Public detail response:

- top-level `highlight_specs`: group/default highlight specs
- each `variants[].highlight_specs`: variant-specific highlight specs

Public render priority:

1. `selectedVariant.highlight_specs`
2. top-level `highlight_specs`
3. auto fallback from selected variant specs and shared specs

Curated highlight specs are not sliced by `maxItems`; auto fallback still uses `maxItems` to avoid dumping raw specs before admin curates.

## Admin UX hiện tại

Path:

```txt
Admin > Sản phẩm > mở product group > Biến thể trong sản phẩm > mở popup biến thể
```

Trong popup biến thể có block `Thông số nổi bật`:

- preview ngoài web
- nút `Dùng gợi ý`
- thêm thủ công nhãn/giá trị
- list `Đang hiển thị`
- sửa inline nhãn/giá trị
- gỡ highlight
- đưa lên/xuống bằng nút
- vùng preview/list có scroll nội bộ khi nhiều dòng

Trong section `Thông số biến thể`, mỗi dòng có nút sao:

- `Đưa lên`: tạo highlight từ `variant_attribute`
- `Nổi bật`: gỡ khỏi highlight

Card biến thể ngoài list có badge số lượng highlight và preview vài nhãn đầu.

## Backfill dữ liệu cũ

Lệnh dry-run:

```bat
cd /d D:\WebSongThanh\api
npm.cmd run backfill:product-highlights
```

Lệnh apply:

```bat
cd /d D:\WebSongThanh\api
npm.cmd run backfill:product-highlights -- --apply
```

Script chỉ tạo highlight cho biến thể chưa có active highlight, nên không đè phần admin đã chỉnh tay.

Kết quả đã apply trên DB local hiện tại:

```json
{
  "variantsWithAttrs": 2999,
  "variantsWithHighlights": 2999,
  "activeHighlights": 23293,
  "duplicateSourceGroups": 0
}
```

## Test đã chạy

Pass:

```txt
api       npm run typecheck
api       npm run build
admin     npm run typecheck
admin     npm run build
frontend  npm run typecheck
frontend  npm run build
api       npm run test:import
```

Ghi chú:

- `npm run test:import` hiện chỉ in case map và skip integration vì chưa set `IMPORT_REGRESSION_WORKBOOK`.
- `admin npm run qa:admin` lần đầu gặp `/login` 500 do dev server đang restart, lần sau bị kẹt im lặng khi route scan. Tiến trình đã dừng thủ công. Cần debug riêng nếu muốn dùng QA route scan làm gate bắt buộc.

Manual/API checks:

```txt
GET /public/product-groups/:slug
Kết quả mẫu: firstVariantHighlights=15

GET /public/product-groups?page_size=1
Kết quả: ok

POST /auth/login
Kết quả: 201
```

## Cleanup đã làm

- Xóa `api/_tmp_rename_attrs.js`, đây là ignored one-shot temp script, có hard-coded DB cũ và không nên giữ lại.
- Không xóa `api/migrations/202605290001_fix_product_category_parent_ids.js.disabled`, vì đây có vẻ là migration bị tắt có chủ ý.
- Không xóa các file storage/import/report đang hiện trong `git status`, vì chúng có thể là dữ liệu import, file library hoặc thay đổi từ các task trước.

## Dead-code scan

Đã chạy:

```bat
cd /d D:\WebSongThanh\admin
npm.cmd run dead-code
```

Knip báo các mục có thể dư:

```txt
Unused files:
- src/components/ui/Drawer.tsx
- src/features/website-content/BannerListPage.tsx
- src/features/website-content/MenuDetailPage.tsx
- src/features/website-content/MenuListPage.tsx
- src/features/website-content/PageContentsDetailPage.tsx
- src/features/website-content/PageContentsListPage.tsx

Unused dependencies:
- @dnd-kit/core
- @dnd-kit/sortable
- @dnd-kit/utilities
- @tanstack/react-query
- @tiptap/extension-image
- react-hook-form
- zod

Unused exports:
- WebsiteSettingsPageRefined
- page content template exports
- file-workflow helper exports
- titleFromSlug
- dashboardCards/dashboardGroups
- optionLabel
```

Chưa xóa các mục này vì có thể là code đang port dở, route dynamic hoặc module chuẩn bị dùng. Nếu muốn dọn tiếp, nên xử lý thành task riêng: kiểm tra import thật, route thật, sau đó xóa từng nhóm và chạy lại build.

## Việc nên làm tiếp

1. Debug `admin/scripts/qa-admin.mjs` bị kẹt route scan.
2. Viết test mục tiêu cho highlight specs:
   - list/create/update/reorder/archive API
   - admin mở popup variant không crash khi variant có nhiều highlight
   - public PDP hiển thị toàn bộ curated highlights
3. Nếu UI nhiều dòng vẫn dài, cân nhắc thêm search/filter trong list `Đang hiển thị`.
4. Nếu muốn dùng group-level fallback thật, thêm một section nhỏ `Thông số nổi bật mặc định` ở product group workspace.
5. Rà Knip findings theo từng nhóm, không xóa hàng loạt.

