# End-user QA coverage Song Thanh

Tài liệu này là ma trận QA chính thức cho local development. Nó phân biệt rõ mức đã phủ bằng automation, mức cần test tay, và phần chưa đủ bằng chứng để gọi là ổn toàn project.

## Mức chốt hiện tại

- **Tạm**: `typecheck` + `build` pass, smoke chính pass, chưa phủ sâu route/mutation/permission.
- **Ổn**: route chính, API contract chính, mutation quan trọng, responsive cơ bản đều có bằng chứng.
- **Chắc hơn**: có thêm import guardrails, archive/restore, visibility dependency, permission sampling, report route không treo.

Hiện trạng sau lần chạy local ngày 2026-05-29: đã nâng lên **chắc hơn ở local QA** cho luồng chính, không cam kết 100% mọi trạng thái dữ liệu hiếm.

## Lần chạy gần nhất

- `end-user-smoke`: 15/15 pass.
- `api-contract-smoke`: 34/34 pass, 0 skip.
- `admin-route-smoke`: 36/36 pass.
- `public-ui-smoke`: 30/30 pass.
- `api test:import`: case map documented, integration execution skip vì chưa set `IMPORT_REGRESSION_WORKBOOK`.
- `typecheck` + `build`: pass cho `api`, `admin`, `frontend`.

## Cách chạy

```bat
scripts\dev\start-api-admin.bat
cd /d D:\WebSongThanh\frontend
npm.cmd run dev
```

Chạy các lớp QA:

```bat
node scripts\qa\end-user-smoke.mjs
node scripts\qa\api-contract-smoke.mjs
node scripts\qa\admin-route-smoke.mjs
node scripts\qa\public-ui-smoke.mjs
```

Report được ghi vào:

```txt
docs\working-notes\end-user-qa-last-run.md
docs\working-notes\api-contract-qa-last-run.md
docs\working-notes\admin-route-qa-last-run.md
docs\working-notes\public-ui-qa-last-run.md
```

## Legend

| Giá trị | Nghĩa |
| --- | --- |
| `P0` | Luồng sống còn, lỗi là chặn nghiệm thu local. |
| `P1` | Luồng quan trọng, lỗi cần sửa trước khi gọi là ổn. |
| `P2` | Luồng phụ hoặc kiểm tra chất lượng bổ sung. |
| `Automated` | Có script chạy và ghi report. |
| `Manual` | Có checklist, cần người test tay ghi bằng chứng. |
| `Not covered` | Chưa có automation hoặc bằng chứng manual gần nhất. |
| `Blocked` | Chưa test được vì thiếu role/data/tool hoặc có rủi ro side effect. |

## Website công khai

