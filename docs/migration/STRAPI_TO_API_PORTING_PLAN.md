# Strapi to API/Admin Porting Plan

## 1. Mục tiêu migration

Chuyển hướng phát triển chính từ Strapi runtime trong `cms/` sang backend API riêng trong `api/` và admin frontend riêng trong `admin/`, đồng thời giữ tối đa logic backend đã làm trong `cms/`.

Migration này không phải rewrite trắng. `cms/` là nguồn tham chiếu legacy cho:
- domain service logic
- validation rule
- soft delete/archive/restore behavior
- dependency guardrail
- SQL/Knex query pattern
- request/response shape đã được ghi trong `docs/api-contract.md`
- permission action UID đã dùng trong admin contract

Không xóa `cms/` cho đến khi port xong và có quyết định riêng.

## 2. Folder role mới

| Folder | Vai trò sau cập nhật |
| --- | --- |
| `cms/` | Strapi legacy/reference. Giữ để tham chiếu logic đã làm, route/controller/service cũ, admin UI cũ và hành vi đã được kiểm chứng. Không phát triển thêm custom admin UI mới trong `cms/src/admin`. |
| `api/` | Backend API runtime mới. Nhận logic port từ `cms/src/*`, thay Strapi wrapper bằng API framework mới, giữ contract đã chốt. |
| `admin/` | Standalone admin frontend mới. Gọi `api/` theo `docs/api-contract.md`, không dùng Strapi Admin plugin mount/register. |
| `frontend/` | Website public. Tiếp tục là website doanh nghiệp public, không gộp với admin. |
| `database/` | Source of truth cho schema vật lý, constraint, UUID/FK, soft delete và workflow fields. |
| `docs/` | Source of truth cho spec, API contract, design handoff, data dictionary, ERD và migration notes. |

## 3. Nguyên tắc port, không rewrite trắng

- Port behavior trước, đổi framework sau.
- Giữ logic nghiệp vụ từ `cms/` nếu logic đó đã bám schema và contract.
- Không invent API, field, permission action, workflow hoặc schema mới nếu `docs/api-contract.md` hoặc database schema chưa xác nhận.
- Giữ `deleted_at` là soft delete/archive mặc định.
- Giữ `review_status` và `publish_status` là hai lớp workflow riêng.
- Giữ import pipeline có kiểm soát, không nhập dữ liệu thẳng vào bảng official.
- Giữ file metadata và file usage trace có ý nghĩa; không hard delete file metadata khi còn usage.
- Strapi `ctx`, route registration, policy wrapper, plugin bootstrap và admin UI mount chỉ là lớp legacy cần thay, không phải logic nghiệp vụ cần giữ nguyên.

## 4. Phân loại code trong `cms/`

| Nhóm | Cách xử lý | Ví dụ trong `cms/` |
| --- | --- | --- |
| 1. Copy gần nguyên | Copy logic ít phụ thuộc Strapi, chỉ chỉnh import/path nếu cần. | type/constant thuần, helper validate slug/status, mapper read model, guardrail thuần, query fragment không phụ thuộc `ctx`. |
| 2. Copy rồi sửa nhẹ | Giữ logic chính, thay dependency Strapi bằng dependency mới. | service dùng `strapi.db.connection` đổi sang injected Knex/DB client; error helper đổi sang error class API mới; pagination/filter parser tách khỏi Strapi context. |
| 3. Giữ logic nhưng viết lại wrapper | Giữ behavior và contract, viết lại lớp route/controller/auth theo framework mới. | Strapi controller `ctx` -> API handler request/response; `admin::hasPermissions` -> middleware permission mới; route registration Strapi -> router mới. |
| 4. Bỏ vì phụ thuộc Strapi Admin | Không port trực tiếp; chỉ tham chiếu UX/flow nếu cần cho `admin/`. | `cms/src/admin/**`, `cms/src/admin/app.tsx`, `addMenuLink`, Strapi plugin registration, Strapi Design System usage, Strapi-specific menu/settings mount. |

## 5. Migration map theo module

