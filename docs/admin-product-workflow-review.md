# Admin Product Workflow Review

## 1. Workbook Structure Summary

Workbook path found: `C:\Users\daikh\Downloads\DANHSACHSP_final_v4.xlsx`

Sheets:

| Sheet | Header row | Data rows | Notes |
| --- | ---: | ---: | --- |
| Sheet1 | 1 | 1629 | One visible worksheet. No image column, no technical-document column, and no direct price column. |

Columns:

| Column | Meaning today | Evidence notes |
| --- | --- | --- |
| Bộ lọc 1 | Legacy filter/helper | Sparse values. Not safe as official category source. |
| Bộ lọc 2 | Legacy filter/helper | Sparse values. Not safe as official category source. |
| Lớp ông | Danh mục cấp cha | Strong top-level taxonomy signal. |
| Lớp cha | Danh mục cấp con | Strong child taxonomy signal under `Lớp ông`. |
| Lớp con | Biến thể sản phẩm | Behaves like full variant/display name, not category. |
| Tên SP | Nhóm sản phẩm | Repeats across many rows with variant differences. |
| Thông số | Ứng viên thông số/thuộc tính | Variant/spec candidate. |
| Loại/Màu | Ứng viên thông số/thuộc tính | Variant/spec candidate. |
| Kiểu/Hình dạng | Ứng viên thông số/thuộc tính | Variant/spec candidate. |
| Kích thước | Ứng viên thông số/thuộc tính | Variant/spec candidate. |
| Số OC | Số ổ cắm | Confirmed by user. Candidate spec/attribute only. |
| Số CT | Số công tắc | Confirmed by user. Candidate spec/attribute only. |

Sample rows observed:

| Lớp ông | Lớp cha | Tên SP | Lớp con | Thông số | Loại/Màu |
| --- | --- | --- | --- | --- | --- |
| ĐÈN LED | LED CHIẾU GƯƠNG | Đèn led chiếu gương | Đèn led chiếu gương 10W - 3CCT | 10W | 3CCT |
| ĐÈN LED | LED CHỐNG THẤM | Đèn led downlight âm chống nước | Đèn led downlight âm chống nước 12W ASV | 12W | ASV |
| ĐÈN LED | LED ÂM TRẦN ĐIỀU CHỈNH GỐC | Đèn led downlight âm điều chỉnh góc | Đèn led downlight âm điều chỉnh góc 12W trung tính | 12W | trung tính |

Ambiguity notes:

- `Bộ lọc 1` và `Bộ lọc 2` chỉ đủ tin cậy để xem như dữ liệu filter/helper cũ.
- Workbook không có cột brand.
- Workbook không có cột ảnh, tài liệu kỹ thuật, hay tên file liên quan.
- Workbook không có column mapping rõ cho structured specs trong API/admin hiện tại.

## 2. Proposed Product Mapping

| Excel column | Meaning | Target entity | Target field/table | Confidence | Notes |
| --- | --- | --- | --- | --- | --- |
| Lớp ông | Danh mục cấp cha | Product Category | `product_category.name` | High | parent null |
| Lớp cha | Danh mục cấp con | Product Category | `product_category.name`, `parent_id` | High | child of `Lớp ông` |
| Tên SP | Nhóm sản phẩm | Product Group | `product_group.name` | High | base product/public-facing group |
| Lớp con | Biến thể sản phẩm | Product Variant | `product_variant.variant_name` | High | display name / variant name |
| Thông số | Ứng viên thông số/thuộc tính | Spec foundation | not exposed safely today | Medium | do not auto-map |
| Loại/Màu | Ứng viên thông số/thuộc tính | Spec foundation | not exposed safely today | Medium | do not auto-map |
| Kiểu/Hình dạng | Ứng viên thông số/thuộc tính | Spec foundation | not exposed safely today | Medium | do not auto-map |
| Kích thước | Ứng viên thông số/thuộc tính | Spec foundation | not exposed safely today | Medium | do not auto-map |
| Số OC | Số ổ cắm | Spec foundation | not exposed safely today | Medium | confirmed meaning, still no safe route |
| Số CT | Số công tắc | Spec foundation | not exposed safely today | Medium | confirmed meaning, still no safe route |
| Bộ lọc 1 | Helper/filter cũ | Unknown | none | Low | keep for review only |
| Bộ lọc 2 | Helper/filter cũ | Unknown | none | Low | keep for review only |

Current import normalizer gap:

- Current import aliases do not safely map `Tên SP` into `product_name`.
- Current import aliases do not safely map `Lớp con` into `variant_name`.
- The workbook therefore must not be auto-applied into official product tables without an explicit mapping layer.

## 3. Current API/Schema Capability

### Product Category

- CRUD is exposed.
- Schema supports hierarchy and `icon_file_id`.
- Safe target for `Lớp ông` + `Lớp cha`.

### Brand