| ID | Mục tiêu | Rủi ro | Mức phủ | Bằng chứng |
| --- | --- | --- | --- | --- |
| PUB-01 | Mở trang chủ | P0 | Automated | `UI-PUB-01`, `public-ui-smoke` |
| PUB-02 | Điều hướng chính qua menu/logo | P1 | Manual | Cần test click thật trên desktop/mobile. |
| PUB-03 | Xem `/san-pham` | P0 | Automated | `public-ui-smoke` |
| PUB-04 | Tìm sản phẩm `/san-pham/danh-sach?q=led` | P0 | Automated | `UI-PUB-02`, `PUB-API-03`, `public-ui-smoke` |
| PUB-05 | Lọc/sort sản phẩm | P1 | Manual | Cần test thao tác filter UI. |
| PUB-06 | Xem chi tiết sản phẩm | P0 | Automated | `UI-PUB-03`, `PUB-API-02`, `public-ui-smoke` |
| PUB-07 | Đổi biến thể sản phẩm | P0 | Manual | Cần test click từng biến thể và verify UI đổi theo. |
| PUB-08 | Thêm vào danh sách báo giá | P0 | Manual | Cần test local storage và badge. |
| PUB-09 | Gửi báo giá từ sản phẩm | P0 | Automated/API | `PUB-API-05`; UI modal vẫn Manual. |
| PUB-10 | Gửi liên hệ | P0 | Automated/API | `PUB-API-04`, `UI-PUB-05`; submit UI vẫn Manual. |
| PUB-11 | Lỗi form liên hệ | P1 | Automated/API | Invalid API covered; field-level UI lỗi vẫn Manual. |
| PUB-12 | Xem dịch vụ list/detail | P1 | Automated | `api-contract-smoke`, `public-ui-smoke` khi có slug. |
| PUB-13 | Xem dự án list/detail | P1 | Automated | `api-contract-smoke`, `public-ui-smoke` khi có slug. |
| PUB-14 | Xem thương hiệu list/detail | P1 | Automated | `api-contract-smoke`, `public-ui-smoke` khi có slug. |
| PUB-15 | Xem trang tĩnh | P1 | Automated một phần | Public routes covered; page-content API skip nếu local không có row. |
| PUB-16 | Product detail trên mobile | P0 | Automated | `UI-PUB-04`, `public-ui-smoke` |
| PUB-17 | Public API không lộ inactive/unpublished | P0 | Not covered | Cần test data visibility bằng fixture trạng thái. |
| PUB-18 | File/ảnh public tải được | P1 | Automated một phần | Admin file read covered; public file binary vẫn Manual/API riêng. |

## Admin nội bộ

| ID | Mục tiêu | Rủi ro | Mức phủ | Bằng chứng |
| --- | --- | --- | --- | --- |
| ADM-01 | Login sai | P0 | Automated | `ADM-API-01`, `AUTH-01` |
| ADM-02 | Login đúng | P0 | Automated | `ADM-API-01`, `UI-ADM-01`, `AUTH-01` |
| ADM-03 | App shell dashboard | P0 | Automated | `UI-ADM-01`, `admin-route-smoke` |
| ADM-04 | Quick nav | P1 | Manual | Existing `admin/scripts/qa-admin.mjs` có coverage cũ; script mới chưa click quick nav. |
| ADM-05 | Website settings | P1 | Automated read/UI | `admin-route-smoke`, `api-contract-smoke`; mutation vẫn Manual. |
| ADM-06 | Menu tree/reorder | P1 | Automated read/UI | Route/API read covered; reorder mutation vẫn Manual. |
| ADM-07 | Page contents draft/publish | P1 | Automated read/UI | Route/API read covered; workflow mutation vẫn Manual. |
| ADM-08 | Banner create/update/archive | P1 | Automated read/UI | Route/API read covered; mutation still Manual. |
| ADM-09 | Redirect duplicate/self redirect | P2 | Automated read/UI | Route/API read covered; conflict mutation still Manual. |
| ADM-10 | File manager usage/detail drawer | P1 | Automated UI | `admin-route-smoke` checks file controls and closed drawer default. |
| ADM-11 | Product category validation | P0 | Automated route/API read | Create validation still covered better by old QA script/manual. |
| ADM-12 | Brand validation/logo | P0 | Automated route/API read | Mutation still Manual. |
| ADM-13 | Product group list/detail | P0 | Automated | `admin-route-smoke`, `api-contract-smoke` |
| ADM-14 | Variant popup trong product group | P0 | Automated | `UI-ADM-02`, `admin-route-smoke` |
| ADM-15 | Highlight dùng gợi ý | P0 | Automated/API một phần | Suggestions covered; bulk apply suggestions UI still Manual. |
| ADM-16 | Highlight thủ công | P0 | Automated | `ADM-API-02`, `ADM-MUT-HIGHLIGHT` |
| ADM-17 | Highlight từ thuộc tính biến thể | P0 | Automated/API một phần | Duplicate sourced candidate covered; star-button UI still Manual. |
| ADM-18 | Public verify highlight | P0 | Automated | `ADM-API-02`, `ADM-MUT-HIGHLIGHT` |
| ADM-19 | Variant registry standalone | P0 | Automated read/UI | Route/API read covered; mutation still Manual. |
| ADM-20 | Technical documents | P1 | Automated read/UI | Route/API read covered; file relation mutation still Manual. |
| ADM-21 | Services admin | P1 | Automated read/UI | Route/API read covered; mutation still Manual. |
| ADM-22 | Projects admin | P1 | Automated read/UI | Route/API read covered; mutation still Manual. |
| ADM-23 | Contacts workbench | P0 | Automated read/UI | Public create + admin read covered; status/note mutation still Manual. |
| ADM-24 | Quotes workbench | P0 | Automated read/UI | Public create + admin read covered; status/note mutation still Manual. |
| ADM-25 | Customer profile | P1 | Automated read/UI | Route/API read covered; create/update/archive still Manual. |
| ADM-26 | Import upload/intake | P0 | Automated/API | `IMPORT-INTAKE-MAPPING`, `admin-route-smoke` detail route. |
| ADM-27 | Import mapping/review/apply | P0 | Automated partial | Intake/mapping/readiness covered; full apply is Blocked by side-effect policy. |
| ADM-28 | Audit log read | P2 | Automated | `admin-route-smoke`, `api-contract-smoke` |
| ADM-29 | Users/Roles routes | P2 | Automated UI | `admin-route-smoke` checks route stability only. |
| ADM-30 | Permission-aware UI với role ít quyền | P0 | Blocked | Cần seed user role thấp hoặc fixture auth riêng. |