| Module | Legacy source trong `cms/` | Target | Cách port | Ghi chú |
| --- | --- | --- | --- | --- |
| file | `file-foundation`, `file-admin-integration` | `api/` file module + `admin/` file UI | Nhóm 2 + 3 | Giữ metadata-only flow, usage detail, archive block khi còn usage. Không invent binary upload/storage adapter. |
| product-category | `product-category`, `product-category-admin-integration` | `api/` taxonomy module + `admin/` category UI | Nhóm 2 + 3 | Giữ slug uniqueness, parent/self/loop guard, dependency guard với product group. |
| brand | `brand`, `brand-admin-integration` | `api/` brand module + `admin/` brand UI | Nhóm 2 + 3 | Giữ slug guard, logo file reference validation, dependency guard. |
| product-group | `product-group`, `product-group-admin-integration` | `api/` product group module + `admin/` product group UI | Nhóm 2 + 3 | Chỉ port parent contract trước; child gallery/spec/docs giữ riêng theo scope. |
| product-variant | `product-variant`, `product-variant-admin-integration` | `api/` variant module + `admin/` variant UI | Nhóm 2 + 3 | Giữ B2B price branch `public_price` / `contact_for_quote`; không thêm stock/cart/checkout. |
| technical-document | `technical-document`, `technical-document-admin-integration` | `api/` document metadata module + `admin/` document UI | Nhóm 2 + 3 | Metadata + relation only. Không binary upload/download/signed URL. |
| service | `service-admin-integration` và service logic liên quan | `api/` service module + `admin/` service UI | Nhóm 2 + 3 | Giữ relation product group attach/detach/restore nếu contract còn xác nhận. |
| project | `project-admin-integration` và project logic liên quan | `api/` project module + `admin/` project UI | Nhóm 2 + 3 | Giữ relation product group flow đã code-backed. |
| contact | `contact-request`, `contact-admin-integration` | `api/` contact workbench + `admin/` contact UI | Nhóm 2 + 3 | Admin xử lý read/status/assignee/note; không tạo contact nội bộ nếu contract không có. |
| quote | `quote-request`, `quote-admin-integration` | `api/` quote workbench + `admin/` quote UI | Nhóm 2 + 3 | Quote items read-only theo contract hiện có; không biến thành ecommerce/order system. |
| website-settings | `website-settings`, `website-settings-admin-integration` | `api/` settings module + `admin/` settings UI | Nhóm 2 + 3 | Giữ singleton company info và social links theo contract. |
| menu | `menu`, `menu-admin-integration` | `api/` menu module + `admin/` menu UI | Nhóm 2 + 3 | Giữ tree/reorder/self-parent/loop guard. |
| page-content | `page-content`, `page-content-admin-integration` | `api/` page content module + `admin/` content UI | Nhóm 2 + 3 | Simple content pages only; không page builder/public renderer. |
| banner | `banner`, `banner-admin-integration` | `api/` banner module + `admin/` banner UI | Nhóm 2 + 3 | Admin banner management only; không public homepage rendering. |
| redirect | `redirect-rule`, `redirect-admin-integration` | `api/` redirect admin module + `admin/` redirect UI | Nhóm 2 + 3 | Admin rule CRUD only; không public router/Nginx/Cloudflare sync/analytics. |
| audit-log | `audit-log`, `audit-log-admin-integration` | `api/` audit read API + `admin/` audit viewer | Nhóm 2 + 3 | Read-only. Không create/update/delete/replay/rollback/export nếu contract không có. |
| import pipeline | `import-admin-integration` và import-related logic | `api/` import pipeline module + `admin/` import workspace | Nhóm 2 + 3 | Giữ controlled pipeline: intake, pending rows, conflicts, review transition, readiness, apply. |

## 6. Thứ tự port đề xuất

1. API foundation
2. Auth/Permission
3. File + Category + Brand
4. Product Group + Variant + Technical Document
5. Service + Project
6. Contact + Quote
7. Website Settings + Menu + Page Content + Banner + Redirect
8. Audit Log
9. Import pipeline

## 7. Những gì giữ lại từ `cms/`

- Domain service behavior đã bám schema.
- Query logic, pagination/filter behavior và read model nếu không phụ thuộc Strapi runtime quá sâu.
- Validation rules cho slug, status, workflow, relation và dependency guard.
- Error semantics đã ghi trong `docs/api-contract.md`.
- Permission action UID taxonomy `admin::song-thanh.*` cho đến khi có permission model mới được ghi rõ.
- Soft delete/archive/restore behavior.
- File usage trace behavior.
- Import pipeline business flow.
- Các UI flow/labels/state đã được xác nhận trong design handoff, nhưng port sang `admin/` thay vì phát triển tiếp trong Strapi Admin.

## 8. Những gì phải viết lại

- Strapi route registration.
- Strapi controller wrapper dựa trên `ctx`.
- Strapi admin policy `admin::hasPermissions`.
- Strapi bootstrap/plugin registration.
- `resetSuperAdminPermissions()` hoặc logic đồng bộ role chỉ có nghĩa trong Strapi.
- `cms/src/admin/**` custom Strapi Admin UI.
- API client của admin mới để gọi backend `api/`.
- Auth/session/permission middleware cho `api/` và `admin/` khi scope đó được triển khai chính thức.

## 9. Những gì không được làm trong migration

- Không xóa `cms/` trước khi port xong.
- Không rewrite trắng logic backend đã có.
- Không sửa schema hoặc tạo migration DB nếu task không yêu cầu rõ.
- Không invent endpoint, request/response shape, field, status, role hoặc permission action mới.
- Không phát triển thêm custom admin UI trong `cms/src/admin`.
- Không biến website thành e-commerce, ERP, POS, kho, order system hoặc payment/checkout system.
- Không hard delete mặc định.
- Không bỏ qua import review pipeline.
- Không expose dữ liệu inactive, archived, soft-deleted, chưa duyệt hoặc chưa publish ra public website.
- Không đưa public rendering, router, banner display, redirect execution hoặc SEO automation vào migration backend/admin nếu scope chưa xác nhận.

## 10. Bước tiếp theo nên làm

Status note: Ported to `api/`: File, Product Category, Brand.
Status note: Ported to `api/`: Product Group, Product Variant.
Status note: Ported to `api/`: Technical Document.
Status note: Ported to `api/`: Service, Project.
Status note: Ported to `api/`: Contact, Quote.
Status note: Ported to `api/`: Website Settings, Menu, Page Content, Banner.
Status note: Ported to `api/`: Redirect, Audit Log.
Status note: Import Pipeline port audit documented in `docs/migration/IMPORT_PIPELINE_PORT_AUDIT.md`.
Status note: Ported to `api/`: Import Workspace IMP-A read model.
Status note: Ported to `api/`: Import Pipeline mutation core + apply + regression harness.

1. Chốt API framework/runtime trong `api/`.
2. Chốt auth/permission model mới và cách map action UID hiện có.
3. Port module nhỏ đầu tiên theo thứ tự: File + Category + Brand.
4. Khi một module port xong, cập nhật `docs/api-contract.md` nếu runtime behavior khác contract hiện tại.
5. Chỉ sau khi `api/` và `admin/` đạt parity theo module mới cân nhắc giảm phụ thuộc `cms/`.