- CRUD is exposed.
- Workbook has no brand source.

### Product Group

- CRUD is exposed.
- `category_id`, optional `brand_id`, SEO/image references exist.
- No writable direct price field. Price remains variant-driven.

### Product Variant

- CRUD is exposed.
- `public_price_mode` + `public_price_amount` are supported.
- Review/publish/status fields are supported.
- Structured attribute/spec routes are not exposed in the current admin/API contract.

### Technical Document

- CRUD is exposed for metadata + file attachment linkage.
- Linked to `product_group_id` and `file_id`.
- Not a structured spec table.
- No admin/API download, preview, or signed/public URL contract today.

### File Metadata

- Metadata list/detail/usages/archive/restore are exposed.
- `POST /song-thanh/files` is metadata intake only.
- Binary upload is now exposed for import workbooks via `POST /song-thanh/import-batches/upload`.
- No preview route.
- No signed/public URL route.
- No persistent `file_purpose`, `folder_key`, or `category` field exists in schema.
- `file_usage` exists and is the only safe source for business-purpose derivation.

### Import Workspace

- Primary intake now supports browser upload for `.xlsx` and `.csv`.
- Advanced intake still supports backend-readable absolute path and keeps `.json` for internal regression/testing flow.
- Current read routes expose batch summary, pending groups, pending variants, conflicts, and readiness.
- Current read routes do not expose workbook columns, sample rows, or explicit column mapping preview.

## 4. File Workflow

### Current capability

- File Manager is metadata-only.
- Existing records can be selected in admin forms.
- Usage trace is available through `file_usage`.
- Uploaded import workbooks are stored under `api/storage/import-workbooks/` and then linked back into `file_metadata` plus `import_batch.source_file_id`.

### Product image workflow

- Current workbook has no image column.
- Product images should be selected manually from File Manager.
- Do not auto-guess product images from workbook rows.
- Current product image references in admin are direct file IDs such as `thumbnail_file_id` and `seo_og_image_file_id`.

### File Manager business groups

Target business groups:

- Ảnh sản phẩm
- Logo thương hiệu
- Banner
- Tài liệu kỹ thuật
- File import
- Cấu hình website
- Khác

Decision:

- Schema does **not** have persistent purpose/folder/category for files.
- API/admin must therefore use **derived grouping from `file_usage`** as fallback.
- This grouping is a management hint, not a stored folder.

Derived grouping rules:

| Group | Derived from active usage |
| --- | --- |
| Ảnh sản phẩm | `product_group.thumbnail_file_id`, `product_group.seo_og_image_file_id`, `product_category.icon_file_id` |
| Logo thương hiệu | `brand.logo_file_id` |
| Banner | `banner.image_file_id` |
| Tài liệu kỹ thuật | `technical_document.file_id` |
| File import | `import_batch.source_file_id` |
| Cấu hình website | `company_info.logo_file_id`, `company_info.favicon_file_id` |
| Khác | no matching active usage or usage outside the groups above |

Fallback note:

- Unused/new metadata files will naturally fall into `Khác` until they are referenced by a business record.

### File type recommendation

| Group | Recommended types | Current enforcement |
| --- | --- | --- |
| Ảnh sản phẩm / Logo thương hiệu / Banner / Cấu hình website | jpg, jpeg, png, webp, svg if sanitized | not enforced by API today |
| Tài liệu kỹ thuật | pdf, doc, docx, xls, xlsx, csv | not enforced by API today |
| File import | xlsx, csv, json | intake reader enforces `.xlsx`, `.csv`, `.json` |
| Khác | case-by-case metadata only | not enforced by API today |

## 5. Technical Document Workflow

- Technical document = file attachment metadata linked to a product group.
- Typical examples: datasheet, catalogue, manual, drawing, certificate.
- Technical document is **not** the same thing as workbook spec columns such as:
  - `Thông số`
  - `Loại/Màu`
  - `Kiểu/Hình dạng`
  - `Kích thước`
  - `Số OC`
  - `Số CT`
- Admin must not imply download/preview exists until API exposes it.

## 6. Import Workflow Target

Current safe flow:

1. Tải workbook `.xlsx` hoặc `.csv` từ máy người dùng, hoặc dùng đường dẫn nội bộ trong chế độ kỹ thuật.
2. API lưu workbook vào `storage/import-workbooks/`.
3. Intake đọc workbook từ đường dẫn đã lưu.
4. Data goes into temporary review tables.
5. Reviewer checks pending product groups, pending variants, conflicts, and readiness.
6. Apply only when the batch is ready.

Target future flow:

1. Select or provide workbook
2. Read workbook
3. Show sheet / columns / sample rows
4. Show proposed mapping
5. Show unmapped columns
6. Show row warnings
7. Stage temporary data
8. Review pending product groups / pending variants
9. Resolve conflicts
10. Apply only when ready

Current gap:

- The API does not yet expose workbook column preview/sample-row/mapping-preview data on read routes.
- Admin therefore can only explain the staging/review/apply workflow and surface unmapped spec-column warnings today.

## 7. Admin UX Gaps

- Product/spec candidates from the workbook do not yet have a safe structured admin/API mapping surface.
- File Manager previously felt like one mixed bucket; derived business grouping is required.
- File pickers need context hints so logo/banner/product/document selection does not start from a raw UUID flow.
- Import screens need to say explicitly that spec columns are not yet auto-mapped.

## 8. Recommended Implementation Phases

### Phase A — no schema change

- Clarify metadata-only file workflow.
- Add derived business grouping from `file_usage`.
- Add picker context hints for product image / logo / banner / document / website config.
- Clarify technical-document semantics.
- Clarify that workbook spec columns are not auto-mapped yet.

### Phase B — import preview/mapping improvements

- Expose workbook columns, sheet names, and sample rows on read routes.
- Add explicit mapping UI for category path, product group, variant, and spec candidates.

### Phase C — real file upload

- Add backend upload route + validation + storage adapter.
- Keep file-usage trace and archive blockers.

### Phase D — image/document linking improvements

- Decide whether `product_image` needs admin/API route exposure.
- Add richer file-purpose management only if product scope requires persistent grouping.

### Phase E — optional schema/API changes

- Expose spec/attribute routes if workbook spec columns must become official structured product data.
- Confirm any repeated import-template requirement before adding mapping persistence.

## 9. Quyết định UX đã chốt cho product + file workflow

### Create/detail layout

- `Product Category`, `Brand`, `Product Group`, `Product Variant`, `Technical Document`, `Service`, `Project` dùng form rộng ở trang tạo mới.
- Panel `Thông tin hệ thống` chỉ giữ ở trang detail/edit.

### File library zones

- File Manager hiển thị theo các zone nghiệp vụ:
  - `Tất cả tệp`
  - `Ảnh sản phẩm`
  - `Logo thương hiệu`
  - `Banner`
  - `Tài liệu kỹ thuật`
  - `File import`
  - `Cấu hình website`
  - `Khác`
- Vì schema chưa có `file_purpose` hay `folder_key`, grouping này là **suy ra từ nơi sử dụng** chứ chưa phải thư mục lưu trữ bền.

### Product image decision

- Ảnh hiển thị chính thuộc `Product Group`.
- `Product Variant` chưa bắt buộc có ảnh riêng trong MVP hiện tại.
- Admin chọn ảnh thủ công từ Kho tệp; workbook không tự gán ảnh vì không có cột ảnh.

### Technical document decision

- `Technical Document` là metadata file đính kèm cho `Product Group`.
- Ví dụ: datasheet, catalogue, manual, installation guide, technical drawing, certificate.
- Không dùng màn này cho các cột thông số Excel như `Thông số`, `Kích thước`, `Số OC`, `Số CT`.

### Product spec / attribute decision

- `Thông số`, `Loại/Màu`, `Kiểu/Hình dạng`, `Kích thước`, `Số OC`, `Số CT` vẫn được xem là ứng viên thông số/thuộc tính sản phẩm.
- `Số OC` = `Số ổ cắm`.
- `Số CT` = `Số công tắc`.
- Chưa auto-apply các cột này vào dữ liệu chính thức cho tới khi API spec/attribute write flow được expose an toàn.

## 10. Cập nhật implementation 2026-04-27

### File purpose và upload

- Backend đã bổ sung lưu `purpose` bền vững cho `file_metadata` của file upload mới.
- Upload file thư viện chung dùng `POST /song-thanh/files/upload`.
- `purpose` hiện hỗ trợ:
  - `product_image`
  - `brand_logo`
  - `banner`
  - `technical_document`
  - `import_file`
  - `website_config`
  - `other`
- File cũ chưa có `purpose` vẫn fallback sang nhóm suy ra từ `file_usage`.

### Import workbook thật

- Upload workbook thật dùng `POST /song-thanh/import-batches/upload`.
- Workbook `DANHSACHSP_final_v4.xlsx` hiện đọc được thành công.
- Read model của import batch hiện đã trả về:
  - `sheet_name`
  - `total_data_row_count`
  - `selected_row_count`
  - `detected_columns`
  - `sample_rows`
  - `proposed_mapping`
  - `unresolved_columns`
  - `warnings`
- `Cột chưa xử lý` bây giờ là trạng thái có ngữ cảnh: các cột đó đã được giữ ở vùng tạm và có mặt trong preview thay vì chỉ là cảnh báo thụ động.

### Giới hạn còn giữ nguyên

- Technical document hiện vẫn gắn theo `product_group`; chưa có quan hệ chính thức tới `product_variant`.
- Các cột spec/attribute từ workbook chưa có write flow chính thức vào structured product spec API, nên vẫn chỉ dừng ở preview + staging.