## API và contract

| ID | Mục tiêu | Rủi ro | Mức phủ | Bằng chứng |
| --- | --- | --- | --- | --- |
| API-01 | Health check | P0 | Automated | `API-HEALTH`, `ENV-01` |
| API-02 | Public read endpoints | P0 | Automated | `api-contract-smoke` |
| API-03 | Public contact/quote invalid + valid | P0 | Automated | `PUB-MUT-CONTACT`, `PUB-MUT-QUOTE` |
| API-04 | Admin auth | P0 | Automated | `AUTH-01` |
| API-05 | Highlight spec endpoints | P0 | Automated | `ADM-MUT-HIGHLIGHT`, `VALIDATION-DUPLICATE-HIGHLIGHT-SOURCE` |
| API-06 | Visibility dependency | P0 | Not covered | Cần fixture inactive/archived parent và public verify. |
| API-07 | Validation semantics | P1 | Automated partial | Invalid UUID + duplicate highlight covered; cần thêm duplicate domain khác. |
| API-08 | Import guardrails | P0 | Automated partial | Intake/mapping/readiness covered; apply guard without mutation still needs fixture. |

## Non-functional UX

| ID | Mục tiêu | Rủi ro | Mức phủ | Bằng chứng |
| --- | --- | --- | --- | --- |
| NFR-01 | Runtime stability route chính | P0 | Automated | `admin-route-smoke`, `public-ui-smoke` |
| NFR-02 | Responsive desktop/mobile | P0 | Automated | `public-ui-smoke`; admin mobile not in scope. |
| NFR-03 | Loading/empty/error state | P1 | Manual | Cần network-throttle hoặc fixture rỗng. |
| NFR-04 | Keyboard accessibility cơ bản | P1 | Manual | Cần test Tab/focus live. |
| NFR-05 | Error copy không lộ kỹ thuật | P1 | Manual/API partial | API invalid covered; UI copy still Manual. |
| NFR-06 | Admin data density và modal dài | P1 | Automated partial | Highlight popup route covered; visual density still Manual. |

## Ghi chú dữ liệu QA

- `end-user-smoke` tạo contact/quote QA thật và archive highlight QA sau khi verify public.
- `api-contract-smoke` tạo contact/quote QA thật, import batch QA, và archive highlight QA sau khi verify.
- `admin-route-smoke` có thể tạo import batch QA để mở detail route; không apply official data.
- Không script nào hard delete dữ liệu.
