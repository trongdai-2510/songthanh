# Design Handoff Admin Content Song Thanh

Phiên bản làm việc: `2026-04-24`

Nguồn bám theo:
- `AGENTS.md`
- `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
- `database/ddl/song_thanh_physical_schema_v2.sql`
- `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
- `docs/api-contract.md`

Phạm vi tài liệu này:
- Chỉ bao phủ `Admin content` cho Song Thanh.
- Bám `Strapi 5 admin shell`, không giả định một admin app độc lập.
- Không thiết kế sâu workspace import, chỉ giữ chỉ số import ở dashboard khi cần ngữ cảnh vận hành.
- Không tự tạo API shape mới ngoài những gì spec, schema và `docs/api-contract.md` đã xác nhận.

## Overview

### 1. Mục đích UI

Khu `Admin content` là không gian làm việc nội bộ để nhân sự Song Thanh:
- đăng nhập vào khu quản trị nội bộ
- cập nhật thông tin website và điều hướng
- quản lý taxonomy sản phẩm, nhóm sản phẩm và biến thể
- quản lý nội dung năng lực như dịch vụ và dự án
- xử lý liên hệ, yêu cầu báo giá và tài nguyên tệp
- quản lý người dùng nội bộ và phân quyền trong phạm vi Strapi admin
- nhìn nhanh tình trạng vận hành sau khi đăng nhập

UI phải ưu tiên:
- đọc nhanh trên desktop trong giờ hành chính
- thao tác ít bước
- nhìn rõ trạng thái nghiệp vụ
- hạn chế sai sót ở các thao tác ảnh hưởng dữ liệu công khai

### 2. Người dùng chính

- `Content editor`: cập nhật thông tin website, menu, trang nội dung, hình ảnh, tài liệu.
- `Catalog manager`: quản lý danh mục, thương hiệu, nhóm sản phẩm, biến thể, thông số.
- `Sales support`: theo dõi liên hệ, báo giá, ghi chú nội bộ, sao chép thông tin khách.
- `Admin/Super Admin`: xem dashboard tổng quát, cấu hình cao hơn, xử lý tình huống đặc biệt.

### 3. Hướng thị giác

Ngôn ngữ thị giác là `công nghiệp tin cậy`:
- light theme
- trung tính pha xanh thép
- nhấn mạnh độ rõ, tính tổ chức và cảm giác dữ liệu kỹ thuật
- tránh hiệu ứng trang trí thừa, tránh dark mode mặc định, tránh card lồng card

### 4. Kiến trúc điều hướng

Sidebar chia thành 8 cụm:

| Cụm | Màn hình |
| --- | --- |
| Tổng quan | Dashboard |
| Nội dung website | Cấu hình website, Menu, Trang nội dung, Banner, Chuyển hướng |
| Sản phẩm | Danh mục, Thương hiệu, Nhóm sản phẩm, Biến thể, Tài liệu kỹ thuật |
| Dịch vụ & Dự án | Dịch vụ, Dự án |
| Tệp | Tệp |
| Khách hàng & yêu cầu | Thông tin khách hàng, Liên hệ, Yêu cầu báo giá |
| Nhập liệu | Nhập dữ liệu |
| Hệ thống | Đăng nhập, Người dùng & phân quyền, Hồ sơ người dùng hiện tại, đăng xuất, Nhật ký hệ thống |

### 5. Luồng người dùng cốt lõi

1. Đăng nhập qua màn đăng nhập Strapi.
2. Vào `Dashboard`, xem nhanh số liên hệ mới, báo giá mới, sản phẩm đã xuất bản, dữ liệu chờ duyệt và hoạt động gần đây.
3. Đi vào một cụm chức năng qua sidebar.
4. Ở màn danh sách: tìm kiếm, lọc, phân trang, mở chi tiết hoặc tạo mới.
5. Ở màn chỉnh sửa: cập nhật dữ liệu trong bố cục `main form + contextual rail`, lưu hoặc gửi duyệt, xuất bản hoặc lưu trữ tùy nghiệp vụ.
6. Với thao tác nguy hiểm: luôn xác nhận trước khi archive, restore, bỏ liên kết hoặc xóa mềm.

### 6. Mức sẵn sàng theo module

| Module | Trạng thái hiện tại | Ghi chú triển khai |
| --- | --- | --- |
| Đăng nhập | `Strapi-owned` | Auth admin do Strapi quản lý; chỉ áp token và quy tắc UX, không xây auth riêng. |
| Dashboard | `API contract pending` | Spec có mô tả, nhưng repo chưa có route dashboard tổng hợp. |
| Cấu hình website | `Code-backed` | Có `website-settings` foundation, admin integration, action UID và UI live-data cho singleton `company_info` + `company_social_link`. |
| Menu điều hướng | `Code-backed` | Có `menu` foundation, admin integration, action UID và UI live-data cho danh sách menu, detail tree, item create/update/archive/restore và reorder bằng route thật. |
| Trang nội dung | `Code-backed` | Có `page-content` foundation, admin integration, action UID và UI live-data list/editor/archive/restore theo `docs/api-contract.md`. |
| Banner | `Code-backed` | Có `banner` foundation, admin integration, action UID và UI live-data list/detail/create/update/archive/restore theo `docs/api-contract.md`. Không có public homepage rendering trong slice này. |
| Chuyển hướng | `Code-backed` | Có `redirect-rule` foundation, `redirect-admin-integration`, action UID và UI live-data list/detail/create/update/archive/restore theo `docs/api-contract.md`. Không có public router, analytics, crawler, regex/wildcard hoặc hạ tầng Nginx/Cloudflare sync trong slice này. |
| Nhật ký hệ thống | `Code-backed` | Có `audit-log` foundation, `audit-log-admin-integration`, action UID `admin::song-thanh.audit-log.read` và UI live-data read-only list/detail theo `docs/api-contract.md`. Không có mutation, export, replay hoặc rollback. |
| Danh mục | `Code-backed` | Có `product-category-admin-integration`, action UID và UI live-data list/create/update/archive/restore theo `docs/api-contract.md`. |
| Thương hiệu | `Code-backed` | Có `brand-admin-integration`, action UID và UI live-data list/create/update/archive/restore theo `docs/api-contract.md`. |
| Nhóm sản phẩm | `Code-backed` | Parent `product_group` đã có admin integration, action UID và UI live-data list/detail/create/update/archive/restore. Biến thể, tài liệu, gallery và spec vẫn ngoài slice này. |
| Biến thể | `Code-backed` | Có `product-variant-admin-integration`, action UID và UI live-data list/detail/create/update/archive/restore theo `docs/api-contract.md`. Không có stock/cart/checkout. |
| Tài liệu kỹ thuật | `Code-backed` | Có `technical-document-admin-integration`, action UID và UI live-data list/detail/create/update/archive/restore metadata. Không có binary upload/download URL. |
| Dịch vụ | `Code-backed` | Có route admin đầy đủ theo `docs/api-contract.md`. |
| Dự án | `Code-backed` | Có route admin đầy đủ theo `docs/api-contract.md`. |
| Thông tin khách hàng | `Code-backed` | Có `customer_profile` + route admin standalone list/detail/create/update/archive/restore. Timeline và summary được tổng hợp từ `contact_request` + `quote_request`; không sửa dữ liệu khách gốc. |
| Liên hệ | `Code-backed` | Có `contact-request` foundation, `contact-admin-integration`, action UID và UI live-data cho list/detail/status/assignee/internal notes. Không có admin create contact. |
| Báo giá | `Code-backed` | Có `quote-request` foundation, `quote-admin-integration`, action UID và UI live-data cho list/detail/status/assignee/internal notes. Quote items chỉ đọc, không có admin create quote. |
| Tệp | `Code-backed` | Có `file-foundation` và `file-admin-integration` với route list/detail/usage/create metadata/archive/restore. |
| Người dùng & phân quyền | `Strapi-owned` | User, role, reset password và action-based permission thuộc Strapi admin. |

### 7. Quy tắc quyết định cho dev

- `review_status` và `publish_status` luôn là hai lớp điều khiển riêng.
- `deleted_at` là xóa mềm mặc định; UI dùng ngôn ngữ `Lưu trữ`, `Khôi phục`, không dùng `Xóa vĩnh viễn` làm hành vi chuẩn.
- Nếu module chưa có route rõ, UI vẫn được thiết kế đầy đủ nhưng phải có cờ `API contract pending` ở lớp triển khai, không tự bịa request/response.

### 8. Screen Inventory cực chi tiết theo từng màn

Inventory này mô tả ở mức `layout + component block + state + quyền + popup + readiness`.
Với các màn chưa có route rõ trong repo, lớp network chỉ được mô tả tới mức `readiness`, không tự suy diễn endpoint mới.

#### 8.1 App Shell

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Tạo khung làm việc ổn định cho toàn bộ admin, giúp người dùng biết mình đang ở đâu, có quyền gì, còn thay đổi chưa lưu hay không. |
| Entry points | Sau đăng nhập thành công, sau refresh session hợp lệ, sau deep-link vào một route admin hợp lệ. |
| Người dùng | Tất cả vai trò nội bộ đã xác thực. |
| Khối UI bắt buộc | `SidebarNav`, `Topbar`, `Breadcrumbs`, `RouteBanner`, `ContentViewport`, `ToastRegion`, `ModalRoot`, `DrawerRoot`, `UnsavedChangesGuard`. |
| Hành vi điều hướng | Sidebar chỉ hiển thị group và item mà vai trò hiện tại có quyền vào; route không đủ quyền vẫn bị chặn dù URL hợp lệ. |
| Hành động chính | Mở sidebar, chuyển màn, mở user menu, đăng xuất, quay lại dashboard, mở quick action nếu role có quyền. |
| Guardrails | Nếu page đang dirty, mọi route change, tab change, close drawer đều phải đi qua `UnsavedChangesGuard`. |
| Trạng thái bắt buộc | shell loading, session valid, session expired, forbidden route, global API failure, reconnect/retry nhẹ. |
| Readiness | `Strapi shell + Song Thanh plugin shell`. |

#### 8.2 Màn đăng nhập

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Cho phép nhân sự nội bộ vào khu quản trị với số thành phần tối thiểu, không thêm nội dung marketing. |
| Entry points | URL admin gốc, redirect từ session expired, redirect từ deep-link cần xác thực. |
| Người dùng | Tất cả vai trò nội bộ. |
| Khối UI bắt buộc | `BrandBlock`, `LoginTitle`, `IdentifierField`, `PasswordField`, `SubmitButton`, `LoginErrorBanner`. |
| Hành động chính | Nhập định danh, nhập mật khẩu, gửi form đăng nhập. |
| Hành động phụ | Hiển thị lỗi xác thực, thông báo tài khoản bị khóa hoặc phiên hết hạn nếu Strapi trả trạng thái tương ứng. |
| Trạng thái bắt buộc | default, submitting, invalid credential, locked/forbidden, session expired redirect. |
| Accessibility/guardrail | Focus mặc định vào `IdentifierField`, Enter submit được, lỗi phải được announce qua live region. |
| Readiness | `Strapi-owned`. |

##### 8.2.1 Bố cục và hierarchy chi tiết

| Vùng | Rule UI |
| --- | --- |
| `LoginLayout` | Canvas full-height, căn giữa theo trục dọc, khoảng thở lớn hơn app shell thường để tách bối cảnh “xác thực” khỏi “làm việc”. |
| `BrandBlock` | Chỉ gồm tên hệ thống, nhận diện Song Thanh và dòng mô tả ngắn về khu quản trị nội bộ. Không đặt KPI, illustration lớn, hoặc CTA ngoài luồng đăng nhập. |
| `LoginCard` | Rộng cố định ở mức vừa phải, ưu tiên đọc nhanh hơn trình diễn. Trên desktop dùng card đơn, không chia đôi trái-phải như landing page. |
| `LoginTitle` | Một `h1` duy nhất: tên khu quản trị hoặc tác vụ đăng nhập. Không dùng tiêu đề marketing. |
| `LoginForm` | Hai field theo thứ tự cố định `Identifier -> Password`, dưới cùng là một CTA duy nhất `Đăng nhập`. Không thêm nhiều đường dẫn phụ gây nhiễu. |
| `LoginErrorBanner` | Nằm ngay trên form actions hoặc dưới password field, giữ chiều cao đủ ổn định để layout không nhảy mạnh khi lỗi xuất hiện. |

##### 8.2.2 Luồng xác thực và chuyển hướng

1. Người dùng vào domain admin.
2. Lớp bảo vệ bên ngoài quyết định có hiển thị login hay chặn trước.
3. Người dùng nhập định danh và mật khẩu.
4. Strapi kiểm tra thông tin đăng nhập, trạng thái tài khoản và quyền hạn.
5. Nếu thành công, chuyển vào route đích hợp lệ.
6. Nếu có `returnTo`, chỉ dùng khi đó là internal route hợp lệ và người dùng có quyền xem.
7. Nếu không có `returnTo` hợp lệ, chuyển về `Dashboard`.
8. Nếu đăng nhập thành công nhưng route đích không đủ quyền, không logout; render `AccessDeniedState` và cho quay về `Dashboard`.

##### 8.2.3 Ma trận trạng thái đăng nhập

| Tình huống | Phản hồi UI |
| --- | --- |
| `default` | Hai field trống, nút chính sẵn sàng, không có banner lỗi. |
| `submitting` | Disable cả hai field và CTA, hiển thị loading ngay trên nút hoặc trong card, không khóa toàn trang bằng spinner lớn. |
| `invalid_credential` | Giữ nguyên `identifier`, xóa hoặc giữ `password` theo hành vi Strapi hiện có, hiện banner lỗi chung, không tiết lộ tài khoản có tồn tại hay không. |
| `account_locked_or_forbidden` | Hiện lỗi mức cao hơn lỗi nhập sai, giọng điệu rõ nhưng không tiết lộ chi tiết nội bộ. Không tự chuyển sang logout loop. |
| `session_expired` | Quay lại login với thông báo “phiên đã hết hạn”, không coi đây là lỗi nhập sai mật khẩu. |
| `network_error` | Hiện banner lỗi kết nối, cho phép thử lại ngay, không reset dữ liệu người dùng vừa nhập. |

##### 8.2.4 Rule copy và bảo mật cho login

- Copy phải ngắn, kỹ thuật và không đổ lỗi cho người dùng.
- Không hiển thị chi tiết kiểu `user không tồn tại` hay `mật khẩu sai`.
- Không thêm link “quên mật khẩu” nếu quy trình này không được Strapi/admin policy cho phép ở bề mặt hiện tại.
- Không thêm checkbox “ghi nhớ đăng nhập”, social login hoặc xác thực song song nếu chưa có scope rõ.
- Nếu môi trường là `staging` hoặc `development`, chỉ thêm badge môi trường ở mức nhỏ, không lấn át form.

##### 8.2.5 Stack form, CTA và popup của login

| Khu vực | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `CardHeader` | `EnvironmentBadge` tùy chọn, `LoginTitle`, `LoginSubtitle` | `EnvironmentBadge` chỉ hiện ở `development/staging`, đặt cùng hàng với tên hệ thống. `LoginSubtitle` là một dòng mô tả ngắn kiểu “Khu quản trị nội bộ”, không thêm nội dung marketing. |
| `FieldRow01` | label `Tài khoản`, `IdentifierField` | Field đầu tiên luôn nhận focus khi vào màn. Không thêm prefix icon hoặc dropdown tenant selector. |
| `FieldRow02` | label `Mật khẩu`, `PasswordField` | Có nút hiện/ẩn mật khẩu nếu Strapi core surface đã có; nếu core không có, không tự cấy thêm bằng cách fork flow login. |
| `AssistiveSlot` | `LoginErrorBanner` hoặc `SessionExpiredNotice` | Slot này phải giữ chiều cao ổn định để card không nhảy layout khi lỗi xuất hiện. Không dùng toast toàn cục cho lỗi đăng nhập. |
| `ActionRow` | `SubmitButton` | CTA chính duy nhất là `Đăng nhập`. Nút chiếm toàn chiều ngang card trên mobile và tablet, desktop vẫn full-width để tránh mắt phải quét thêm. Không có CTA phụ trong hàng này. |
| `SupportNoteRow` | helper text tĩnh rất ngắn | Chỉ dùng cho thông điệp kỹ thuật như “Nếu không vào được, liên hệ quản trị viên”. Không gắn link reset password riêng nếu flow đó không thuộc Strapi core surface hiện có. |

Rule popup và action:
- Không có modal hoặc drawer riêng cho login.
- `Enter` tại `IdentifierField` chuyển focus sang `PasswordField`; `Enter` tại `PasswordField` submit form.
- Trạng thái `submitting` là trạng thái disabled duy nhất của form. Login không có mode `read-only`.

##### 8.2.6 Boundary built-in và rule theo quyền cho login

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| Bề mặt hiện tại | `Strapi core login surface`; Song Thanh chỉ được skin token, spacing, hierarchy, error copy và environment badge. |
| Không được vượt ranh giới | Không tạo route login của plugin, không tạo auth context riêng, không thêm trường ngoài `Tài khoản` và `Mật khẩu`, không thêm dashboard chooser sau login. |
| Tất cả vai trò chưa xác thực | Đều thấy cùng một form login, không phân nhánh theo vai trò ngay trên màn login. |
| Đăng nhập thành công nhưng route đích không đủ quyền | Không quay lại form login. Chuyển vào shell đã xác thực rồi render `AccessDeniedState` ở route đích. |
| Thiếu quyền vào toàn bộ surface admin | Hiển thị banner mức lỗi cao: `Tài khoản không có quyền vào khu quản trị.` Không tiết lộ role nội bộ nào đang thiếu. |
| `network_error` | Banner: `Không kết nối được tới máy chủ. Thử lại với cùng thông tin vừa nhập.` |
| `session_expired` | Banner: `Phiên làm việc đã hết hạn. Đăng nhập lại để tiếp tục.` |
| `account_locked_or_forbidden` | Banner: `Tài khoản hiện không thể truy cập khu quản trị. Liên hệ quản trị viên.` |

#### 8.3 Dashboard

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Giúp người dùng sau đăng nhập thấy ngay KPI và việc cần xử lý tiếp theo theo đúng quyền của mình. |
| Entry points | Route mặc định sau login, click logo/top-level nav, deep-link từ thông báo nội bộ. |
| Người dùng | Tất cả vai trò nội bộ. |
| Bố cục | Hàng 1 là `KPIGrid`, cột trái là `ActivityTimeline`, cột phải là `LeadSnapshotPanel`, `PublishHealthPanel`, `ImportSnapshotPanel`. |
| Dữ liệu bắt buộc | số liên hệ mới, số báo giá mới, số sản phẩm đã xuất bản, số bản ghi chờ duyệt, số lô nhập đang xử lý, hoạt động gần đây. |
| Hành động chính | Mở màn đích từ card KPI, lọc nhanh dữ liệu theo trạng thái, mở item gần đây. |
| Hành động phụ | Ẩn các panel không liên quan với role hiện tại, giữ skeleton đúng kích thước card khi tải. |
| Trạng thái bắt buộc | first-load skeleton, partial panel error, empty activity, stale data banner, unauthorized card fallback. |
| Readiness | `API contract pending`; riêng panel import chỉ là snapshot, không kéo cả workspace import vào dashboard. |

##### 8.3.1 Layout chi tiết của dashboard

| Vùng | Thành phần bắt buộc | Rule layout |
| --- | --- | --- |
| `DashboardHeader` | `PageHeader`, `LastRefreshMeta`, `RefreshButton` | Header là một hàng duy nhất trên desktop. `RefreshButton` nằm mép phải, không có CTA tạo mới ở dashboard. |
| `KPIGrid` | 5 card: `Liên hệ mới`, `Báo giá mới`, `Sản phẩm đã xuất bản`, `Bản ghi chờ duyệt`, `Lô nhập đang xử lý` | Desktop dùng lưới 5 card cân bằng theo `minmax`; tablet xuống 2 cột; mobile 1 cột. Mỗi card có 3 hàng cố định: label, value slot, CTA/helper slot. |
| `MainColumn` | `ActivityTimeline` | Chiếm khoảng 8 cột desktop. Timeline dùng danh sách 5 hàng mặc định, mỗi hàng giữ chỗ cho `timestamp`, `action label`, `target label`, `open link`. Không giả định field mạng ngoài các semantic slot này. |
| `SideColumn` | `LeadSnapshotPanel`, `PublishHealthPanel`, `ImportSnapshotPanel` | Chiếm khoảng 4 cột desktop, xếp chồng dọc. Mỗi panel là một surface riêng, error/loading không kéo sập dashboard toàn cục. |
| `PanelChrome` | `PanelTitle`, `PanelMeta`, `PanelBody`, `PanelFooterAction` | Tất cả panel phụ dùng cùng chrome để AI/dev tái sử dụng. `PanelFooterAction` là text button, không dùng card action menu. |

##### 8.3.2 Chi tiết từng panel, CTA và visibility theo quyền

| Panel | Nội dung bắt buộc | CTA chính / phụ | Rule theo quyền |
| --- | --- | --- | --- |
| `KPICard.Contact` | `label`, `value`, `data freshness`, `open link slot` | Chính: `Mở liên hệ`; không có CTA phụ | Tất cả vai trò thấy số liệu nếu dashboard contract trả về. Chỉ `Giám đốc` và `Kinh doanh` thấy CTA mở màn liên hệ. Role khác chỉ thấy card read-only, không render link ẩn. |
| `KPICard.Quote` | `label`, `value`, `data freshness`, `open link slot` | Chính: `Mở báo giá`; không có CTA phụ | Chỉ `Giám đốc` và `Kinh doanh` có CTA. |
| `KPICard.PublishedProducts` | `label`, `value`, `data freshness`, `open link slot` | Chính: `Mở nhóm sản phẩm`; không có CTA phụ | `Giám đốc` và `Hỗ trợ sản phẩm` thấy CTA. `Hỗ trợ nội dung` chỉ thấy số. |
| `KPICard.PendingReview` | `label`, `value`, `data freshness`, `open link slot` | Chính: `Mở hàng chờ duyệt`; không có CTA phụ | CTA chỉ hiện cho vai trò có màn đích tương ứng. Nếu chưa có route đích code-backed, CTA vẫn được render dưới dạng route nội bộ của plugin, không gắn client HTTP tự tạo. |
| `KPICard.Import` | `label`, `value`, `data freshness`, `open link slot` | Chính: `Mở nhập dữ liệu`; không có CTA phụ | Chỉ `Giám đốc` và `Quản lý nhập liệu` thấy toàn card. Role khác không thấy card import, không hiển thị disabled placeholder. |
| `ActivityTimeline` | Mỗi hàng có `timestamp slot`, `module label slot`, `action label slot`, `target label slot`, `open action slot` | Chính: `Mở`; phụ: không có | Timeline được thấy bởi tất cả role. Nếu item trỏ tới màn user không vào được, giữ item dạng text-only và bỏ `Mở`. |
| `LeadSnapshotPanel` | Hai dòng cố định: `Liên hệ mới`, `Báo giá mới`; mỗi dòng có `count slot` và `open link slot` | `Mở liên hệ`, `Mở báo giá` | Chỉ render link khi role có route access tới màn đích. |
| `PublishHealthPanel` | Hai dòng cố định: `Đã xuất bản`, `Chờ duyệt`; mỗi dòng có `count slot` và `open link slot` | `Mở nhóm sản phẩm` hoặc `Mở trang nội dung` tùy quick link đã chốt trong plugin | Không hiển thị shortcut nào trỏ tới màn chắc chắn bị chặn. |
| `ImportSnapshotPanel` | Một dòng `Lô nhập đang xử lý`, một dòng `helper text` cho readiness | `Mở nhập dữ liệu` | Nếu role không có `import.read`, ẩn toàn panel khỏi sidebar dashboard region. |

##### 8.3.3 State, popup và boundary triển khai của dashboard

| Hạng mục | Rule bắt buộc |
| --- | --- |
| `loading` | First load hiển thị skeleton cho cả `KPIGrid`, 5 row skeleton cho `ActivityTimeline`, và 3 panel skeleton riêng biệt. |
| `empty` | `ActivityTimeline` có empty state riêng: `Chưa có hoạt động gần đây.` Các KPI/panel metric không dùng empty illustration, chỉ dùng giá trị `0` nếu contract trả về. |
| `error` | Mỗi panel lỗi phải có `RetryButton` cục bộ. Không dùng một banner chung để che toàn dashboard trừ khi shell mất session. |
| `read-only` | Dashboard luôn là màn read surface; không có mode edit. |
| `disabled` | `RefreshButton` disabled trong lúc reload. CTA panel disabled chỉ khi role có route access nhưng panel đang stale hoặc data chưa sẵn sàng, helper text: `Dữ liệu bảng điều khiển chưa sẵn sàng để mở chi tiết.` |
| Popup | Không mở modal từ dashboard ở pha này. Dashboard chỉ điều hướng hoặc refresh. |
| Built-in / custom | `Song Thanh plugin page`, không phải Strapi core surface. |
| Boundary không được vượt | Repo chưa xác nhận HTTP route dashboard. Dev chỉ được build full page shell, panel state, local read models và route CTA; không dựng HTTP client hoặc payload giả rồi xem như contract thật. |

#### 8.4 Màn cấu hình website

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Chỉnh singleton `company_info` và `company_social_link` tại một nơi duy nhất, giảm việc đi qua nhiều form nhỏ. |
| Entry points | Sidebar Song Thanh `Cấu hình website`, URL `/admin/song-thanh/website-settings`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Khối UI bắt buộc | `CompanyIdentitySection`, `ContactInfoSection`, `WorkingHoursSection`, `MapEmbedSection`, `SocialLinksRepeater`, `BrandAssetsSection`, `EntityMetaRail`. |
| Trường quan trọng | `display_name`, `legal_name`, `hotline`, `email`, `address`, `map_embed_code`, `working_hours_from`, `working_hours_to`, `logo_file_id`, `favicon_file_id`, social links. |
| Hành động chính | Sửa thông tin singleton, nhập UUID logo/favicon, thêm/sửa/lưu trữ/khôi phục social link, lưu cấu hình. |
| Hành động phụ | Lọc social link theo active/deleted/all; file picker, menu, page content và banner nằm ngoài slice này. |
| Popup bắt buộc | `UnsavedChangesGuard`, confirm archive/restore social link. |
| Trạng thái bắt buộc | loading singleton, first-time empty singleton, validation error, save success, read-only banner theo quyền. |
| Readiness | `Code-backed`. |

#### 8.5 Màn quản lý menu

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý menu nhiều cấp với thao tác kéo thả và modal riêng cho item để người dùng không bị rối. |
| Entry points | Song Thanh sidebar route `/admin/song-thanh/menus`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Khối UI bắt buộc | `MenuCardList`, `MenuEditorDrawer`, `MenuTree`, `MenuTreeItem`, `MenuItemModal`, `LinkTargetInspector`. |
| Dữ liệu bắt buộc | danh sách menu, item tree, `link_type`, `link_target`, `status`, `sort_order`, parent-child relation. |
| Hành động chính | Chọn một menu, tạo/sửa/lưu trữ/khôi phục menu, thêm item, sửa item, đổi thứ tự bằng route reorder, đổi cấp cha, đổi `status`, lưu. |
| Hành động phụ | expand/collapse tree và drag-drop polish chưa nằm trong slice hiện tại; reorder đang dùng nút lên/xuống gọi route thật. |
| Popup bắt buộc | thêm mục menu, xóa mục menu, cảnh báo rời trang chưa lưu. |
| Validation/guardrail | `group` không yêu cầu target, item không được làm cha của chính nó, đổi parent không tạo vòng lặp. |
| Trạng thái bắt buộc | empty menu, empty selected menu, drag disabled, reorder saving, conflict error khi thứ tự không hợp lệ. |
| Readiness | `Code-backed`. |

#### 8.6 Màn quản lý trang nội dung

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `page_content` theo mô hình list-detail-editor, tách rõ workflow duyệt và xuất bản. |
| Entry points | Sidebar `Website > Trang nội dung`, route `/admin/song-thanh/page-contents`, deep-link từ dashboard hoặc search nội bộ. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Màn danh sách | `EntityListPage` với cột bắt buộc: tiêu đề, slug, `review_status`, `publish_status`, updated_at, updated_by. |
| Màn editor | `title`, `slug`, `excerpt`, `content_html`, `featured_image_file_id`, SEO fields, workflow rail, toolbar. |
| Hành động chính | tạo mới, sửa, lưu nháp, gửi chờ duyệt, duyệt, xuất bản, lưu trữ, khôi phục. |
| Hành động phụ | nhập UUID ảnh đại diện và OG image đã có trong File Manager; file picker, preview công khai và duplicate draft chưa nằm trong slice code-backed hiện tại. |
| Popup bắt buộc | xác nhận lưu trữ/khôi phục, cảnh báo rời trang chưa lưu. |
| Validation/guardrail | slug đúng định dạng, title không rỗng, không collapse `review_status` và `publish_status`, không cho xuất bản khi parent/global state không hợp lệ. |
| Trạng thái bắt buộc | loading list, loading editor, empty list, no search result, validation error, forbidden workflow action. |
| Readiness | `Code-backed`. |

#### 8.6.1 Màn quản lý banner

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `banner` theo mô hình list-detail-editor, chỉ điều khiển metadata banner, ảnh, liên kết và trạng thái. |
| Entry points | Sidebar `Website > Banner`, route `/admin/song-thanh/banners`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Màn danh sách | `BannerManagerPage` với cột bắt buộc: tiêu đề, vị trí, `image_file_id`, `link_type/link_target`, trạng thái, sort_order, updated_at. |
| Màn editor | `position`, `title`, `image_file_id`, `link_type`, `link_target`, `sort_order`, `status`. |
| Hành động chính | tạo mới, sửa, lưu, lưu trữ, khôi phục. |
| Hành động phụ | nhập UUID ảnh đã có trong File Manager; file picker, upload ảnh, carousel engine và public homepage rendering chưa nằm trong slice code-backed hiện tại. |
| Popup bắt buộc | xác nhận lưu trữ/khôi phục, cảnh báo rời trang chưa lưu. |
| Validation/guardrail | title và position không rỗng, `image_file_id` là UUID file metadata đang active, `link_target` bắt buộc khi `link_type` không phải `none`. |
| Trạng thái bắt buộc | loading list, loading detail, empty list, no search result, validation error, read-only banner theo quyền. |
| Readiness | `Code-backed`. |

#### 8.7 Màn quản lý danh mục

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý taxonomy `product_category` theo cây cha-con, có chặn lưu trữ khi đang còn ràng buộc. |
| Entry points | Sidebar `Taxonomy & sản phẩm > Danh mục`. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Màn danh sách | tree/list có cột tên, parent, cấp, trạng thái, số sản phẩm, sort_order, hành động. |
| Màn editor | tên, slug, mô tả ngắn, icon file, parent, sort_order, status, metadata rail. |
| Hành động chính | tạo danh mục, sửa, đổi parent, đổi thứ tự, lưu, lưu trữ, khôi phục. |
| Hành động phụ | filter theo root level, tìm danh mục con, xem số product group đang dùng. |
| Popup bắt buộc | chọn icon file, confirm archive khi còn child/product dependency, unsaved warning. |
| Validation/guardrail | không tự làm cha của chính mình, không tạo vòng lặp tổ tiên, chặn archive nếu còn product group hoặc child chưa xử lý. |
| Trạng thái bắt buộc | loading list, empty taxonomy, no-result, dependency-blocked archive, save error, read-only banner theo quyền. |
| Readiness | `Code-backed`. |

#### 8.8 Màn quản lý thương hiệu

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `brand` với logo, slug, trạng thái và quan hệ tới `product_group`. |
| Entry points | Sidebar `Taxonomy & sản phẩm > Thương hiệu`. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Màn danh sách | logo thumbnail, tên, slug, status, số product group dùng thương hiệu, updated_at. |
| Màn editor | tên, slug, mô tả, logo file, website/url nếu spec cho phép, status, metadata rail. |
| Hành động chính | tạo, sửa, chọn logo, lưu, ẩn/hiện lại bằng `status`, lưu trữ, khôi phục. |
| Hành động phụ | xem nhanh danh sách product group liên quan, lọc theo active/inactive. |
| Popup bắt buộc | chọn logo, confirm ẩn thương hiệu với cảnh báo product group cùng brand sẽ không hiển thị ngoài website, confirm archive khi còn product group phụ thuộc. |
| Validation/guardrail | brand name không rỗng, slug hợp lệ, `Ẩn` chỉ đổi `status = inactive` và dựa vào public visibility guard, chặn thao tác phá quan hệ nếu product group công khai đang dùng brand này. |
| Trạng thái bắt buộc | loading list, empty brand, no-result, dependency warning, save error, read-only banner theo quyền. |
| Readiness | `Code-backed`. |

#### 8.9 Màn danh sách nhóm sản phẩm

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Rà soát toàn cục parent `product_group`, tìm nhanh theo thương hiệu, danh mục, workflow và đi vào editor parent-only. |
| Entry points | Sidebar `Taxonomy & sản phẩm > Nhóm sản phẩm`, deep-link từ service/project relation picker. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Bảng bắt buộc | thumbnail, tên nhóm, brand, category, status, `review_status`, `publish_status`, số biến thể, updated_at. |
| Hành động chính | tạo mới, tìm kiếm, lọc, mở editor, lưu trữ, khôi phục. |
| Hành động phụ | lọc theo `deleted_at`; mở nhanh biến thể/tài liệu và export selection vẫn chưa wire trong parent slice. |
| Popup bắt buộc | confirm archive/restore, blocked dialog nếu brand/category cha đã inactive. |
| Validation/guardrail | không cho public preview khi brand/category/group state không hợp lệ, row action thay đổi theo quyền. |
| Trạng thái bắt buộc | loading skeleton, empty no-data, empty no-filter-result, partial row error, access denied, archive/restore confirm. |
| Readiness | `Code-backed` cho parent list live-data. |

#### 8.10 Màn editor nhóm sản phẩm

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Là màn flagship của admin, quản lý trọn `product_group`, `product_variant`, spec chung, tài liệu và tối ưu hiển thị trong một flow có cấu trúc. |
| Entry points | Tạo mới từ list, edit từ list, deep-link từ variant registry, relation jump từ service/project. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Khối UI bắt buộc | `PageHeader`, `EntityToolbar`, `WorkflowStrip`, `EditorTabs`, `EntityMetaRail`, `UnsavedChangesGuard`. |
| 7 tab bắt buộc | `Thông tin cơ bản`, `Nội dung giới thiệu`, `Hình ảnh`, `Biến thể`, `Thông số chung`, `Tài liệu`, `Tối ưu hiển thị`. |
| Tab thông tin cơ bản | `name`, `slug`, `category_id`, `brand_id`, `status`, `sort_order`, `thumbnail_file_id`, `short_description`. |
| Tab nội dung giới thiệu | `short_description`, `detailed_description`, block nội dung kỹ thuật dùng cho public product page. |
| Tab hình ảnh | gallery của `product_image`, thumbnail chính, sort_order, alt/label nếu UI cần. |
| Tab biến thể | `VariantTable`, `VariantModal`, hàng action sửa/xóa mềm, trạng thái `public_price_mode`, `review_status`, `publish_status`. |
| Tab thông số chung | `SpecGroupList`, `SpecRowEditor`, reorder group, reorder row, status cho từng dòng nếu cần hiện/ẩn. |
| Tab tài liệu | `DocumentTable`, `DocumentModal`, `is_public`, `document_type`, version, sort_order, file relation. |
| Tab tối ưu hiển thị | SEO title, SEO description, OG image, cờ hiển thị công khai, thông báo phụ thuộc brand/category. |
| Hành động chính | lưu nháp, gửi chờ duyệt, duyệt, xuất bản, lưu trữ, khôi phục, thêm biến thể, thêm nhóm spec, thêm tài liệu. |
| Popup bắt buộc | thêm biến thể, sửa biến thể, xóa biến thể, thêm nhóm thông số, thêm dòng thông số, chọn ảnh, chọn tệp, xác nhận xuất bản, xác nhận lưu trữ, cảnh báo rời trang chưa lưu. |
| Validation/guardrail | chặn trùng `external_code`, `sku`, `model_code`; `public_price_amount` chỉ hiển thị khi `public_price_mode = public_price`; không cho workflow tiến sai thứ tự; không cho xuất bản nếu category/brand/group đang inactive hoặc archived. |
| Trạng thái bắt buộc | loading theo tab, saving toolbar, row-level validation, archive blocked, dirty tab badge, relation dependency banner. |
| Readiness | `Foundation-only` cho full 7-tab editor. Parent-only editor hiện đã `Code-backed` cho field gốc của `product_group`; tab biến thể/spec/tài liệu/gallery vẫn chưa wire. |

#### 8.11 Màn quản lý biến thể riêng

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Rà soát `product_variant` toàn cục, phát hiện trùng mã, sai price mode, sai workflow mà không cần mở từng product group. |
| Entry points | Sidebar `Taxonomy & sản phẩm > Biến thể`, quick link từ ProductGroupEditor. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Bảng bắt buộc | variant_name, product_group, brand, `external_code`, `sku`, `model_code`, `public_price_mode`, status, review, publish. |
| Hành động chính | lọc theo brand/group/status, mở variant modal hoặc jump về product group editor, lưu trữ, khôi phục. |
| Hành động phụ | highlight duplicate code, filter theo `public_price_mode`, rà variant không có spec riêng. |
| Popup bắt buộc | sửa biến thể, xác nhận lưu trữ, blocked dialog nếu variant thuộc group đã archived. |
| Validation/guardrail | không cho đổi group sang product_group không hợp lệ, không cho publish khi group cha chưa đạt trạng thái công khai. |
| Trạng thái bắt buộc | loading skeleton, empty list, no-result, relation-missing warning, duplicate warning, access denied, archive/restore confirm. |
| Readiness | `Code-backed`. |

#### 8.12 Màn quản lý tài liệu kỹ thuật

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `technical_document` ở mức toàn cục, tách khỏi editor nhóm sản phẩm để thuận tiện rà soát version và public flag. |
| Entry points | Sidebar `Taxonomy & sản phẩm > Tài liệu kỹ thuật`, jump từ tab tài liệu của ProductGroupEditor. |
| Người dùng | Giám đốc, người hỗ trợ sản phẩm. |
| Bảng bắt buộc | document_name, document_type, product_group, version_label, is_public, status, updated_at. |
| Hành động chính | tạo, sửa metadata, nhập `file_id`, đổi `is_public`, lưu trữ, khôi phục. |
| Hành động phụ | filter theo type, filter theo product group, filter theo file id. Preview/download không nằm trong contract hiện tại. |
| Popup bắt buộc | xác nhận lưu trữ, xác nhận khôi phục. Chọn tệp/file picker chưa nằm trong slice này. |
| Validation/guardrail | `document_name` không rỗng; `document_type = datasheet|manual|catalogue|certificate|other`; `file_id` bắt buộc và trỏ tới `file_metadata`; `product_group_id` bắt buộc và phải usable cho business flow; `status = active|inactive`. |
| Trạng thái bắt buộc | loading, empty, filtered empty, error, save success, archive/restore confirm, access denied, read-only. |
| Readiness | `Code-backed`. |

#### 8.13 Màn quản lý dịch vụ

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `service` với relation tới `product_group`, theo pattern list-detail-editor đã có contract. |
| Entry points | Sidebar `Năng lực doanh nghiệp > Dịch vụ`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Màn danh sách | title, slug, status, review, publish, relation count, updated_at, updated_by. |
| Màn editor | `title`, `slug`, `description`, `image_file_id`, SEO fields, related product groups, workflow rail. |
| Hành động chính | tạo, sửa, lưu nháp, gửi duyệt, duyệt, xuất bản, lưu trữ, khôi phục, cập nhật relation product group. |
| Hành động phụ | chọn image/OG image, preview công khai, remove relation product group có confirm. |
| Popup bắt buộc | chọn ảnh, xác nhận publish, xác nhận archive, relation remove confirm, unsaved warning. |
| Validation/guardrail | bind thật vào action UIDs `service.read/create/update` và `service-product-group.update`; không cho relation tới group archived. |
| Trạng thái bắt buộc | loading list/detail, empty state, relation-loading, 403 nếu thiếu quyền action-level. |
| Readiness | `Code-backed`. |

#### 8.14 Màn quản lý dự án

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `project` cùng pattern với `service`, có relation product group và workflow review/publish riêng. |
| Entry points | Sidebar `Năng lực doanh nghiệp > Dự án`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung. |
| Màn danh sách | title, slug, status, review, publish, relation count, updated_at, updated_by. |
| Màn editor | `title`, `slug`, `location`, `project_year`, `description`, `image_file_id`, SEO fields, related product groups. |
| Hành động chính | tạo, sửa, lưu nháp, gửi duyệt, duyệt, xuất bản, lưu trữ, khôi phục, cập nhật relation product group. |
| Hành động phụ | preview công khai, duplicate draft, reorder relation list. |
| Popup bắt buộc | chọn ảnh, xác nhận publish/archive, relation remove confirm, unsaved warning. |
| Validation/guardrail | bind thật vào `project.read/create/update` và `project-product-group.update`; không cho relation tới group inactive/deleted. |
| Trạng thái bắt buộc | loading, empty, relation error, 403 action denial, save success toast. |
| Readiness | `Code-backed`. |

#### 8.14A Màn thông tin khách hàng

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Tạo một lớp hồ sơ khách hàng riêng để gom lịch sử `contact_request` và `quote_request` theo từng khách, đồng thời vẫn giữ dữ liệu gốc ở các workbench nguồn. |
| Entry points | Sidebar `Khách hàng & yêu cầu > Thông tin khách hàng`, deep-link từ màn Liên hệ hoặc Yêu cầu báo giá. |
| Người dùng | Giám đốc, bộ phận kinh doanh. |
| Bố cục | list workbench ở canvas chính, route detail riêng với bố cục `main content + contextual rail`, timeline tương tác là khối trung tâm. |
| Dữ liệu bắt buộc | `full_name`, `phone`, `email`, `company_name`, `contact_count`, `quote_count`, `last_interaction_at`, timeline interaction, danh sách liên hệ liên quan, danh sách báo giá liên quan. |
| Hành động chính | mở chi tiết, tạo hồ sơ mới, sửa hồ sơ, lưu trữ, khôi phục, mở bản ghi Liên hệ/Báo giá gốc. |
| Hành động phụ | tìm kiếm theo tên/công ty/phone/email, lọc theo nguồn `contact/quote/both`, lọc `đang hoạt động/đã lưu trữ`. |
| Popup bắt buộc | confirm lưu trữ, confirm khôi phục. Không dùng modal nhỏ để xem detail. |
| Validation/guardrail | `full_name` bắt buộc; `email` nếu có phải đúng format; không có field `address`; không được mutate `contact_request` / `quote_request` gốc từ màn này. |
| Trạng thái bắt buộc | loading list riêng, loading detail riêng, empty state khi chưa có hồ sơ, read-only banner khi hồ sơ đã lưu trữ, error pane không làm vỡ list. |
| Readiness | `Code-backed`. |

##### 8.14A.1 Layout chi tiết, danh sách và rail của màn thông tin khách hàng

| Vùng | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `CustomerHeader` | `PageHeader`, `SearchField`, `FilterBar`, CTA `Tạo khách hàng` | Không biến thành bảng CRUD khô. Danh sách phải ưu tiên scan nhanh và nhảy sang detail mượt. |
| `CustomerList` | row/card hybrid với `full_name`, `company_name`, `phone/email`, `last_interaction_at`, badge `x liên hệ`, badge `y báo giá`, trạng thái archive | Mỗi row tối thiểu có CTA `Xem`; `Sửa`, `Lưu trữ`, `Khôi phục` theo quyền. Không dùng inline edit ở list. |
| `CustomerDetailMain` | `CustomerProfileCard`, `InteractionTimeline`, `RelatedContactsSection`, `RelatedQuotesSection` | Timeline là khối chính. Interaction đã lưu trữ vẫn hiện trong timeline với badge `Đã lưu trữ`. |
| `CustomerProfileCard` | `full_name`, `company_name`, `phone`, `email` | Chỉ sửa field hồ sơ. Không render field `address` trong màn này. |
| `InteractionTimeline` | item từ `contact_request` và `quote_request` | Mỗi item phải mở được bản ghi gốc; quote item hiển thị `item_count`, contact item hiển thị `source_page` nếu có. |
| `RelatedContactsSection` | danh sách `contact_request` liên quan | Đọc-only, mở deep-link sang workbench Liên hệ. |
| `RelatedQuotesSection` | danh sách `quote_request` liên quan | Đọc-only, mở deep-link sang workbench Yêu cầu báo giá. |
| `CustomerRail` | trạng thái hồ sơ, số liên hệ, số báo giá, thời điểm tương tác gần nhất, CTA nhanh | `Lưu trữ` và `Khôi phục` nằm ở rail, không trộn vào form chính. |

##### 8.14A.2 Permission-driven visibility và boundary của màn thông tin khách hàng

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| `Giám đốc` | Thấy menu, vào route, tạo/sửa/lưu trữ/khôi phục đầy đủ. |
| `Kinh doanh` | Thấy menu, vào route, tạo/sửa/lưu trữ/khôi phục theo action thực được cấp. |
| Role khác | Ẩn menu `Thông tin khách hàng`; deep-link trực tiếp render `AccessDeniedState`. |
| Route được cấp nhưng thiếu action mutate | Vẫn xem list/detail/timeline được; ẩn CTA tạo/sửa/lưu trữ/khôi phục; helper text nêu rõ màn đang ở chế độ chỉ đọc. |
| Built-in / custom | `Song Thanh` standalone admin page, không phải Strapi core surface. |
| Boundary không được vượt | Không sửa `full_name`, `phone`, `email`, `company_name`, `message`, `address`, `quote_item` ở dữ liệu gốc của Liên hệ/Báo giá từ workbench này. Hồ sơ khách hàng là lớp master riêng, lịch sử là read-only derived data. |

#### 8.15 Màn xử lý liên hệ

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Giúp bộ phận kinh doanh xử lý nhanh `contact_request` mà không phải nhảy qua nhiều màn. |
| Entry points | Sidebar `Khách hàng & yêu cầu > Liên hệ`, dashboard lead card. |
| Người dùng | Giám đốc, bộ phận kinh doanh. |
| Bố cục | list bên trái hoặc table, detail pane/drawer bên phải, `NotesPanel`, status rail, quick-copy actions. |
| Dữ liệu bắt buộc | full_name, phone, email, company_name, message, status, assigned_to, created_at, internal notes. |
| Hành động chính | mở chi tiết, thêm ghi chú, đổi trạng thái `new/in_progress/done/spam/invalid`, copy phone/email. |
| Hành động phụ | lọc theo trạng thái, lọc theo người phụ trách, mark spam, mở lịch sử note. |
| Popup bắt buộc | thêm ghi chú, confirm mark spam/invalid nếu cần, retry failure dialog. |
| Validation/guardrail | note_text không rỗng, status change phải cập nhật timeline rõ, không cho edit dữ liệu gốc customer trừ khi có scope thay đổi sau này. |
| Trạng thái bắt buộc | loading list, empty new leads, detail not found, note posting, stale assignment info, API pending banner. |
| Readiness | `API contract pending`. |

##### 8.15.1 Layout chi tiết, cột bảng và pane của màn liên hệ

| Vùng | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `LeadHeader` | `PageHeader`, `FilterBar`, `SearchField` | Filter tối thiểu: `status`, `assigned_to`, `created_at range`. Không gắn bulk action destructive ở header. |
| `LeadTable` | Cột: `Trạng thái`, `Họ tên`, `Công ty`, `Điện thoại`, `Email`, `Nguồn trang`, `Người phụ trách`, `Tạo lúc`, `Cập nhật`, `Tác vụ` | `Điện thoại` và `Email` phải hỗ trợ quick-copy ngay trong cell. `Tác vụ` tối thiểu có `Mở chi tiết`. Không có inline-edit trên dòng. |
| `LeadDetailPane` | `LeadIdentityCard`, `LeadMessageSection`, `ProcessingSection`, `NotesPanel`, `TraceSection` | Pane mở bên phải trên desktop, thành drawer full-height trên tablet/mobile. Không mở modal chồng modal để đọc lead. |
| `LeadIdentityCard` | `full_name`, `company_name`, `phone`, `email` | `phone` và `email` mỗi field có nút copy riêng, không dùng menu ba chấm cho hành động này. |
| `LeadMessageSection` | `message`, `source_page` | `message` hiển thị multiline đọc được ngay. `source_page` là text/copyable field, không auto-link ra public site nếu route public chưa được xác nhận. |
| `ProcessingSection` | `status`, `assigned_to`, `created_at`, `updated_at` | `status` là control nổi bật nhất của pane. `assigned_to` dùng picker hoặc read-only chip tùy quyền thực tế. |
| `NotesPanel` | danh sách note với `added_by`, `created_at`, `note_text`, `composer` inline | Note composer nằm ngay cuối danh sách note. Không mở modal riêng cho thao tác thêm note chuẩn. |
| `TraceSection` | `ip_address`, `user_agent` | Đặt trong accordion/collapse để không chiếm không gian mặc định. |

##### 8.15.2 CTA, dialog và state chi tiết của màn liên hệ

| Hạng mục | Rule bắt buộc |
| --- | --- |
| CTA chính | Trong `ProcessingSection`, CTA chính là `Lưu xử lý`. CTA này gom việc đổi `status` và `assigned_to` thành một lần lưu. |
| CTA phụ | `Thêm ghi chú` là action inline trong `NotesPanel`; `Sao chép số điện thoại`, `Sao chép email` nằm cạnh field tương ứng; `Làm mới` nằm ở header pane. |
| CTA nguy hiểm | `Đánh dấu spam`, `Đánh dấu không hợp lệ` nằm cuối `ProcessingSection`, tách khỏi CTA chính bằng khoảng cách lớn hơn và màu destructive. |
| Dialog bắt buộc | `LeadStatusConfirmDialog` chỉ mở khi chuyển sang `spam` hoặc `invalid`. Nội dung phải nêu rõ lead sẽ được gắn trạng thái nào và ai đang thao tác. |
| Dialog lỗi | `LeadMutationErrorDialog` chỉ dùng khi mutation thất bại sau khi user đã xác nhận hành động destructive. Lỗi note thường hiển thị inline trong `NotesPanel`, không bật modal. |
| `loading` | List loading và detail loading tách riêng. Chọn lead mới không làm shell cả màn nhấp nháy. |
| `empty` | `empty-new` cho trạng thái không còn lead mới, `empty-filtered` cho bộ lọc không ra kết quả. Hai empty state dùng copy khác nhau. |
| `error` | `list error` hiển thị ở canvas chính; `detail error` hiển thị trong pane, vẫn giữ list để user chọn lead khác. |
| `read-only` | Nếu route vào được nhưng role không có `process_lead`, vẫn hiển thị bảng và pane, nhưng `status`, `assigned_to`, note composer đều read-only. |
| `disabled helper text` | `Vai trò hiện tại không có quyền xử lý lead.` cho `status` và `assigned_to`; `Vai trò hiện tại không có quyền thêm ghi chú nội bộ.` cho note composer. |

##### 8.15.3 Permission-driven visibility và boundary của màn liên hệ

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| `Giám đốc` | Thấy menu, vào route, xử lý lead đầy đủ, dùng CTA nguy hiểm. |
| `Kinh doanh` | Thấy menu, vào route, dùng `Lưu xử lý`, `Thêm ghi chú`, copy thông tin, đổi trạng thái lead. |
| Role khác | Không thấy menu `Liên hệ`; nếu deep-link trực tiếp thì render `AccessDeniedState`. |
| Route được cấp nhưng thiếu action xử lý | Table/pane vẫn render ở chế độ xem; ẩn CTA destructive, giữ helper text disabled cho `status`, `assigned_to` và note composer. |
| Built-in / custom | `Song Thanh plugin page`, không phải Strapi core surface. |
| Boundary không được vượt | Không sửa dữ liệu gốc khách gửi (`full_name`, `phone`, `email`, `message`) từ workbench này. Chỉ xử lý `status`, `assigned_to` và `contact_internal_note` qua contract thật đã đăng ký. |

#### 8.16 Màn xử lý báo giá

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Theo dõi `quote_request`, `quote_item`, `quote_internal_note` và giúp sales copy thông tin xử lý nhanh. |
| Entry points | Sidebar `Khách hàng & yêu cầu > Yêu cầu báo giá`, dashboard quote card. |
| Người dùng | Giám đốc, bộ phận kinh doanh. |
| Bố cục | list/table, detail view, quote item table, `NotesPanel`, status rail, quick-copy bar. |
| Dữ liệu bắt buộc | full_name, phone, email, company_name, note/message, status, quote items, requested quantity nếu có, internal notes. |
| Hành động chính | mở chi tiết, thêm ghi chú, đổi trạng thái xử lý, copy contact info, rà sản phẩm/biến thể khách quan tâm. |
| Hành động phụ | lọc theo status, highlight quote có product group đã archived, jump sang product group nếu cần tra cứu. |
| Popup bắt buộc | thêm ghi chú, confirm mark spam/invalid, detail drawer cho item dài. |
| Validation/guardrail | không cho sửa `quote_item` gốc từ màn sales, chỉ đọc và ghi chú; trạng thái phải theo tập `new/in_progress/done/spam/invalid`. |
| Trạng thái bắt buộc | loading, empty, item relation missing, note posting, permission-aware read-only. |
| Readiness | `Code-backed`. |

##### 8.16.1 Layout chi tiết, cột bảng và bảng item của màn báo giá

| Vùng | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `QuoteHeader` | `PageHeader`, `FilterBar`, `SearchField` | Filter tối thiểu: `status`, `assigned_to`, `created_at range`. Không có bulk mutate. |
| `QuoteTable` | Cột: `Trạng thái`, `Họ tên`, `Công ty`, `Điện thoại`, `Email`, `Số mục`, `Người phụ trách`, `Tạo lúc`, `Cập nhật`, `Tác vụ` | `Số mục` là count của `quote_item`. `Tác vụ` mặc định chỉ có `Mở chi tiết`. |
| `QuoteDetailPane` | `QuoteIdentityCard`, `QuoteAddressSection`, `QuoteMessageSection`, `QuoteItemsTable`, `ProcessingSection`, `NotesPanel`, `TraceSection` | Pane và drawer responsive giống màn liên hệ để tái sử dụng workbench pattern. |
| `QuoteIdentityCard` | `full_name`, `company_name`, `phone`, `email` | Có nút copy riêng cho `phone` và `email`. |
| `QuoteAddressSection` | `address` | `address` hiển thị dạng multiline, có nút copy riêng nếu field có dữ liệu. |
| `QuoteMessageSection` | `message` | Hiển thị trọn nội dung khách gửi, không truncate cứng trong pane chi tiết. |
| `QuoteItemsTable` | Cột: `Nhóm sản phẩm`, `Biến thể`, `Số lượng`, `Ghi chú`, `Tình trạng liên kết` | `Tình trạng liên kết` phải báo rõ item nào đang trỏ tới `product_group` hoặc `product_variant` đã inactive/deleted. Không cho sửa inline các dòng item. |
| `ProcessingSection` | `status`, `assigned_to`, `created_at`, `updated_at` | CTA chính và CTA nguy hiểm đặt tại đây, không tản mát qua nhiều block. |
| `NotesPanel` | danh sách note với `added_by`, `created_at`, `note_text`, `composer` inline | Cùng pattern với màn liên hệ để giảm chi phí học UI. |

##### 8.16.2 CTA, dialog và state chi tiết của màn báo giá

| Hạng mục | Rule bắt buộc |
| --- | --- |
| CTA chính | `Lưu xử lý` trong `ProcessingSection`. |
| CTA phụ | `Thêm ghi chú`, `Sao chép số điện thoại`, `Sao chép email`, `Sao chép địa chỉ`. |
| CTA nguy hiểm | `Đánh dấu spam`, `Đánh dấu không hợp lệ`. |
| Dialog bắt buộc | `QuoteStatusConfirmDialog` khi chuyển sang `spam` hoặc `invalid`. `QuoteItemDetailDialog` chỉ mở khi ghi chú dòng quá dài hoặc relation warning cần xem chi tiết. |
| `loading` | List, detail pane và `QuoteItemsTable` có skeleton riêng. |
| `empty` | `empty-new` khi chưa có yêu cầu báo giá mới; `empty-filtered` khi bộ lọc loại hết kết quả. |
| `error` | `detail error` vẫn phải giữ `QuoteTable`; `item relation missing` hiển thị warning inline trong `QuoteItemsTable`, không chặn đọc toàn bộ quote. |
| `read-only` | Nếu route view có nhưng không có `process_lead`, `ProcessingSection` và note composer chuyển sang read-only, `QuoteItemsTable` vẫn đọc được đủ. |
| `disabled helper text` | `Vai trò hiện tại không có quyền cập nhật xử lý báo giá.` cho `status`/`assigned_to`; `Vai trò hiện tại không có quyền thêm ghi chú nội bộ.` cho `NotesPanel`. |

##### 8.16.3 Permission-driven visibility và boundary của màn báo giá

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| `Giám đốc` | Thấy menu, vào route, xử lý quote đầy đủ. |
| `Kinh doanh` | Thấy menu, vào route, xử lý trạng thái và ghi chú, copy thông tin khách. |
| Role khác | Ẩn menu `Báo giá`; deep-link trực tiếp bị chặn bằng `AccessDeniedState`. |
| Route được cấp nhưng thiếu action xử lý | Giữ `QuoteTable`, `QuoteDetailPane`, `QuoteItemsTable` ở chế độ xem; ẩn CTA mutate, giữ helper text disabled. |
| Built-in / custom | `Song Thanh plugin page`. |
| Boundary không được vượt | Không cho sửa `quote_item` gốc, không sửa lại dữ liệu khách gửi. Workbench này chỉ phục vụ đọc, xử lý trạng thái, gán người phụ trách và ghi chú nội bộ khi contract thật tồn tại. |

#### 8.17 Màn quản lý tệp

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý `file_metadata` và `file_usage`, cho phép preview, lọc, tìm file mồ côi và chặn thao tác phá quan hệ. |
| Entry points | Sidebar `Tệp > Tệp`, jump từ `FilePicker`. |
| Người dùng | Giám đốc, người hỗ trợ nội dung, người hỗ trợ sản phẩm. |
| Bảng bắt buộc | thumbnail/icon, original_filename, mime_type, file_size, storage_location, is_orphan, usage_count, uploaded_at. |
| Hành động chính | lọc theo loại file, preview, chọn dùng, tải lên, xem usage, lưu trữ, khôi phục. |
| Hành động phụ | lọc file orphan, copy URL nội bộ nếu policy cho phép, jump tới entity đang dùng file. |
| Popup bắt buộc | preview file, usage detail drawer, upload dialog, confirm archive khi usage_count > 0. |
| Validation/guardrail | không cho hard delete mặc định, chặn archive nếu file đang được dùng trái policy, mime type và size phải hiển thị rõ trước khi confirm upload. |
| Trạng thái bắt buộc | grid/table loading, preview loading, no file, usage blocked, orphan-only filter empty. |
| Readiness | `Code-backed` cho backend contract; UI live-data chưa wire trong slice này. |

##### 8.17.1 Layout chi tiết, cột bảng và drawer của màn tệp

| Vùng | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `FileHeader` | `PageHeader`, `SearchField`, `FilterBar`, `UploadButton` | Filter tối thiểu: `mime type`, `storage_location`, `is_orphan`, `deleted scope`. |
| `FileTable` | Cột: `Preview`, `Tên file`, `MIME type`, `Kích thước`, `Lưu trữ`, `Uploaded by`, `Orphan`, `Usage count`, `Tạo lúc`, `Tác vụ` | `Preview` dùng thumbnail nếu là ảnh, icon nếu không phải ảnh. `stored_path` không hiển thị ở bảng, chỉ ở detail drawer. |
| `FilePreviewDrawer` | `PreviewStage`, `MetadataSection`, `UsageSummarySection`, `ActionSection` | `PreviewStage` chiếm vùng lớn nhất. `MetadataSection` hiển thị `original_filename`, `stored_path`, `mime_type`, `file_size`, `storage_location`, `uploaded_by`, `created_at`, `updated_at`, `deleted_at`. |
| `UsageSummarySection` | tổng `usage_count` và CTA `Xem usage chi tiết` | Nếu `usage_count = 0`, hiển thị badge `Tệp mồ côi`. Không cho archive chỉ vì là orphan nếu quyền không đủ. |
| `UsageDetailDrawer` | Bảng usage cột `Entity type`, `Entity id`, `Field name`, `Tạo lúc` | Khi entity đích còn route quản trị hợp lệ, mỗi dòng có CTA `Mở`. Nếu route đích không tồn tại hoặc user không có quyền, hiển thị text-only. |
| `UploadDialog` | file picker hệ thống, `selected filename`, `mime type`, `file size`, `target storage`, `confirm CTA` | Không cho submit upload khi file chưa chọn. Dialog phải cho người dùng thấy rõ metadata trước khi xác nhận. |

##### 8.17.2 CTA, dialog và state chi tiết của màn tệp

| Hạng mục | Rule bắt buộc |
| --- | --- |
| CTA chính | `Tải lên tệp` ở header. Trong drawer chi tiết, CTA chính là `Dùng tệp này` khi màn được mở từ `FilePicker`; nếu mở như page quản trị độc lập thì CTA chính là `Xem usage chi tiết`. |
| CTA phụ | `Làm mới`, `Xem preview`, `Sao chép đường dẫn nội bộ` chỉ hiện nếu policy nội bộ cho phép. |
| CTA nguy hiểm | `Lưu trữ` hoặc `Khôi phục` ở `ActionSection`. Không có hard delete mặc định. |
| Dialog bắt buộc | `UploadDialog`, `FileUsageDetailDrawer`, `ArchiveFileConfirmDialog`. `ArchiveFileConfirmDialog` chỉ mở khi file hiện đủ điều kiện archive. |
| `loading` | Bảng loading, drawer preview loading và usage loading tách riêng. |
| `empty` | `no-file` cho toàn kho trống, `empty-filtered` cho bộ lọc không ra file, `orphan-only empty` khi filter orphan không có kết quả. |
| `error` | `preview error` chỉ nằm trong drawer preview; `usage error` chỉ nằm trong `UsageDetailDrawer`. |
| `read-only` | Nếu role chỉ có quyền xem file, `UploadButton`, `Dùng tệp này`, `Lưu trữ`, `Khôi phục` đều bị ẩn; preview và usage vẫn hoạt động. |
| `disabled helper text` | `Tệp này đang được dùng ở {usage_count} vị trí, cần gỡ liên kết trước khi lưu trữ.` cho CTA archive bị khóa; `Vai trò hiện tại không có quyền tải lên hoặc thay đổi trạng thái tệp.` cho action mutate bị khóa. |

##### 8.17.3 Permission-driven visibility và boundary của màn tệp

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| `Giám đốc` | Thấy menu, vào route, upload, preview, xem usage, lưu trữ, khôi phục. |
| `Hỗ trợ nội dung` | Thấy menu, xem file, preview, usage; chỉ thấy `Tải lên tệp` hoặc `Dùng tệp này` khi role thực tế được cấp `manage_files` cho domain mình phụ trách. |
| `Hỗ trợ sản phẩm` | Cùng rule với `Hỗ trợ nội dung`, nhưng tập dùng chính là ảnh/tài liệu sản phẩm. |
| `Kinh doanh` và `Quản lý nhập liệu` | Mặc định không thấy menu `Tệp`; deep-link bị chặn bằng `AccessDeniedState`. |
| Built-in / custom | `Song Thanh plugin page`; không dùng `Strapi Media Library` như nguồn chân lý cho `file_usage`. |
| Boundary không được vượt | Không cho edit trực tiếp `stored_path`, `storage_location`, `uploaded_by` từ UI nếu repo chưa có contract mutation tương ứng. Màn này chỉ được build đầy đủ ở lớp shell, filter, preview, usage và mutation-safe state cho đến khi route thật tồn tại. |

#### 8.18 Màn nhập dữ liệu

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Điều phối pipeline `import_batch -> raw_data -> pending_product_group -> pending_variant -> data_conflict -> conflict_resolution`, không cho dữ liệu thô đi thẳng vào dữ liệu chính thức. |
| Entry points | Sidebar điều hướng hệ thống nếu role có quyền, dashboard import snapshot. |
| Người dùng | Giám đốc, người quản lý nhập dữ liệu. |
| Khối UI bắt buộc | `ImportBatchList`, `ImportBatchDetail`, `RawDataPreview`, `PendingGroupPanel`, `PendingVariantPanel`, `ConflictPanel`, `ApplySummary`. |
| Hành động chính | tạo lô nhập, tải file nguồn, chạy kiểm tra, xem lỗi, xử lý xung đột, chuyển trạng thái review, apply dữ liệu đã duyệt. |
| Hành động phụ | xem file nguồn, lọc conflict, jump tới official record mapped, xem import log. |
| Popup bắt buộc | tạo lô nhập, xác nhận xử lý lô, xác nhận đưa lên chính thức, cảnh báo xung đột dữ liệu. |
| Validation/guardrail | không bypass review pipeline, apply chỉ cho dữ liệu đã duyệt, conflict phải có resolution trace, mọi route dùng `admin::hasPermissions`. |
| Trạng thái bắt buộc | batch empty, file upload error, resolve in progress, apply blocked, 403 action denial. |
| Readiness | `Code-backed` ở mức route import; vẫn không phải trọng tâm visual sâu của handoff này. |

##### 8.18.1 Lô xuất trong khu nhập dữ liệu

| Hạng mục | Rule |
| --- | --- |
| Vị trí UI | `Lô xuất` được đặt trong màn `Nhập dữ liệu` cùng cấp với `Lô nhập`, không đặt trong màn `Tệp`. |
| Ranh giới với khu tệp | `Tệp` chỉ quản lý file đã tồn tại, tải xuống, preview và usage. Luồng chọn dữ liệu để tạo file xuất thuộc khu `Nhập dữ liệu`. |
| Trạng thái hiện tại | `API contract pending` cho lô xuất chính thức; UI được phép có tải nhanh trên trình duyệt bằng các list endpoint đã có trong `docs/api-contract.md`, không gọi HTTP route export giả. |
| Hành vi tương lai | Khi API export được chốt, thao tác tạo lô xuất phải tạo file kết quả có `file_metadata` và file đó có thể tải lại ở khu `Tệp`. |
| Guardrail | File xuất nếu nhập lại vẫn phải đi qua pipeline `import_batch -> raw_data -> pending_* -> review/apply`; không cho nhập ngược thẳng vào dữ liệu chính thức. |
| UX rule | Bắt đầu bằng lựa chọn xuất nhanh như `Sản phẩm Excel`, `Danh mục, thương hiệu`, `Tài liệu kỹ thuật`; phạm vi là quyết định thứ hai. Khi chọn `Chọn điều kiện`, phải hiện ngay bộ lọc thật cho `Thương hiệu`, `Danh mục cha/con` và `Trạng thái`; ví dụ người dùng chọn thương hiệu MPE rồi bấm tải Excel. Các lựa chọn mục đích, nội dung kèm theo và định dạng nằm trong phần nâng cao, đóng mặc định. |

#### 8.19 Màn chuyển hướng liên kết

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý redirect cũ -> mới, tránh đứt liên kết công khai và chặn vòng lặp redirect. |
| Entry points | Sidebar điều hướng hệ thống nếu được bật. |
| Người dùng | Giám đốc. |
| Khối UI bắt buộc | list redirects, editor drawer, loop warning state, confirm archive dialog. |
| Hành động chính | tạo, sửa, lưu trữ, khôi phục redirect. |
| Hành động phụ | lọc active/inactive, lọc loại 301/302, lọc active/deleted/all, mở chi tiết bản ghi. |
| Popup bắt buộc | confirm archive, confirm restore. |
| Validation/guardrail | source path và target path không rỗng, chặn vòng lặp, chặn target trùng source, log lại người sửa cuối. |
| Trạng thái bắt buộc | loading skeleton, empty, filtered empty, loop-blocked error, save error, save success, read-only nếu thiếu quyền update. |
| Readiness | `Code-backed`. |

#### 8.20 Màn người dùng và quyền hạn

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Quản lý user/role/action permission của Strapi admin, gồm cả custom action `admin::song-thanh.*`, nhưng không nhân bản thành hệ auth riêng. |
| Entry points | Strapi settings gốc, deep-link từ cảnh báo 403 nếu người dùng đủ quyền cao. |
| Người dùng | Giám đốc. |
| Khối UI bắt buộc | danh sách user, role editor, action permission surface của Strapi, reset password flow, lock account flow. |
| Hành động chính | xem user, xem role, đổi role, khóa tài khoản, đặt lại mật khẩu, bật custom actions cần thiết. |
| Hành động phụ | rà action matrix `admin::song-thanh.*`, kiểm tra deep-link nào đang bị chặn do role thiếu quyền. |
| Popup bắt buộc | đặt lại mật khẩu, khóa tài khoản, confirm thay đổi role. |
| Validation/guardrail | không tạo business-role system song song, không tách user table riêng, super-admin permission sync phải được giữ ổn định. |
| Trạng thái bắt buộc | empty role list không xảy ra trong production, permission mismatch warning, forbidden nếu không phải giám đốc. |
| Readiness | `Strapi-owned`. |

##### 8.20.1 Inventory màn con trong surface User & Permission

| Màn con | Mục tiêu | Khối UI chính | Hành động chính | Rule theo quyền |
| --- | --- | --- | --- | --- |
| `UserListPane` | Rà toàn bộ user admin hiện có. | `UserFilterBar`, `UsersTable`, `UserStatusLegend`. | xem user, tìm theo tên/email, lọc theo trạng thái, mở chi tiết. | Chỉ `Giám đốc` thấy menu này; role khác bị chặn từ sidebar và deep-link. |
| `UserDetailPane` | Xem trạng thái tài khoản và hành động bảo mật. | `UserSummaryCard`, `RoleAssignmentSection`, `SecurityActionsSection`, `RecentAccessMeta`. | đổi role, khóa tài khoản, reset password. | Nếu chỉ được xem mà không được đổi, section hiện read-only; hiện tại business rule mặc định là chỉ giám đốc mới vào được toàn surface. |
| `RoleListPane` | Rà các role admin và phạm vi áp dụng. | `RolesTable`, `RoleSummaryCard`. | chọn role để xem chi tiết quyền. | Không cho user thường thấy role editor qua UI tắt nửa vời; route phải chặn hẳn. |
| `RolePermissionEditor` | Chỉnh action permission cho từng role. | `PermissionSearchField`, `PermissionModuleGroup`, `PermissionActionRow`, `PermissionMatrix`, `UnsavedPermissionChangesBar`. | bật/tắt action, lưu thay đổi, rà custom action Song Thanh. | Action thay đổi quyền luôn là thao tác nguy hiểm, phải có confirm nếu có ảnh hưởng lớn. |

##### 8.20.2 Cụm permission phải nhìn rõ trong role editor

| Cụm | Action cần thấy rõ trong UI | Ghi chú |
| --- | --- | --- |
| `service` | `admin::song-thanh.service.read`, `create`, `update`, `service-product-group.update` | Đã code-backed. |
| `project` | `admin::song-thanh.project.read`, `create`, `update`, `project-product-group.update` | Đã code-backed. |
| `import` | `admin::song-thanh.import.intake`, `read`, `resolve`, `review-transition`, `apply` | Đã code-backed ở mức route import. |
| `future Song Thanh domains` | action namespace `admin::song-thanh.<domain>.<verb>` | Chỉ hiển thị như action chính thức khi server đã đăng ký thật. |

Rule nhóm action:
- Group theo domain trước, verb sau.
- Hiển thị tên business dễ hiểu cạnh action UID kỹ thuật.
- Với action chưa có trong repo, không render toggle giả chỉ để “đủ ma trận”.
- Nếu runtime xảy ra lệch giữa role editor và action thực tế, hiển thị `PermissionGuardBanner`.

##### 8.20.3 Rule thao tác nguy hiểm trong User & Permission

| Thao tác | Rule UI |
| --- | --- |
| Đổi role | Không auto-save. Phải có dialog xác nhận, nêu rõ user nào bị ảnh hưởng và role đích là gì. |
| Khóa tài khoản | Dialog xác nhận phải nêu hậu quả: user không còn vào admin. CTA nguy hiểm dùng màu destructive rõ ràng. |
| Đặt lại mật khẩu | Dialog tách biệt với đổi role và khóa tài khoản. Không nhồi nhiều hành động vào một modal. |
| Sửa permission của role | Hiện `UnsavedPermissionChangesBar` cố định ở cuối hoặc đầu trang khi ma trận đang dirty. |
| Mismatch custom action | Nếu custom action `admin::song-thanh.*` bị mất sau restart hoặc bootstrap lỗi, hiện banner kỹ thuật ở surface role editor, không giấu lỗi. |

##### 8.20.4 Rule hiển thị dữ liệu trong User & Permission

- `UsersTable` phải có tối thiểu: tên, email/định danh, vai trò, trạng thái, lần đăng nhập gần nhất.
- Dòng user hiện tại nên có marker `Bạn` hoặc tương đương để tránh đổi nhầm role/chặn nhầm tài khoản.
- Action nguy hiểm không đặt sát nhau nếu cùng sắc thái destructive.
- `RolesTable` phải cho thấy role nào đang gắn custom action Song Thanh, để quản trị viên rà nhanh khi 403 phát sinh ở page domain.
- Khi user không có quyền vào surface này, không render bản read-only giả của role editor; dùng `AccessDeniedState`.

##### 8.20.5 Layout chi tiết, bảng và panel của User & Permission

| Vùng | Thành phần bắt buộc | Rule triển khai |
| --- | --- | --- |
| `UsersSurface` | `UserFilterBar`, `UsersTable`, `UserDetailPane` | Đây là `Strapi-owned`. Song Thanh chỉ được skin và thêm guidance layer, không fork thành page plugin riêng. |
| `UsersTable` | Cột mục tiêu: `Tên`, `Email/định danh`, `Vai trò`, `Trạng thái`, `Lần đăng nhập gần nhất`, `Tác vụ` | Nếu Strapi core surface không expose đủ một cột mục tiêu, không tự dựng cột giả bằng data suy đoán. Phải giữ surface gốc và bỏ cột thiếu. |
| `UserDetailPane` | `UserSummaryCard`, `RoleAssignmentSection`, `SecurityActionsSection`, `RecentAccessMeta`, `PermissionGuardBanner` | `RoleAssignmentSection` nằm trên `SecurityActionsSection` vì đây là action thường dùng hơn. |
| `RolesSurface` | `RolesTable`, `RoleSummaryCard`, `RolePermissionEditor` | `RolePermissionEditor` phải group action theo domain trước, verb sau. |
| `RolesTable` | Cột mục tiêu: `Vai trò`, `Mô tả phạm vi`, `Custom action Song Thanh`, `Tác vụ` | Tương tự `UsersTable`, đây là cột mục tiêu để skin surface gốc; không fork page để thêm dữ liệu không expose. |
| `RolePermissionEditor` | `PermissionSearchField`, `PermissionModuleGroup`, `PermissionActionRow`, `UnsavedPermissionChangesBar` | Các action `admin::song-thanh.service.*`, `project.*`, `import.*` phải được thấy rõ như nhóm riêng nếu Strapi core surface đã render registry action tương ứng. |

##### 8.20.6 CTA, dialog và helper text bắt buộc của User & Permission

| Hạng mục | Rule bắt buộc |
| --- | --- |
| CTA chính | `Cập nhật vai trò` trong `RoleAssignmentSection` hoặc CTA save tương đương do Strapi core surface cung cấp. |
| CTA phụ | `Đặt lại mật khẩu`, `Làm mới quyền`, `Xem nhóm action Song Thanh`. |
| CTA nguy hiểm | `Khóa tài khoản`. |
| `RoleChangeDialog` | Phải nêu rõ `user đích`, `role hiện tại`, `role mới`, và cảnh báo việc thay đổi ảnh hưởng tới menu/screen nào. |
| `ResetPasswordDialog` | Reuse đúng flow Strapi-owned hiện có. Song Thanh layer chỉ được skin title, affected-user summary và CTA copy, không tự thêm field hay tự thay API reset. |
| `SecurityActionDialog` | Cho `Khóa tài khoản`, body phải nêu rõ hậu quả là user không vào được admin. |
| `PermissionGuardBanner` | Hiển thị khi runtime thiếu action `admin::song-thanh.*` mà tài liệu UX mong đợi. Copy gợi ý: `Máy chủ chưa đăng ký đầy đủ custom action Song Thanh. Ma trận quyền đang chỉ phản ánh các action hiện có.` |
| `read-only helper text` | `Vai trò hiện tại chỉ có quyền xem cấu hình quyền.` cho role editor read-only; `Vai trò hiện tại không có quyền quản trị người dùng.` cho user detail read-only. |

##### 8.20.7 Permission-driven visibility và boundary của User & Permission

| Tình huống | Biểu hiện UI bắt buộc |
| --- | --- |
| `Giám đốc` hoặc role Strapi được cấp `manage_users` | Thấy menu settings surface, vào route, xem user/role, đổi role, reset password, khóa tài khoản. |
| Role không có quyền quản trị user | Không thấy menu `Người dùng & quyền hạn`; deep-link vào surface bị chặn bằng `AccessDeniedState`. |
| Role có quyền xem nhưng không có quyền mutate | `UsersTable`, `RolesTable`, `RolePermissionEditor` render read-only; toggle và CTA mutate đều disabled hoặc hidden theo đúng pattern đã chốt. |
| Built-in / custom | `Strapi core surface` với custom ở mức theme, grouping, helper banner, naming và acceptance criteria của action registry. |
| Không được vượt ranh giới | Không tạo user table riêng, không tạo role table riêng, không đồng bộ role sang business-role store bên ngoài Strapi, không fork full screen users/roles thành plugin page Song Thanh. |

#### 8.21 Màn nhật ký hệ thống

| Hạng mục | Chi tiết |
| --- | --- |
| Mục tiêu | Xem ai sửa gì, lúc nào, trước và sau khi thay đổi, phục vụ audit và điều tra lỗi thao tác. |
| Entry points | Sidebar điều hướng hệ thống nếu được bật, deep-link từ banner debug hoặc support flow. |
| Người dùng | Giám đốc. |
| Khối UI bắt buộc | table log, filter theo actor/module/date, detail drawer so sánh before/after. |
| Hành động chính | xem log, lọc, mở chi tiết thay đổi. |
| Hành động phụ | jump tới entity bị thay đổi nếu record còn tồn tại; không có hành động export trong scope triển khai hiện tại của màn này. |
| Popup bắt buộc | xem chi tiết nhật ký thay đổi. |
| Validation/guardrail | log chỉ đọc, không cho sửa; dữ liệu nhạy cảm phải mask ở mức cần thiết. |
| Trạng thái bắt buộc | loading skeleton, empty log, filter no result, error retry, 403 access denied, detail loading, detail payload quá dài. |
| Readiness | `Code-backed`; route thật `GET /song-thanh/audit-logs` và `GET /song-thanh/audit-logs/:id`, bind `admin::song-thanh.audit-log.read`. |

## Component Tree

### 1. Cây component tổng thể

```txt
AdminApp
├─ LoginExperience
│  ├─ LoginLayout
│  ├─ LoginCard
│  ├─ LoginForm
│  └─ LoginErrorBanner
└─ AdminShell
   ├─ Topbar
   │  ├─ SidebarToggle
   │  ├─ PageHeaderSlot
   │  ├─ CurrentUserMenu
   │  └─ GlobalQuickActions
   ├─ SidebarNav
   │  ├─ NavSection
   │  ├─ NavItem
   │  └─ NavBadge
   ├─ AppFrame
   │  ├─ Breadcrumbs
   │  ├─ RouteBanner
   │  └─ ContentViewport
   │     ├─ DashboardPage
   │     ├─ WebsiteSettingsPage
   │     ├─ MenuManagerPage
   │     ├─ PageContentManagerPage
   │     ├─ CategoryTreePage
   │     ├─ BrandManagerPage
   │     ├─ ProductGroupListPage
   │     ├─ ProductGroupEditorPage
   │     ├─ VariantRegistryPage
   │     ├─ DocumentManagerPage
   │     ├─ ServiceManagerPage
   │     ├─ ProjectManagerPage
   │     ├─ CustomerWorkbenchPage
   │     ├─ ContactWorkbenchPage
   │     ├─ QuoteWorkbenchPage
   │     └─ FileManagerPage
   ├─ ToastRegion
   ├─ ModalRoot
   └─ DrawerRoot
```

### 2. Shared shell components

| Component | Vai trò | Con trực tiếp |
| --- | --- | --- |
| `AdminShell` | Khung tổng của toàn bộ admin. | `Topbar`, `SidebarNav`, `ContentViewport`, `ToastRegion`, `ModalRoot`, `DrawerRoot` |
| `SidebarNav` | Điều hướng trái theo cụm nghiệp vụ. | `NavSection`, `NavItem`, `NavBadge` |
| `Topbar` | Tiêu đề màn hình, user menu, quick actions. | `SidebarToggle`, `PageHeaderSlot`, `CurrentUserMenu` |
| `PageHeader` | Tiêu đề, mô tả ngắn, CTA chính/phụ. | `HeaderMeta`, `HeaderActions` |
| `Breadcrumbs` | Dẫn đường ngữ cảnh. | `BreadcrumbItem` |
| `StatusChip` | Hiển thị trạng thái workflow, publish, xử lý lead, file usage. | icon, label |
| `ConfirmDialog` | Xác nhận archive, restore, bỏ liên kết. | title, body, confirm button |
| `Drawer` | Form phụ hoặc chi tiết nhanh. | `DrawerHeader`, `DrawerBody`, `DrawerFooter` |
| `Toast` | Phản hồi thao tác nhẹ. | icon, message, action link |
| `EmptyState` | Không có dữ liệu hoặc không có kết quả lọc. | illustration slot, title, body, CTA |
| `ErrorState` | Lỗi tải dữ liệu hoặc lỗi hợp đồng API. | title, body, retry button |
| `AccessDeniedState` | Màn chặn quyền hoặc phiên đăng nhập hết hạn trong shell. | `forbidden`, `session-expired`, `unauthenticated` |

### 3. Shared CRUD/workbench components

| Component | Vai trò | Variants chính |
| --- | --- | --- |
| `EntityListPage` | Mẫu list page có header, filter bar, table grid, pagination. | `catalog`, `content`, `lead`, `asset` |
| `EntityEditorPage` | Mẫu editor page dạng hai vùng. | `single-form`, `tabbed-editor`, `split-review` |
| `EntityToolbar` | Hành động lưu, gửi duyệt, xuất bản, archive, restore. | `draft`, `approved`, `archived` |
| `EntityMetaRail` | Cột phải hiển thị metadata, trạng thái, lịch sử ngắn, liên kết phụ. | `content`, `product`, `lead` |
| `FilterBar` | Tìm kiếm, lọc trạng thái, deleted scope, sort, page size. | `compact`, `expanded` |
| `DataTable` | Bảng dữ liệu tiêu chuẩn. | `dense`, `regular`, `relation-table` |
| `NotesPanel` | Danh sách ghi chú nội bộ + form thêm mới. | `contact`, `quote` |
| `RelationPicker` | Gắn product group cho service/project, gắn brand/category, gắn quote item. | `single`, `multi` |
| `FilePicker` | Chọn tệp hiện có hoặc tải mới. | `image`, `document`, `logo` |
| `ArchiveRestoreFlow` | Mô hình cảnh báo và xác nhận cho lưu trữ/khôi phục. | `entity`, `relation`, `file-usage-blocked` |
| `UnsavedChangesGuard` | Chặn rời trang khi có thay đổi chưa lưu. | `route-change`, `tab-change`, `close-drawer` |
| `PermissionMatrix` | Ma trận action theo role hoặc module. | `compact`, `module-grouped` |

### 4. Domain component tree

#### Dashboard

```txt
DashboardPage
├─ PageHeader
├─ KPIGrid
│  └─ KpiCard
├─ ActivityTimeline
├─ PublishHealthPanel
├─ LeadSnapshotPanel
└─ ImportSnapshotPanel
```

#### Login

```txt
LoginExperience
├─ LoginLayout
│  ├─ BrandBlock
│  │  ├─ SystemName
│  │  ├─ EnvironmentBadge
│  │  └─ LoginContextNote
│  └─ LoginCard
│     ├─ LoginTitle
│     ├─ LoginDescription
│     ├─ LoginForm
│     │  ├─ IdentifierField
│     │  ├─ PasswordField
│     │  ├─ CapsLockHint
│     │  └─ SubmitButton
│     ├─ LoginErrorBanner
│     └─ SessionInfoNote
```

#### Website settings

```txt
WebsiteSettingsPage
├─ EntityEditorPage(single-form)
│  ├─ CompanyIdentitySection
│  ├─ ContactInfoSection
│  ├─ WorkingHoursSection
│  ├─ MapEmbedSection
│  ├─ SocialLinksRepeater
│  └─ BrandAssetsSection
└─ EntityMetaRail
```

#### Menu manager

```txt
MenuManagerPage
├─ EntityListPage
│  └─ MenuCardList
└─ MenuEditorDrawer
   ├─ MenuTree
   │  └─ MenuTreeItem
   ├─ MenuItemModal
   └─ LinkTargetInspector
```

#### Product group flagship

```txt
ProductGroupEditorPage
├─ EntityEditorPage(tabbed-editor)
│  ├─ PageHeader
│  ├─ EntityToolbar
│  ├─ WorkflowStrip
│  ├─ EditorTabs
│  │  ├─ BasicInfoTab
│  │  ├─ IntroContentTab
│  │  ├─ ImageGalleryTab
│  │  ├─ VariantTab
│  │  │  ├─ VariantTable
│  │  │  ├─ VariantModal
│  │  │  ├─ VariantAttributeEditor
│  │  │  └─ VariantSpecEditor
│  │  ├─ SharedSpecsTab
│  │  │  ├─ SpecGroupList
│  │  │  └─ SpecRowEditor
│  │  ├─ DocumentsTab
│  │  │  ├─ DocumentTable
│  │  │  └─ DocumentModal
│  │  └─ SeoVisibilityTab
│  └─ EntityMetaRail
└─ UnsavedChangesGuard
```

#### Contact/quote workbench

```txt
ContactWorkbenchPage / QuoteWorkbenchPage
├─ EntityListPage
│  ├─ LeadTable
│  └─ LeadFilters
└─ LeadDetailDrawer
   ├─ LeadSummaryCard
   ├─ AssignmentPanel
   ├─ StatusTransitionPanel
   ├─ NotesPanel
   ├─ QuickCopyPanel
   └─ QuoteItemsTable
```

#### User & permission management (Strapi-owned)

```txt
StrapiUserPermissionSurface
├─ UserListPane
│  ├─ UserFilterBar
│  ├─ UsersTable
│  └─ UserStatusLegend
├─ UserDetailPane
│  ├─ UserSummaryCard
│  ├─ RoleAssignmentSection
│  ├─ SecurityActionsSection
│  └─ RecentAccessMeta
├─ RoleListPane
│  ├─ RolesTable
│  └─ RoleSummaryCard
├─ RolePermissionEditor
│  ├─ PermissionSearchField
│  ├─ PermissionModuleGroup
│  │  └─ PermissionActionRow
│  ├─ PermissionMatrix
│  └─ UnsavedPermissionChangesBar
├─ PasswordResetDialog
├─ LockAccountDialog
├─ RoleChangeDialog
└─ PermissionGuardBanner
```

### 5. Component tái sử dụng bắt buộc

Các component sau phải dùng lại xuyên module thay vì viết riêng từng màn:
- `PageHeader`
- `FilterBar`
- `StatusChip`
- `EntityToolbar`
- `EntityMetaRail`
- `DataTable`
- `EmptyState`
- `ErrorState`
- `ConfirmDialog`
- `FilePicker`
- `NotesPanel`
- `UnsavedChangesGuard`
- `AccessDeniedState`
- `PermissionMatrix`

## Design Tokens

### 1. Color system

Toàn bộ màu dùng semantic roles, không hard-code theo từng page.

| Token | Giá trị gợi ý | Vai trò |
| --- | --- | --- |
| `--st-bg-canvas` | `oklch(0.97 0.006 235)` | Nền toàn trang. |
| `--st-bg-surface` | `oklch(0.995 0.004 235)` | Nền khối chính, form, drawer. |
| `--st-bg-subtle` | `oklch(0.945 0.010 235)` | Nền phân vùng, rail, bảng header. |
| `--st-bg-hover` | `oklch(0.915 0.013 235)` | Hover row, hover nav item, hover tab. |
| `--st-border-subtle` | `oklch(0.88 0.010 235)` | Border mặc định. |
| `--st-border-strong` | `oklch(0.77 0.018 235)` | Border active, selected, focus container. |
| `--st-text-strong` | `oklch(0.24 0.018 240)` | Tiêu đề và nhãn chính. |
| `--st-text-body` | `oklch(0.34 0.014 240)` | Nội dung thường. |
| `--st-text-muted` | `oklch(0.49 0.012 240)` | Metadata, helper text. |
| `--st-accent-brand` | `oklch(0.55 0.085 236)` | Accent chính, link active, primary action. |
| `--st-accent-brand-hover` | `oklch(0.49 0.090 236)` | Hover primary action. |
| `--st-accent-soft` | `oklch(0.93 0.025 236)` | Background cho accent chip/panel nhẹ. |
| `--st-success` | `oklch(0.60 0.090 150)` | Thành công, published, done. |
| `--st-success-soft` | `oklch(0.94 0.030 150)` | Nền thành công. |
| `--st-warning` | `oklch(0.72 0.120 82)` | Pending review, warning state. |
| `--st-warning-soft` | `oklch(0.95 0.030 82)` | Nền cảnh báo. |
| `--st-danger` | `oklch(0.60 0.140 26)` | Archive, invalid, destructive action. |
| `--st-danger-soft` | `oklch(0.95 0.030 26)` | Nền cảnh báo nguy hiểm. |
| `--st-info` | `oklch(0.63 0.070 220)` | Thông tin phụ, chip trung tính có dữ liệu. |
| `--st-info-soft` | `oklch(0.94 0.022 220)` | Nền thông tin. |

Quy ước chip trạng thái:
- `draft`: muted
- `pending_review`: warning
- `approved`: info
- `rejected`: danger
- `published`: success
- `archived`: danger soft + border strong
- `new`: accent
- `in_progress`: warning
- `done`: success
- `spam` hoặc `invalid`: danger

### 2. Typography

| Token | Giá trị |
| --- | --- |
| `--st-font-sans` | `"IBM Plex Sans", "Segoe UI", sans-serif` |
| `--st-font-mono` | `"IBM Plex Mono", "Cascadia Code", monospace` |
| `--st-text-12` | `12px / 16px` |
| `--st-text-14` | `14px / 20px` |
| `--st-text-16` | `16px / 24px` |
| `--st-text-20` | `20px / 28px` |
| `--st-text-24` | `24px / 32px` |
| `--st-text-32` | `32px / 40px` |

Quy tắc dùng chữ:
- `32`: chỉ cho page title cấp cao.
- `24`: section title lớn.
- `20`: card/panel title.
- `16`: label đậm, tab label desktop, button lớn.
- `14`: body mặc định, bảng dữ liệu, field label.
- `12`: metadata, helper text, badge count.

### 3. Spacing

Scale chuẩn:

| Token | Giá trị |
| --- | --- |
| `--st-space-1` | `4px` |
| `--st-space-2` | `8px` |
| `--st-space-3` | `12px` |
| `--st-space-4` | `16px` |
| `--st-space-6` | `24px` |
| `--st-space-8` | `32px` |
| `--st-space-12` | `48px` |

Nhịp dùng mặc định:
- khoảng cách giữa field trong cùng section: `12px`
- khoảng cách giữa block con trong editor: `24px`
- khoảng cách giữa section lớn: `32px`
- khoảng cách ngoài page: `32px` desktop, `16px` tablet, `12px` mobile

### 4. Radius và elevation

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--st-radius-sm` | `8px` | button, input, chip |
| `--st-radius-md` | `12px` | panel, drawer content, modal |
| `--st-radius-lg` | `16px` | KPI card lớn, image preview frame |
| `--st-shadow-sm` | `0 1px 2px rgba(26, 44, 63, 0.06)` | panel nhẹ |
| `--st-shadow-md` | `0 8px 24px rgba(26, 44, 63, 0.10)` | drawer, dialog |

Nguyên tắc:
- editor page ưu tiên phân vùng bằng nền và khoảng cách hơn là đổ bóng mạnh
- table/list view gần như phẳng, chỉ tăng shadow cho drawer, dialog, floating action

### 5. Grid và responsive

| Breakpoint | Grid | Cách dùng |
| --- | --- | --- |
| `<768px` | 4 cột | Sidebar thành drawer; list/filter xếp dọc; split view thành 1 cột. |
| `768-1279px` | 8 cột | Dashboard 2 cột; editor rail xuống dưới; table cho phép cuộn ngang. |
| `>=1280px` | 12 cột | List dùng full-width canvas; editor dùng `8/4` hoặc `9/3`; dashboard dùng `3-3-3-3` và `8/4`. |

Bố cục chuẩn:
- list page: `header -> filter bar -> table -> pagination`
- editor page desktop: `main 8-9 cột + rail 3-4 cột`
- lead workbench desktop: `table 5 cột + detail drawer/side panel 7 cột`

### 6. Motion

| Token | Giá trị |
| --- | --- |
| `--st-motion-fast` | `160ms ease-out-quart` |
| `--st-motion-base` | `240ms ease-out-quart` |

Dùng cho:
- hover/focus: `160ms`
- drawer/dialog/toast enter-exit: `240ms`
- tab underline, row highlight, active nav background: `160ms`

Không dùng:
- bounce
- elastic
- animate layout nặng trên table/form dài

## Interaction Rules

### 1. Quy tắc tổng quát

- Mọi hành động chính phải nằm cùng một vị trí giữa các màn: góc phải của `PageHeader` hoặc `EntityToolbar`.
- Hành động phá hủy không bao giờ là nút nổi bật nhất.
- Mỗi màn chỉ có một CTA chính tại một thời điểm.
- Tín hiệu active phải hiện qua `màu + nền + icon hoặc weight`, không chỉ đổi màu chữ.
- Các màn `Strapi-owned` phải dùng cùng token thị giác nhưng không tùy biến sâu vượt khỏi khả năng extension an toàn của Strapi.

### 2. Sidebar và topbar

- Sidebar item hover: đổi nền `--st-bg-hover`, icon đậm hơn, dịch ngang tối đa `2px`.
- Sidebar item active: nền `--st-accent-soft`, border inset 1px bằng `--st-border-strong`, text `--st-text-strong`.
- Sidebar collapsed trên tablet/mobile: chỉ hiển thị icon và tooltip.
- Topbar giữ sticky; khi cuộn dài, thêm đường phân tách đáy thay vì tăng shadow mạnh.

### 3. Table và list interactions

- Row hover: nền nhẹ, không đổi chiều cao.
- Row selected: border inset + checkbox active.
- Cột hành động luôn cố định ở phải trên desktop.
- Search/filter thay đổi không reset mất context nếu dữ liệu chưa reload xong.
- Pagination giữ query hiện tại khi quay lại list từ detail/editor.

### 4. Tabs và editor

- Tab active dùng underline dày `2px` và text mạnh.
- Tab có lỗi validation hiển thị dot hoặc badge nhỏ màu danger.
- Chuyển tab khi có dữ liệu chưa lưu của tab hiện tại: cho phép chuyển, nhưng giữ `dirty state` ở toolbar và rail.
- Nếu người dùng rời page khi còn thay đổi chưa lưu: mở `UnsavedChangesGuard`.

### 5. Dialog, drawer, modal

- `ConfirmDialog` chỉ dùng cho archive, restore, bỏ liên kết, đóng form đang dirty.
- `Drawer` dùng cho chi tiết nhanh và editor hẹp; `Modal` dùng cho form ngắn như `VariantModal`, `MenuItemModal`, `DocumentModal`.
- Đóng drawer/modal bằng `Esc`, overlay click chỉ cho phép khi form chưa dirty.
- Sau khi đóng, focus trả về đúng nút đã mở.

### 6. Drag and drop

- Chỉ dùng ở `MenuTree` và re-order image/document/spec group khi có giá trị thực tế.
- Luôn có fallback keyboard:
  - chọn item
  - bấm `Space` để vào chế độ sắp xếp
  - dùng mũi tên để đổi vị trí
  - `Enter` để xác nhận
- Kéo thả không được là cách duy nhất để hoàn tất thao tác.

### 7. Micro-interactions

- Copy nhanh thông tin khách: nút chuyển icon check trong `160ms`, toast “Đã sao chép”.
- Status transition thành công: chip cũ mờ đi, chip mới hiện trong cùng vị trí, không nhảy layout.
- Tải file preview: hiển thị skeleton khung xem trước, không chớp trắng.
- Thêm hàng spec/attribute: dòng mới mở inline với focus vào field đầu tiên.

### 8. Workflow actions

- `Lưu nháp`, `Gửi duyệt`, `Xuất bản`, `Lưu trữ`, `Khôi phục` phải tách nút rõ.
- Khi `review_status != approved`, nút `Xuất bản` bị disable và có helper text giải thích.
- Khi entity cha bị archive/inactive, action công khai của entity con phải bị khóa hoặc cảnh báo rõ.

### 9. Login và permission interactions

- Màn đăng nhập chỉ gồm nhận diện hệ thống, field tài khoản, field mật khẩu, nút đăng nhập và vùng báo lỗi.
- Lỗi đăng nhập hiển thị inline trong `LoginErrorBanner`, không chỉ toast.
- Khi session hết hạn trong shell: redirect về login hoặc mở `AccessDeniedState` với thông báo rõ lý do.
- Với 403, hiển thị screen chặn quyền có CTA quay lại dashboard hoặc trang trước, không tự động logout.
- Màn người dùng & phân quyền phải ưu tiên split view: danh sách bên trái, chi tiết/ma trận quyền bên phải.
- Với action đổi vai trò, đặt lại mật khẩu hoặc thay đổi quyền module, luôn có confirm step.

### 10. UI rule theo quyền

#### 10.1 Quy tắc mức màn

- Nếu role không có quyền vào một màn, ẩn item ở sidebar và chặn cả deep-link.
- Không render page rỗng hoặc layout mất nội dung khi bị chặn quyền; luôn dùng `AccessDeniedState`.
- Dashboard chỉ hiện card hoặc panel mà role hiện tại có thể hành động hoặc ít nhất có thể xem có nghĩa.
- Không hiển thị shortcut dẫn tới màn chắc chắn bị 403.

#### 10.2 Quy tắc mức section, tab và block

- `Hide`: dùng khi người dùng hoàn toàn không nên biết block đó tồn tại trong luồng làm việc của họ.
- `Read-only`: dùng khi người dùng được phép xem dữ liệu nhưng không được sửa.
- `Disable`: dùng khi người dùng có quyền nghiệp vụ, nhưng record hiện tại hoặc workflow hiện tại chưa cho thao tác.
- `Hard block`: dùng khi route, screen hoặc action bị chặn bởi auth/session/role.

Ví dụ chuẩn:
- `Bộ phận kinh doanh` vào `Liên hệ` và `Báo giá`: thấy chi tiết, thấy note, thấy status, nhưng không thấy khối sửa sản phẩm.
- `Người hỗ trợ nội dung` vào `Dịch vụ` hoặc `Dự án`: thấy relation product group nếu có quyền relation update; nếu không, section relation chuyển read-only.
- `Người hỗ trợ sản phẩm` vào `ProductGroupEditor`: thấy đầy đủ tab nghiệp vụ sản phẩm, nhưng action `Duyệt` và `Xuất bản` bị ẩn hoặc read-only tùy context.

#### 10.3 Quy tắc mức action

- Action bị cấm hoàn toàn bởi role: ẩn khỏi toolbar, row action menu và quick action.
- Action hợp lệ về role nhưng bị chặn bởi workflow/data dependency: giữ nút ở trạng thái disabled và có helper text.
- Action destructive chỉ hiển thị khi user thực sự có quyền thực hiện, không hiển thị disabled purely-for-show.
- Row action menu chỉ render những action user có thể gọi; không render đủ bộ rồi disable hàng loạt.
- Bulk action chỉ xuất hiện khi toàn bộ selection cùng đủ quyền và đủ điều kiện nghiệp vụ.

#### 10.4 Quy tắc mức field

- User có `view` nhưng không có `edit`: form control render read-only, vẫn giữ label, value và helper text.
- User không có quyền biết field tồn tại: field bị ẩn hẳn, không để lộ qua disabled input.
- Field bị chặn bởi trạng thái cha: render read-only và hiện `BlockedReasonInline`.
- Field nhạy cảm liên quan quyền, bảo mật, workflow phải có reason text nếu bị khóa.

#### 10.5 Quy tắc mức feedback

- Không dùng màu đơn thuần để báo có quyền hay không có quyền.
- Với disabled do workflow, luôn có giải thích ngắn gần control.
- Với denied do quyền, ưu tiên chặn sớm từ điều hướng thay vì để người dùng đi sâu rồi mới báo lỗi.
- Toast không đủ cho lỗi quyền; lỗi quyền phải có trạng thái in-context hoặc màn chặn rõ ràng.

#### 10.6 Rule hide vs disable vs read-only

| Tình huống | Cách biểu diễn UI |
| --- | --- |
| Không có quyền vào module/màn | `Hide` ở nav + `AccessDeniedState` nếu deep-link |
| Có quyền xem nhưng không có quyền sửa | `Read-only` toàn section/page |
| Có quyền sửa nhưng record chưa đạt workflow hợp lệ | `Disable` action + helper text |
| Có quyền sửa nhưng parent entity đang inactive/archived | `Disable` action công khai liên quan + banner phụ thuộc |
| Phiên hết hạn hoặc auth mất hiệu lực | quay về login hoặc render `AccessDeniedState(session-expired)` |

## State Handling

### 1. Frontend state chuẩn hóa

```ts
export type WorkflowState = 'draft' | 'pending_review' | 'approved' | 'rejected';

export type PublicationState = 'unpublished' | 'published' | 'archived';

export type SoftDeleteState = 'active' | 'inactive' | 'deleted';

export type LeadState = 'new' | 'in_progress' | 'done' | 'spam' | 'invalid';

export type AuthState = 'unauthenticated' | 'authenticating' | 'authenticated' | 'forbidden' | 'session-expired';

export type DataReadiness = 'code-backed' | 'foundation-only' | 'api-contract-pending' | 'strapi-owned';

export type UnsavedChangeState = 'clean' | 'dirty' | 'saving' | 'save-error';

export type PermissionDisplayMode = 'hidden' | 'disabled' | 'read-only' | 'enabled';

export interface EntityListQuery {
  q?: string;
  page: number;
  pageSize: number;
  deletedScope?: 'active' | 'deleted' | 'all';
  status?: string;
  sort?: string;
}

export interface EntityPermissionMap {
  canRead: boolean;
  canCreate: boolean;
  canUpdate: boolean;
  canArchive: boolean;
  canRestore: boolean;
  canApprove?: boolean;
  canPublish?: boolean;
  canManageRelations?: boolean;
  canManageUsers?: boolean;
  canResetPassword?: boolean;
  canChangeRole?: boolean;
}

export interface PermissionGateResult {
  mode: PermissionDisplayMode;
  reasonKey?:
    | 'missing-permission'
    | 'workflow-blocked'
    | 'parent-state-blocked'
    | 'session-expired'
    | 'contract-pending';
  message?: string;
}

export interface FileUsageSummary {
  fileId: string;
  entityType: string;
  entityId: string;
  fieldName: string;
  deletedAt?: string | null;
}

export interface RelationSummary {
  id: string;
  label: string;
  status?: string;
  deletedAt?: string | null;
}
```

### 2. Loading states

| Bề mặt | Loading pattern |
| --- | --- |
| Dashboard | skeleton KPI card + skeleton timeline rows |
| List page | giữ layout bảng, thay body bằng 6-8 skeleton rows |
| Editor page | skeleton theo section, không thay toàn trang bằng spinner |
| Drawer/modal | loading inline trong body, header vẫn hiện |
| File preview | skeleton đúng tỷ lệ preview frame |

Không dùng:
- spinner toàn màn hình cho reload nhỏ
- layout nhảy giữa loading và loaded

### 3. Empty states

| Tình huống | Cách xử lý |
| --- | --- |
| Chưa có dữ liệu lần đầu | `EmptyState` có CTA tạo mới hoặc hướng dẫn nhập dữ liệu. |
| Không có kết quả tìm kiếm | giữ bộ lọc hiện tại, hiển thị nút `Xóa bộ lọc`. |
| Product group chưa có biến thể | hiện `VariantEmptyState` với CTA `Thêm biến thể`. |
| Chưa có thông số nhóm | hiện CTA `Tạo nhóm thông số đầu tiên`. |
| Chưa có ghi chú lead | hiện placeholder ngắn, không để khoảng trắng chết. |
| File manager chưa có preview phù hợp | hiển thị icon loại tệp và metadata thay thế. |

### 4. Error states

| Tình huống | Cách xử lý |
| --- | --- |
| Lỗi tải danh sách | `ErrorState` + `Thử lại` + giữ filter query đã chọn. |
| Lỗi lưu form | giữ nguyên dữ liệu người dùng nhập, scroll tới summary error nếu cần. |
| Lỗi liên kết file đang dùng | dialog cảnh báo lý do chặn, hiển thị danh sách usage nếu đã có. |
| Lỗi contract domain | hiện inline error có mã ngắn hoặc nhãn domain, ví dụ `API contract pending`. |
| 401/403 | dùng screen chặn quyền trong shell, không chỉ toast. |
| Sai tài khoản/mật khẩu | lỗi hiển thị trong `LoginErrorBanner`, giữ nguyên identifier đã nhập. |
| Session hết hạn | redirect về login và hiển thị thông báo lý do. |

### 5. Edge states bắt buộc

#### Product group / variant

- `product_group` archive: toàn bộ editor chuyển read-only trừ action `Khôi phục`.
- `product_variant` có `public_price_mode = contact_for_quote`: ẩn field giá trị thực, hiện helper text.
- `product_variant` có `public_price_mode = public_price`: bắt buộc giá dương, hiển thị validation tức thời.
- Trùng `sku`, `external_code`, `model_code`: lỗi hiển thị ngay tại modal thêm/sửa biến thể.
- Nhóm thông số trống nhưng đã có dòng con lỗi: tab `Thông số chung` phải báo trạng thái lỗi.
- Tài liệu kỹ thuật không công khai: row vẫn hiện trong admin nhưng chip phải là `Nội bộ`.

#### Contact / quote

- lead chưa phân công: rail hiển thị `Chưa phân công` thay vì để trống.
- trạng thái `spam` hoặc `invalid`: action bar thu gọn, tránh CTA xử lý bán hàng.
- quote không có `quote_item`: hiển thị khối cảnh báo dữ liệu thiếu, nhưng không làm vỡ layout chi tiết.
- copy nhanh số điện thoại/email: nếu không có dữ liệu thì nút disabled và có tooltip.

#### Menu / file

- menu item `group`: không hiển thị field target.
- menu item non-group: bắt buộc target.
- file còn usage: hành động archive/xóa mềm bị chặn hoặc yêu cầu tách usage trước.
- file mồ côi: hiển thị chip `Orphan`, nhưng không mặc định xóa.

#### Login / user permission

- đăng nhập thất bại: giao diện vẫn giữ tối giản, không mở thêm modal hoặc toast chồng chéo.
- user không có quyền vào route custom: hiển thị `AccessDeniedState` thay vì render trang rỗng.
- role chưa có action `admin::song-thanh.*`: ma trận quyền phải thể hiện rõ module chưa được cấp.
- `Super Admin` có thể cần re-sync quyền custom sau restart theo runtime hiện có; phần ghi chú kỹ thuật chỉ hiển thị cho admin cấp cao.

### 6. Màn chưa có API route rõ

Với module `foundation-only` hoặc `API contract pending`, UI vẫn giữ đầy đủ 4 lớp:
- layout hoàn chỉnh
- trạng thái loading/empty/error đầy đủ
- adapter interface phía frontend
- banner kỹ thuật nhỏ trong môi trường dev hoặc staging: `API contract pending`

Với module `Strapi-owned`, UI phải:
- tôn trọng hành vi gốc của Strapi admin
- chỉ bọc thêm token thị giác, copy và permission messaging
- không dựng route mạng riêng nếu Strapi đã là nguồn chân lý

Không làm:
- dựng fake API response rồi coi như hợp đồng thật
- hard-code dữ liệu giả trong production flow

### 7. Permission-driven state bắt buộc

| Tình huống | State UI cần có |
| --- | --- |
| User không có quyền vào route | `AccessDeniedState(forbidden)` |
| User có quyền xem nhưng không có quyền sửa | `PermissionGateResult { mode: 'read-only' }` |
| User có quyền sửa nhưng workflow chưa cho | `PermissionGateResult { mode: 'disabled', reasonKey: 'workflow-blocked' }` |
| User có quyền sửa nhưng entity cha chặn | `PermissionGateResult { mode: 'disabled', reasonKey: 'parent-state-blocked' }` |
| Session hết hạn khi đang thao tác | `AccessDeniedState(session-expired)` hoặc redirect login có message giữ ngữ cảnh |
| Module chưa có contract thật | `PermissionGateResult { mode: 'disabled', reasonKey: 'contract-pending' }` chỉ trong dev/staging |

## Accessibility Notes

### 1. Contrast

- Tất cả text thường phải đạt tối thiểu WCAG AA trên nền tương ứng.
- `StatusChip` luôn đạt tương phản qua `nền + chữ + icon/border`.
- Không dùng nền vàng nhạt với chữ xám nhạt cho trạng thái `pending_review`.

### 2. Keyboard navigation

- Toàn bộ sidebar, table actions, tabs, modal, drawer, menu editor phải thao tác được bằng bàn phím.
- `Tab` đi theo thứ tự trực quan trái sang phải, trên xuống dưới.
- `Shift + Tab` không bị kẹt trong các panel custom.
- `Esc` đóng modal/drawer đúng chỗ.
- `Enter` ở field cuối không được vô tình kích hoạt action destructive.

### 3. ARIA và semantics

- `SidebarNav` dùng `nav` với label rõ.
- `PageHeader` dùng `h1` duy nhất mỗi page.
- `DataTable` dùng `table`, `thead`, `tbody`, `th`, `caption` khi phù hợp.
- `ConfirmDialog` và `Modal` dùng `role="dialog"` hoặc `alertdialog"` đúng ngữ cảnh.
- Toast thành công dùng `role="status"`, lỗi dùng `role="alert"`.
- Helper text và lỗi field liên kết qua `aria-describedby`.

### 4. Drag and drop accessibility

- Mọi list reorder phải có text hướng dẫn ngắn cho keyboard.
- Item đang được kéo có trạng thái announced qua live region.
- Không chỉ dùng icon drag handle mà không có label truy cập được.

### 5. Form accessibility

- Label luôn hiển thị trực tiếp, không phụ thuộc placeholder.
- Error summary ở đầu form khi có nhiều lỗi.
- Field bắt buộc có marker và giải thích ngắn gọn.
- Với field trạng thái, radio/select phải ghi rõ hệ quả nghiệp vụ.

### 6. Login và permission accessibility

- Card đăng nhập phải có `h1` rõ ràng và focus vào field đầu tiên khi page mở.
- `LoginErrorBanner` dùng `role="alert"` để screen reader đọc ngay.
- `PermissionMatrix` phải đọc được theo hàng/cột với screen reader, không chỉ dựa vào màu bật/tắt.
- Action đổi vai trò, khóa tài khoản, reset password phải có nhãn đầy đủ, không dùng icon trần.
- Khi control bị `disabled` do workflow hoặc phụ thuộc quyền, phần giải thích phải được đọc được qua `aria-describedby`.
- `UserListPane` và `RoleListPane` phải giữ semantics table/list rõ ràng, không thay bằng div grid không nhãn.
- `RolePermissionEditor` phải cho keyboard di chuyển theo nhóm action mà không bị kẹt focus trong ma trận dài.
- `AccessDeniedState` phải có heading riêng, mô tả lý do và CTA quay lại, không chỉ là một icon + câu ngắn.

### 7. Responsive accessibility

- Trên mobile/tablet, rail metadata xuống dưới nội dung chính chứ không ẩn hoàn toàn.
- Table rộng phải cho cuộn ngang với chỉ báo rõ, không cắt nội dung im lặng.
- Nút hành động chính luôn giữ chiều cao chạm tối thiểu `44px`.

## Frontend Mapping

### 1. Cấu trúc triển khai khuyến nghị

Ưu tiên tổ chức theo 2 lớp:
- `cms/src/admin/app.tsx`: bootstrap shell, theme, global providers.
- `cms/src/plugins/song-thanh-admin/admin/src/`: feature routes, pages, components, adapters.

```txt
cms/src/admin/
├─ app.tsx
├─ providers/
│  ├─ ThemeProvider.tsx
│  ├─ ToastProvider.tsx
│  └─ UnsavedChangesProvider.tsx
└─ styles/
   ├─ tokens.ts
   └─ global.css

cms/src/plugins/song-thanh-admin/admin/src/
├─ index.ts
├─ routes/
│  ├─ dashboard.tsx
│  ├─ website.tsx
│  ├─ products.tsx
│  ├─ content.tsx
│  ├─ leads.tsx
│  └─ system.tsx
├─ pages/
│  ├─ DashboardPage.tsx
│  ├─ WebsiteSettingsPage.tsx
│  ├─ MenuManagerPage.tsx
│  ├─ PageContentManagerPage.tsx
│  ├─ CategoryTreePage.tsx
│  ├─ BrandManagerPage.tsx
│  ├─ ProductGroupListPage.tsx
│  ├─ ProductGroupEditorPage.tsx
│  ├─ VariantRegistryPage.tsx
│  ├─ DocumentManagerPage.tsx
│  ├─ ServiceManagerPage.tsx
│  ├─ ProjectManagerPage.tsx
│  ├─ CustomerWorkbenchPage.tsx
│  ├─ ContactWorkbenchPage.tsx
│  ├─ QuoteWorkbenchPage.tsx
│  └─ FileManagerPage.tsx
├─ components/
│  ├─ shell/
│  ├─ crud/
│  ├─ product/
│  ├─ lead/
│  ├─ content/
│  ├─ asset/
│  └─ system/
├─ adapters/
│  ├─ service.adapter.ts
│  ├─ project.adapter.ts
│  ├─ product-group.adapter.ts
│  ├─ product-variant.adapter.ts
│  ├─ file.adapter.ts
│  └─ permission.adapter.ts
├─ services/
│  ├─ adminFetch.ts
│  ├─ permissions.ts
│  └─ queryKeys.ts
├─ hooks/
│  ├─ useEntityListQuery.ts
│  ├─ useUnsavedChangesGuard.ts
│  ├─ useClipboardFeedback.ts
│  └─ usePermissionGate.ts
└─ types/
   ├─ entities.ts
   ├─ ui-state.ts
   └─ permissions.ts
```

Nếu không dùng plugin admin ngay từ đầu, giữ nguyên breakdown trên nhưng đặt dưới `cms/src/admin/feature/`.

Lưu ý:
- `Login` không nằm trong `routes/` hay `pages/` của plugin `song-thanh-admin`.
- Phần đào sâu `LoginExperience` trong tài liệu này là spec UX cho lớp theme/copy/state của Strapi login gốc, không phải chỉ dẫn tạo auth page riêng.

### 1.1. Ranh giới Strapi 5 admin extension

Ranh giới triển khai nên khóa như sau:

| Bề mặt | Chủ sở hữu | Làm gì trong pha này | Không làm |
| --- | --- | --- | --- |
| `cms/src/admin/app.tsx` | Global admin app | Nạp token, global style, provider, locale, copy level cao của shell. | Không nhét business page hoặc logic domain. |
| `cms/src/plugins/song-thanh-admin/admin/src/index.ts` | Plugin admin nội bộ | Đăng ký plugin, route/page của Song Thanh, settings section riêng của Song Thanh, traductions. | Không thay auth flow hoặc user/role flow gốc của Strapi. |
| Login admin | Strapi shell | Chỉ theme, spacing, wording, error presentation nếu extension cho phép. | Không tạo login route hoặc auth state riêng. |
| Users / Roles / Permissions | Strapi admin | Dùng screen gốc của Strapi làm nguồn chân lý. | Không dựng bản sao full-screen của bề mặt users/roles gốc trong plugin Song Thanh. |

Quyết định placement:
- `Dashboard`, `Sản phẩm`, `Dịch vụ`, `Dự án`, `Thông tin khách hàng`, `Liên hệ`, `Yêu cầu báo giá`, `Tệp`: là page nghiệp vụ của plugin `song-thanh-admin`.
- `Cấu hình website`, `Menu`: nằm trong nhóm cấu hình nền của website; hiện chỉ `Cấu hình website` đã có contract và UI live-data.
- `Đăng nhập`, `Người dùng & phân quyền`: giữ ở bề mặt `Strapi-owned`.

### 1.2. Hình dạng plugin admin khuyến nghị

Plugin `song-thanh-admin` nên theo pattern tương thích với plugin admin Strapi hiện có trong local package:

```ts
// cms/src/plugins/song-thanh-admin/admin/src/index.ts
export default {
  register(app) {
    app.registerPlugin({
      id: 'song-thanh-admin',
      name: 'song-thanh-admin',
    });

    app.createSettingSection(
      {
        id: 'song-thanh-admin',
        intlLabel: {
          id: 'song-thanh-admin.settings.section',
          defaultMessage: 'Song Thanh',
        },
      },
      [
        {
          id: 'website-settings',
          to: '/song-thanh/website-settings',
          Component: () => import('./pages/WebsiteSettingsPage'),
          permissions: [{ action: 'admin::song-thanh.website-settings.read' }],
        },
        {
          id: 'menu-manager',
          to: 'song-thanh-admin/menu-manager',
          Component: () => import('./pages/MenuManagerPage'),
          permissions: [],
        },
      ]
    );
  },
  bootstrap() {},
  async registerTrads() {
    return [];
  },
};
```

Ghi chú:
- Mẫu trên chỉ là skeleton hành vi, bám pattern `register/registerPlugin/createSettingSection/registerTrads` đã thấy trong plugin `users-permissions` của local package.
- `permissions` ở page settings phải map vào action thật khi module đã có contract; đừng điền giả action chưa được server đăng ký.

### 2. Mapping React component và props

| Component | Props cốt lõi | Variants |
| --- | --- | --- |
| `PageHeader` | `title`, `description`, `breadcrumbs`, `actions` | `default`, `editor`, `workbench` |
| `FilterBar` | `query`, `onQueryChange`, `filters`, `onReset` | `compact`, `expanded` |
| `DataTable<Row>` | `columns`, `rows`, `rowKey`, `loading`, `emptyState`, `pagination` | `regular`, `dense`, `relation` |
| `StatusChip` | `tone`, `label`, `icon`, `size` | `sm`, `md` |
| `EntityToolbar` | `dirtyState`, `workflowState`, `publishState`, `actions` | `content`, `product`, `lead` |
| `EntityMetaRail` | `metaItems`, `statusItems`, `secondaryActions` | `sticky`, `stacked` |
| `RelationPicker` | `value`, `options`, `multiple`, `onChange`, `loading` | `single`, `multi`, `async-search` |
| `FilePicker` | `value`, `accept`, `mode`, `onPick`, `onUpload` | `image`, `document`, `logo` |
| `NotesPanel` | `items`, `onCreate`, `loading`, `readOnly` | `contact`, `quote` |
| `ArchiveRestoreFlow` | `entityLabel`, `mode`, `blockedReason`, `onConfirm` | `archive`, `restore` |
| `UnsavedChangesGuard` | `state`, `onConfirmLeave`, `onStay` | `page`, `drawer`, `tab` |
| `LoginForm` | `initialIdentifier`, `submitting`, `error`, `onSubmit` | `default` |
| `LoginErrorBanner` | `code`, `message`, `tone` | `error`, `warning`, `session-expired` |
| `PermissionGate` | `result`, `fallback`, `children` | `hide`, `disable`, `readonly`, `block` |
| `PermissionMatrix` | `modules`, `roles`, `cells`, `readOnly`, `onToggle` | `module-grouped`, `role-focused` |
| `RoleChangeDialog` | `userId`, `currentRole`, `nextRole`, `onConfirm` | `default` |
| `SecurityActionDialog` | `mode`, `userId`, `reason`, `onConfirm` | `lock-account`, `reset-password` |

### 3. Mapping module theo route hiện có

#### Code-backed ngay

| Module | Route hiện có | Shape hiện có |
| --- | --- | --- |
| `service` | `GET/POST/PUT /song-thanh/services`, `GET /song-thanh/services/:id`, archive/restore, relation mutations | list: `{ items, pagination, filters }`; detail/mutation: `{ service, related_product_groups, related_product_group_counts }` |
| `project` | `GET/POST/PUT /song-thanh/projects`, `GET /song-thanh/projects/:id`, archive/restore, relation mutations | list: `{ items, pagination, filters }`; detail/mutation: `{ project, related_product_groups, related_product_group_counts }` |
| `product_group` | `GET/POST/PUT /song-thanh/product-groups`, `GET /song-thanh/product-groups/:id`, archive/restore | list: `{ items, pagination, filters }`; detail/mutation: `{ product_group, dependency_counts }` |
| `product_variant` | `GET/POST/PUT /song-thanh/product-variants`, `GET /song-thanh/product-variants/:id`, archive/restore | list: `{ items, pagination, filters }`; detail/mutation: `{ product_variant, dependency_counts }` |

#### Strapi-owned

| Module | Nguồn điều khiển | Ghi chú |
| --- | --- | --- |
| `login` | Strapi admin auth | Chỉ áp theme, layout và copy ở mức extension an toàn. |
| `user-permission` | Strapi admin users/roles + `admin::hasPermissions` | Bám hệ thống role/action của Strapi, gồm cả custom action `admin::song-thanh.*`. |

### 3.1. Permission binding theo mức sẵn sàng

| Tình huống | Quy tắc bind permission |
| --- | --- |
| Màn `service`, `project`, `category`, `brand`, `file_manager`, `import`, parent `product_group`, và `product_variant` | Bind trực tiếp vào action đã có thật trong repo như `admin::song-thanh.service.read`, `admin::song-thanh.project.update`, `admin::song-thanh.product-group.read`, `admin::song-thanh.product-variant.read`. |
| Màn `import` | Chỉ dùng ở dashboard snapshot hoặc link điều hướng; không kéo toàn workspace import vào handoff này. |
| Màn `foundation-only` | UI có thể đọc `EntityPermissionMap`, nhưng network/action gating phải đi qua feature flag hoặc contract check, không tự bịa action mới. |
| Màn `Strapi-owned` | Dùng permission system gốc của Strapi. Không chồng thêm một lớp role logic thứ hai. |

Quy tắc đặt tên khi sau này mở rộng action:
- Giữ namespace `admin::song-thanh.<domain>.<verb>`.
- Chỉ thêm action sau khi server route hoặc admin capability tương ứng đã tồn tại.
- Sau khi đăng ký action mới, bootstrap phải tiếp tục re-sync quyền `super-admin` như repo hiện đang làm bằng `strapi.service('admin::role').resetSuperAdminPermissions()`.

### 3.1.1. Rule map quyền sang biểu hiện UI

| Input | Output UI |
| --- | --- |
| Không có action/role cho route | Ẩn nav item, chặn deep-link, render `AccessDeniedState` |
| Có `canRead`, không có `canUpdate` | Page/section render `read-only` |
| Có `canUpdate`, nhưng workflow chưa hợp lệ | CTA render `disabled` + reason text |
| Có `canUpdate`, nhưng entity cha inactive/deleted | CTA render `disabled` + dependency banner |
| Mismatch giữa role editor và action runtime | render `PermissionGuardBanner` ở bề mặt quản trị quyền |

Rule thực thi:
- Quyền route quyết định user có vào màn được hay không.
- Quyền action quyết định user có thấy CTA mutate hay không.
- Workflow và dependency quyết định CTA mutate đang `enabled` hay `disabled`.
- Không dùng một boolean `canEdit` duy nhất để quyết định mọi hành vi UI.

### 3.2. Permission Matrix theo vai trò × màn × hành động

Ma trận dưới đây biểu diễn `ý định nghiệp vụ` từ spec và cách map sang surface hiện có.
Đây không phải đề xuất tạo thêm hệ phân quyền riêng ngoài Strapi.

Quy ước đọc:
- `Toàn quyền`: vào màn, thao tác đầy đủ trong phạm vi nghiệp vụ của màn.
- `Biên tập`: xem, tạo, sửa, lưu nháp, gửi duyệt; không duyệt hoặc xuất bản.
- `Xử lý`: xem, thêm ghi chú, đổi trạng thái xử lý; không sửa dữ liệu nguồn.
- `Xem`: chỉ đọc dữ liệu và đi vào chi tiết.
- `Không mặc định`: không nằm trong bundle quyền chuẩn của vai trò, chỉ cấp thêm nếu quản trị viên Strapi chủ động mở rộng.
- `Không`: ẩn menu, chặn deep-link, trả `AccessDeniedState`.

#### 3.2.1 Shell, system và màn Strapi-owned

| Màn | Hành động | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Binding / readiness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Đăng nhập | vào form, đăng nhập, nhận session admin | Toàn quyền | Toàn quyền | Toàn quyền | Toàn quyền | Toàn quyền | `Strapi-owned` |
| App Shell | xem sidebar/topbar theo quyền, điều hướng, đăng xuất | Toàn quyền | Toàn quyền | Toàn quyền | Toàn quyền | Toàn quyền | shell gating theo role hiện tại |
| Dashboard | xem KPI và panel đúng với quyền | Toàn quyền | Xem | Xem | Xem | Xem | `API contract pending` |
| Dashboard | mở quick link từ card/timeline | Toàn quyền | Theo màn đích | Theo màn đích | Theo màn đích | Theo màn đích | phụ thuộc route đích |
| Người dùng & quyền hạn | xem user, role, action matrix | Toàn quyền | Không | Không | Không | Không | `Strapi-owned` |
| Người dùng & quyền hạn | đổi role, khóa tài khoản, reset password | Toàn quyền | Không | Không | Không | Không | `Strapi-owned` |
| Nhật ký hệ thống | xem danh sách log và chi tiết before/after | Toàn quyền | Không | Không | Không | Không | `Code-backed`, bind `audit-log.read` |

#### 3.2.2 Website và nội dung doanh nghiệp

| Màn | Hành động | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Binding / readiness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cấu hình website | xem singleton `company_info` và `company_social_link` | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `website-settings.read` |
| Cấu hình website | sửa thông tin công ty, logo/favicon UUID và social link | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `website-settings.update` + `website-settings-social-link.*` |
| Menu điều hướng | xem cây menu | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `menu.read` |
| Menu điều hướng | tạo/sửa/lưu trữ/khôi phục menu và item, reorder, đổi parent, bật tắt hiển thị | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `menu.*` + `menu-item.*` |
| Trang nội dung | xem list và detail | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `page-content.read` |
| Trang nội dung | tạo/sửa/lưu nháp/gửi duyệt | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `page-content.create/update` |
| Trang nội dung | duyệt/xuất bản/lưu trữ/khôi phục | Toàn quyền | Không | Không | Không | Không | `Code-backed`, workflow update qua `page-content.update`, archive/restore qua action riêng |
| Banner | xem list và detail | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `banner.read` |
| Banner | tạo/sửa | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `banner.create/update` |
| Banner | lưu trữ/khôi phục | Toàn quyền | Không | Không | Không | Không | `Code-backed`, bind `banner.archive/restore` |
| Dịch vụ | xem list/detail | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `service.read` |
| Dịch vụ | tạo/sửa/lưu nháp/gửi duyệt | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `service.create/update` |
| Dịch vụ | cập nhật relation product group | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `service-product-group.update` |
| Dịch vụ | duyệt/xuất bản/lưu trữ/khôi phục | Toàn quyền | Không | Không | Không | Không | workflow UI bám permission thực tế |
| Dự án | xem list/detail | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `project.read` |
| Dự án | tạo/sửa/lưu nháp/gửi duyệt | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `project.create/update` |
| Dự án | cập nhật relation product group | Toàn quyền | Biên tập | Không | Không | Không | `Code-backed`, bind `project-product-group.update` |
| Dự án | duyệt/xuất bản/lưu trữ/khôi phục | Toàn quyền | Không | Không | Không | Không | workflow UI bám permission thực tế |
| Chuyển hướng liên kết | xem/tạo/sửa/lưu trữ/khôi phục redirect | Toàn quyền | Không | Không | Không | Không | `Code-backed`, bind `redirect.read/create/update/archive/restore` |

#### 3.2.3 Taxonomy, sản phẩm và tài liệu kỹ thuật

| Màn | Hành động | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Binding / readiness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Danh mục | xem list/tree/detail | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-category.read` |
| Danh mục | tạo/sửa/reorder/lưu | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-category.create/update` |
| Danh mục | lưu trữ/khôi phục | Toàn quyền | Không | Biên tập, có guardrail phụ thuộc | Không | Không | `Code-backed`, bind `product-category.archive/restore` |
| Thương hiệu | xem list/detail | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `brand.read` |
| Thương hiệu | tạo/sửa/chọn logo/lưu | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `brand.create/update` |
| Thương hiệu | lưu trữ/khôi phục | Toàn quyền | Không | Biên tập, có guardrail phụ thuộc | Không | Không | `Code-backed`, bind `brand.archive/restore` |
| Nhóm sản phẩm | xem list/detail | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-group.read` |
| Nhóm sản phẩm | tạo/sửa parent fields | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-group.create/update` |
| Nhóm sản phẩm | lưu trữ/khôi phục parent | Toàn quyền | Không | Không | Không | Không | `Code-backed`, bind `product-group.archive/restore` |
| Nhóm sản phẩm | thêm biến thể, spec chung, tài liệu | Toàn quyền | Không | Biên tập | Không | Không | `Foundation-only` |
| Biến thể riêng | xem danh sách và chi tiết nhanh | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-variant.read` |
| Biến thể riêng | tạo/sửa variant fields | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `product-variant.create/update` |
| Biến thể riêng | lưu trữ/khôi phục | Toàn quyền | Không | Không | Không | Không | `Code-backed`, bind `product-variant.archive/restore` |
| Tài liệu kỹ thuật | xem list/detail | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `technical-document.read` |
| Tài liệu kỹ thuật | tạo/sửa metadata/đổi `is_public` | Toàn quyền | Không | Biên tập | Không | Không | `Code-backed`, bind `technical-document.create/update` |
| Tài liệu kỹ thuật | lưu trữ/khôi phục | Toàn quyền | Không | Biên tập, có guardrail usage | Không | Không | `Code-backed`, bind `technical-document.archive/restore` |

#### 3.2.4 Leads, file và pipeline nhập liệu

| Màn | Hành động | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Binding / readiness |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Thông tin khách hàng | xem list/detail/timeline | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `customer.read` |
| Thông tin khách hàng | tạo/sửa/lưu trữ/khôi phục hồ sơ | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `customer.create`, `customer.update`, `customer.archive`, `customer.restore` |
| Liên hệ | xem list/detail | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `contact.read` |
| Liên hệ | thêm ghi chú, đổi trạng thái, copy thông tin | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `contact.update-status`, `contact.assign`, `contact-note.create` |
| Yêu cầu báo giá | xem list/detail, xem quote item | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `quote.read` |
| Yêu cầu báo giá | thêm ghi chú, đổi trạng thái, copy thông tin | Toàn quyền | Không | Không | Xử lý | Không | `Code-backed`, bind `quote.update-status`, `quote.assign`, `quote-note.create` |
| Tệp | xem/lọc/preview/tra usage | Toàn quyền | Xem | Xem | Không | Không | `Code-backed` |
| Tệp | tải lên metadata và chọn file cho domain mình phụ trách | Toàn quyền | Biên tập | Biên tập | Không | Không | `Code-backed` |
| Tệp | lưu trữ/khôi phục file trung tâm | Toàn quyền | Không mặc định | Không mặc định | Không | Không | `Code-backed` |
| Nhập dữ liệu | xem batch, raw data, pending records, conflicts | Toàn quyền | Không | Không | Không | Toàn quyền | `Code-backed` import routes |
| Nhập dữ liệu | intake: tạo batch, tải file, chạy kiểm tra | Toàn quyền | Không | Không | Không | Toàn quyền | bind `import.intake` |
| Nhập dữ liệu | bootstrap taxonomy baseline cho batch | Toàn quyền | Không | Không | Không | Toàn quyền | bind `import.taxonomy-bootstrap` |
| Nhập dữ liệu | resolve conflict | Toàn quyền | Không | Không | Không | Toàn quyền | bind `import.resolve` |
| Nhập dữ liệu | review transition | Toàn quyền | Không | Không | Không | Không mặc định | bind `import.review-transition` |
| Nhập dữ liệu | apply dữ liệu đã duyệt lên chính thức | Toàn quyền | Không | Không | Không | Toàn quyền | bind `import.apply` |

### 3.3. Kiểu dữ liệu gợi ý cho lớp hiển thị ma trận quyền

Chỉ dùng cho UI layer và tài liệu hóa, không thay thế Strapi RBAC:

```ts
type BusinessRole =
  | 'director'
  | 'content_support'
  | 'product_support'
  | 'sales_support'
  | 'import_manager';

type ScreenKey =
  | 'login'
  | 'dashboard'
  | 'website_settings'
  | 'menu_manager'
  | 'page_content'
  | 'category'
  | 'brand'
  | 'product_group'
  | 'variant_registry'
  | 'technical_document'
  | 'service'
  | 'project'
  | 'contact'
  | 'quote'
  | 'file_manager'
  | 'import_workspace'
  | 'redirect_manager'
  | 'user_permission'
  | 'audit_log';

type ScreenAction =
  | 'view'
  | 'create'
  | 'edit'
  | 'submit_review'
  | 'approve'
  | 'publish'
  | 'archive_restore'
  | 'manage_relations'
  | 'manage_files'
  | 'process_lead'
  | 'intake'
  | 'taxonomy_bootstrap'
  | 'resolve_conflict'
  | 'review_transition'
  | 'apply_import'
  | 'manage_users';

type PermissionLevel =
  | 'none'
  | 'view'
  | 'edit'
  | 'process'
  | 'approve_publish'
  | 'full';
```

### 3.3.1. Hook và helper cho permission-aware UI

```ts
interface UsePermissionGateInput {
  canAccessRoute: boolean;
  canRead?: boolean;
  canMutate?: boolean;
  workflowBlocked?: boolean;
  parentStateBlocked?: boolean;
  sessionExpired?: boolean;
}

interface UsePermissionGateOutput {
  routeAllowed: boolean;
  result: PermissionGateResult;
}
```

Rule dùng hook:
- Route-level guard chạy trước render page.
- Control-level guard chạy ở toolbar, row action, form field, tab action.
- `workflowBlocked` và `parentStateBlocked` không được map thành `missing-permission`.
- Nếu `sessionExpired = true`, bỏ qua mọi state khác và đưa user về flow xác thực lại.

### 3.4. Chưa code-backed đầy đủ

| Module | Hướng adapter |
| --- | --- |
| `product_group_child_tabs` | Variants/specs/documents/gallery vẫn gắn cờ `foundation-only`; parent `product_group` đã có request layer code-backed. |
| `product_variant_child_tabs` | Variant attributes/specs vẫn gắn cờ `foundation-only`; variant list/detail parent row đã có request layer code-backed. |

### 3.5. Module Contract Matrix

Rule đọc matrix này:
- Cột `Fields UI đọc/ghi` bám schema vật lý hoặc contract HTTP đã có thật trong repo. Nếu một chỗ khác trong tài liệu dùng label UX rộng hơn, implementation phải ưu tiên matrix này.
- `Surface hiện có` mô tả bề mặt admin đang tồn tại hoặc đã chốt placement. Nếu repo chưa chốt admin path string, không tự đóng băng path mới trong code.
- `Request shape hiện có` và `Response shape hiện có` chỉ ghi những gì repo đã xác nhận. Khi ghi `none confirmed in repo`, điều đó có nghĩa là network layer không được tự bịa.

#### 3.5.1. Strapi-owned và shell

| Module / screen | Readiness | Ownership | Surface hiện có | Request shape hiện có | Response shape hiện có | Fields UI đọc | Fields UI ghi | Validation rules đã biết | Tuyệt đối không được invent | UI build tới mức nào |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `login` | `strapi-owned` | Strapi core surface | Strapi admin login surface, không phải plugin route Song Thanh | Strapi auth request do core sở hữu, không restate trong handoff này | Strapi auth response do core sở hữu, không restate trong handoff này | chỉ các semantic slot đã chốt: `identifier`, `password`, auth error state, session-expired state | chỉ submit `identifier` + `password` qua flow core | validation theo Strapi core; UX chỉ kiểm soát messaging và disabled state khi submit | route login riêng, auth store riêng, remember-me, social login, forgot-password flow riêng, thêm field thứ ba | skin full ở mức layout/copy/state; không fork login screen |
| `app_shell` | `strapi-owned + plugin-shell` | Strapi core shell + Song Thanh plugin shell | shell admin hiện tại với sidebar, topbar, content viewport | none confirmed in repo | none confirmed in repo | route meta, breadcrumbs, permission gate result, unsaved-change state | search global shell và logout vẫn thuộc core; Song Thanh shell không có write payload riêng | route access phải đi trước render page; dirty page phải qua `UnsavedChangesGuard` | router/session/auth context riêng, menu hardcode bỏ qua permission gate | build full shared shell components và route guards |
| `dashboard` | `api-contract-pending` | Plugin page | `song-thanh-admin` plugin page | none confirmed in repo | none confirmed in repo | semantic reads: `liên hệ mới`, `báo giá mới`, `sản phẩm đã xuất bản`, `bản ghi chờ duyệt`, `lô nhập đang xử lý`, `recent activity slots` | không có write field | không có HTTP validation xác nhận; chỉ có rule UI về panel state và permission-driven shortcut | dashboard endpoint mới, payload KPI id/key riêng, recent-activity schema mạng, bulk action từ dashboard | build full page shell, card/panel states, CTA route gating; network adapter để trống |
| `user_permission` | `strapi-owned` | Strapi core settings surface | Strapi settings users/roles/permissions surfaces | mutation/read request do Strapi core sở hữu, không restate | response do Strapi core sở hữu, không restate | user identity, role, account status, last-login nếu core expose, registry action `admin::song-thanh.*` nếu core expose | role assignment, lock account, reset password, permission toggles chỉ qua Strapi core flow | validation theo core; custom action chỉ hợp lệ khi server đã đăng ký thật | user table riêng, role table riêng, business-role store riêng, permission editor plugin fork | skin/core guidance full; không xây page thay thế |
| `audit_log` | `code-backed` | Plugin page | `song-thanh-admin` route `/audit-logs`; HTTP routes đã xác nhận trong repo | `GET /song-thanh/audit-logs`, `GET /song-thanh/audit-logs/:id` | `admin::song-thanh.audit-log.read`; list `{ items, pagination, filters }`; detail `{ audit_log }` | `entity_type`, `entity_id`, `actor_id`, `action`, `old_value`, `new_value`, `changed_fields`, `ip_address`, `user_agent`, `created_at` | không có write field | `action` theo tập check hiện có: `create`, `update`, `soft_delete`, `restore`, `approve`, `publish`, `archive`, `apply_import`, `resolve_conflict`, `other`; date range hợp lệ | editable audit row, create/update/delete/archive/restore audit route, export, replay, rollback, masked field logic tự suy đoán ngoài policy | live read-only list/detail, filter state, JSON before/after viewer, 403 gate |

#### 3.5.2. Website và nội dung doanh nghiệp

| Module / screen | Readiness | Ownership | Surface hiện có | Request shape hiện có | Response shape hiện có | Fields UI đọc | Fields UI ghi | Validation rules đã biết | Tuyệt đối không được invent | UI build tới mức nào |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `website_settings` | `code-backed` | Settings page | `song-thanh-admin` route `/website-settings` | `GET/PUT /song-thanh/website-settings`; social-link list/create/update/archive/restore | `admin::song-thanh.website-settings.read/update`; `admin::song-thanh.website-settings-social-link.*` | `company_info.display_name`, `legal_name`, `hotline`, `email`, `address`, `map_embed_code`, `working_hours_from`, `working_hours_to`, `logo_file_id`, `favicon_file_id`; `company_social_link.platform`, `label`, `url`, `sort_order`, `status` | cùng tập field trên, trừ các timestamp/meta rail là read-only | `display_name`, `legal_name`, `hotline`, `address` không blank; `email` đúng format; logo/favicon FK qua `file_metadata`; `company_social_link.status` = `active|inactive` | `phone`, `map_embed_url`, `working_hours_text`, SEO default field, nhiều bản ghi active cho `company_info`, file picker | live singleton form, social-link table, archive/restore confirm, request layer bound |
| `menu_manager` | `code-backed` | Song Thanh plugin page | `song-thanh-admin` route `/menus`; HTTP routes đã xác nhận trong repo | `GET/POST /song-thanh/menus`, `GET/PUT/POST archive/restore /song-thanh/menus/:id`, `POST /song-thanh/menus/:id/items`, `PUT/POST archive/restore /song-thanh/menu-items/:itemId`, `POST /song-thanh/menus/:id/items/reorder` | `admin::song-thanh.menu.*`; `admin::song-thanh.menu-item.*` | `menu.name`, `position`, `status`; `menu_item.title`, `parent_id`, `link_type`, `link_target`, `sort_order`, `status` | cùng tập field trên | `menu.position` = `header|footer|mobile`; `menu.status` = `active|inactive`; `menu_item.link_type` = `internal|external|anchor|group`; `group` bắt buộc `link_target = null`; type khác bắt buộc target không blank; item không self-parent hoặc ancestor loop; archive item bị chặn khi còn active child | `is_visible`, endpoint drag-drop riêng, page selector/relation ngoài schema, nested route payload riêng ngoài contract | build full live tree editor, menu/item forms, reorder bằng route thật, archive/restore confirm, permission-aware read-only mode |
| `page_content` | `code-backed` | Plugin page | `song-thanh-admin` route `/page-contents` | `GET/POST /song-thanh/page-contents`; `GET/PUT/POST archive/restore /song-thanh/page-contents/:id` | list: `{ items, pagination, filters }`; detail/mutation: `{ page_content }`; actions `admin::song-thanh.page-content.*` | `title`, `slug`, `excerpt`, `content_html`, `featured_image_file_id`, `review_status`, `publish_status`, `seo_title`, `seo_description`, `seo_og_image_file_id`, timestamps/meta | cùng tập field trên, trừ timestamp/meta read-only | `title` không blank; `slug` đúng định dạng và unique; `review_status` = `draft|pending_review|approved|rejected`; `publish_status` = `unpublished|published|archived`; không publish khi chưa approved; file refs phải là UUID file_metadata hợp lệ | field `summary` hay `body` nếu không map về `excerpt`/`content_html`, workflow gộp `review_status` và `publish_status`, page builder, banner, public renderer, file picker | live list/editor, workflow fields, UUID file refs, archive/restore confirm, permission-aware read-only mode |
| `service` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; HTTP routes đã xác nhận trong repo | list query: `page`, `page_size`, `deleted_scope`, `q`; create body JSON: `{ title, slug, description?, image_file_id?, review_status?, publish_status?, seo_title?, seo_description?, seo_og_image_file_id? }`; update body cùng tập optional; attach relation body `{ product_group_id }`; archive/restore/remove relation không có body đáng kể | list: `{ items, pagination, filters }`; detail/create/update/archive/restore/relation mutations: `{ service, related_product_groups, related_product_group_counts }` | list row: `id`, `title`, `slug`, `description`, `image_file_id`, `review_status`, `publish_status`, `updated_at`, `deleted_at`, `related_product_group_count`; detail: thêm `seo_title`, `seo_description`, `seo_og_image_file_id`, `created_by`, `updated_by`, `approved_by`, `created_at`; relation summary đọc `product_group` fields từ contract detail | `title`, `slug`, `description`, `image_file_id`, `review_status`, `publish_status`, `seo_title`, `seo_description`, `seo_og_image_file_id`, `product_group_id` khi attach relation | create bắt buộc `title`, `slug`; slug conflict trả `409`; file ref không tồn tại có thể `404`; khi `review_status = approved`, service layer set `approved_by`; query params phải là số/hợp lệ theo contract | `body` rich text khác `description`, gallery field, approval endpoint riêng, relation payload khác `{ product_group_id }` | build full live list/detail/editor/relation flows |
| `project` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; HTTP routes đã xác nhận trong repo | list query: `page`, `page_size`, `deleted_scope`, `q`; create body JSON: `{ title, slug, location?, project_year?, description?, image_file_id?, review_status?, publish_status?, seo_title?, seo_description?, seo_og_image_file_id? }`; update body cùng tập optional; attach relation body `{ product_group_id }` | list: `{ items, pagination, filters }`; detail/create/update/archive/restore/relation mutations: `{ project, related_product_groups, related_product_group_counts }` | list row: `id`, `title`, `slug`, `location`, `project_year`, `description`, `image_file_id`, `review_status`, `publish_status`, `updated_at`, `deleted_at`, `related_product_group_count`; detail thêm `seo_*`, actor meta, timestamps | `title`, `slug`, `location`, `project_year`, `description`, `image_file_id`, `review_status`, `publish_status`, `seo_title`, `seo_description`, `seo_og_image_file_id`, `product_group_id` khi attach relation | create bắt buộc `title`, `slug`; slug conflict `409`; file ref không tồn tại có thể `404`; khi `review_status = approved`, service layer set `approved_by` | project gallery/editor fields chưa có trong contract admin hiện tại, endpoint relation khác `{ product_group_id }`, publish workflow gộp sai | build full live list/detail/editor/relation flows |
| `redirect_manager` | `code-backed` | Plugin page | `song-thanh-admin` route `/redirects` | `GET/POST /song-thanh/redirects`; `GET/PUT/POST archive/restore /song-thanh/redirects/:id` | list: `{ items, pagination, filters }`; detail/mutation: `{ redirect }`; actions `admin::song-thanh.redirect.*` | `id`, `from_path`, `to_path`, `redirect_type`, `status`, `created_at`, `updated_at`, `deleted_at` | `from_path`, `to_path`, `redirect_type`, `status` | `redirect_type` = `301|302`; `status` = `active|inactive`; `from_path` và `to_path` không blank, phải bắt đầu bằng `/`, không được bằng nhau; duplicate `from_path` và redirect loop trả `409` | redirect regex/wildcard, public router, analytics, crawler/test engine, field domain/full-url ngoài schema, batch import redirect, `note`, `sort_order` | live list/editor, local validation, server loop guard, confirm archive/restore, permission-aware read-only mode |

#### 3.5.3. Taxonomy, sản phẩm và tài liệu kỹ thuật

| Module / screen | Readiness | Ownership | Surface hiện có | Request shape hiện có | Response shape hiện có | Fields UI đọc | Fields UI ghi | Validation rules đã biết | Tuyệt đối không được invent | UI build tới mức nào |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `category` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; HTTP routes đã xác nhận trong repo | list query: `q`, `status`, `parent_id`, `deleted_scope`, `page`, `page_size`; create body `{ name, slug, parent_id?, description?, icon_file_id?, sort_order?, status? }`; update body cùng tập optional | list: `{ items, pagination, filters }`; detail/create/update/archive/restore: `{ category, dependency_counts }` | `id`, `name`, `slug`, `parent_id`, `description`, `icon_file_id`, `sort_order`, `status`, `created_at`, `updated_at`, `deleted_at`, `active_product_group_count` | `name`, `slug`, `parent_id`, `description`, `icon_file_id`, `sort_order`, `status` | `name` không blank; `slug` đúng định dạng và unique; `status` = `active|inactive`; không self-parent; không tạo vòng lặp ancestor; chặn archive khi còn `product_group` phụ thuộc | generic taxonomy endpoint, bulk move tree API, field hiển thị ngoài schema, field `level`/`visibility` tự nghĩ | build live list/create/edit drawer, permission-aware actions, dependency warning |
| `brand` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; HTTP routes đã xác nhận trong repo | list query: `q`, `status`, `deleted_scope`, `page`, `page_size`; create body `{ name, slug, logo_file_id?, description?, website_url?, sort_order?, status? }`; update body cùng tập optional | list: `{ items, pagination, filters }`; detail/create/update/archive/restore: `{ brand, dependency_counts }` | `id`, `name`, `slug`, `logo_file_id`, `description`, `website_url`, `sort_order`, `status`, `created_at`, `updated_at`, `deleted_at`, `active_product_group_count` | `name`, `slug`, `logo_file_id`, `description`, `website_url`, `sort_order`, `status` | `name` không blank; `slug` đúng định dạng và unique; `status` = `active|inactive`; `logo_file_id` phải trỏ tới `file_metadata`; chặn archive khi còn `product_group` phụ thuộc | brand metadata ngoài schema, multi-logo set, brand page workflow riêng, file picker ngoài scope | build live list/create/edit drawer, permission-aware actions, dependency warning |
| `product_group_list` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; `GET /song-thanh/product-groups` | list query: `q`, `category_id`, `brand_id`, `status`, `review_status`, `publish_status`, `deleted_scope`, `page`, `page_size` | list: `{ items, pagination, filters }` | `id`, `name`, `slug`, `category_id`, `category_name`, `brand_id`, `brand_name`, `thumbnail_file_id`, `status`, `review_status`, `publish_status`, `sort_order`, timestamps, `variant_count`, `document_count` | không có write field trực tiếp ở màn list ngoài filter/query local; archive/restore dùng action riêng | `name` không blank; `slug` đúng định dạng; `status` = `active|inactive`; `review_status` và `publish_status` giữ tách riêng; archive bị chặn khi còn dependency | public product page route riêng cho variant, flatten variant thành product row, route child tabs trong parent slice | build live list/filter/row-action shell với permission-aware archive/restore |
| `product_group_parent_editor` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; `POST /song-thanh/product-groups`, `GET/PUT /song-thanh/product-groups/:id`, archive/restore | create body `{ name, slug, category_id, brand_id?, short_description?, detailed_description?, thumbnail_file_id?, seo_title?, seo_description?, seo_og_image_file_id?, sort_order?, status?, review_status?, publish_status? }`; update body cùng tập optional | detail/create/update/archive/restore: `{ product_group, dependency_counts }` | field parent: `name`, `slug`, `category_id`, `brand_id`, `short_description`, `detailed_description`, `thumbnail_file_id`, `seo_title`, `seo_description`, `seo_og_image_file_id`, `status`, `review_status`, `publish_status`, `sort_order`, timestamps, dependency counts | toàn bộ field parent ở trên; file refs là UUID input, không có file picker | `category_id` bắt buộc và phải là category active; `brand_id` nếu có phải hợp lệ; file UUID nếu có phải trỏ `file_metadata`; `slug` unique; không gộp review/publish | variant tab, specs tab, documents tab, gallery tab, file picker, public preview trong parent slice | build live parent editor page với create/update/archive/restore, category/brand selector live-data |
| `product_group_editor` | `foundation-only` | Plugin page | `song-thanh-admin` plugin page | none confirmed in repo | none confirmed in repo | nhóm field chính: `name`, `slug`, `category_id`, `brand_id`, `short_description`, `detailed_description`, `thumbnail_file_id`, `seo_title`, `seo_description`, `seo_og_image_file_id`, `status`, `review_status`, `publish_status`, `sort_order`; nested reads: `product_image`, shared spec groups/items, variant summaries, technical document summaries | toàn bộ field `product_group` ở trên; nested write cho gallery, shared spec groups/items, variant collection, technical document collection theo editor tabs | `name` không blank; `slug` đúng định dạng; `status` = `active|inactive`; `review_status` và `publish_status` theo enum schema; FK tới category/brand/file phải hợp lệ | single flat payload tự nghĩ ra cho cả 7 tab, flatten toàn bộ biến thể thành field của group, merge `review_status` với `publish_status` | build full 7-tab editor, modal variant shell, spec-group editor, document table shell, file picker, local validation và dependency gates; network layer chưa bind |
| `variant_registry` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; `GET/POST/PUT /song-thanh/product-variants`, `GET /song-thanh/product-variants/:id`, archive/restore | list query: `q`, `product_group_id`, `status`, `review_status`, `publish_status`, `price_mode`, `deleted_scope`, `page`, `page_size`; create body `{ product_group_id, variant_name, sku, external_code?, model_code?, public_price_mode?, public_price_amount?, sort_order?, status?, review_status?, publish_status? }`; update body cùng tập optional | list: `{ items, pagination, filters }`; detail/create/update/archive/restore: `{ product_variant, dependency_counts }` | `id`, `product_group_id`, `product_group_name`, `external_code`, `sku`, `model_code`, `variant_name`, `public_price_mode`, `public_price_amount`, `review_status`, `publish_status`, `status`, `sort_order`, timestamps, `deleted_at`, `active_quote_item_count` | cùng tập field variant chính; không có stock/cart/checkout/inventory | `sku` bắt buộc và unique; `external_code` unique khi có; `model_code` unique khi có; `variant_name` không blank; `public_price_mode = public_price` thì `public_price_amount` bắt buộc > 0; mode `contact_for_quote` thì amount phải `null`; `status` = `active|inactive`; archive chặn khi còn active `quote_item` | variant page public riêng, price mode ngoài hai giá trị schema, SKU auto-generate không có trong repo, stock/cart/checkout/payment | build live registry list/detail/editor, local validation, permission-aware archive/restore |
| `technical_document` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; `GET/POST/PUT /song-thanh/technical-documents`, `GET /song-thanh/technical-documents/:id`, archive/restore | list query: `q`, `document_type`, `product_group_id`, `file_id`, `status`, `is_public`, `deleted_scope`, `page`, `page_size`; create body `{ product_group_id, document_name, document_type, file_id, version?, is_public?, sort_order?, status? }`; update body cùng tập optional | list: `{ items, pagination, filters }`; detail/create/update/archive/restore: `{ technical_document, dependency_counts }` | `product_group_id`, `product_group_name`, `document_name`, `document_type`, `file_id`, `file_original_filename`, `version`, `is_public`, `status`, `sort_order`, timestamps, `deleted_at`, `active_file_usage_count` | cùng tập field metadata; file refs là UUID input, không có file picker | `document_name` không blank; `document_type = datasheet|manual|catalogue|certificate|other`; `status = active|inactive`; `file_id` bắt buộc hợp lệ; `product_group_id` bắt buộc và usable | document URL field riêng ngoài `file_id`, product variant relation ngoài schema, public workflow tách riêng khỏi `is_public`, archive-hard-delete shortcut, binary upload/download URL | build live list/detail/editor, permission-aware archive/restore, UUID file input |

#### 3.5.4. Leads, tệp, import và hệ thống lân cận

| Module / screen | Readiness | Ownership | Surface hiện có | Request shape hiện có | Response shape hiện có | Fields UI đọc | Fields UI ghi | Validation rules đã biết | Tuyệt đối không được invent | UI build tới mức nào |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `customer` | `code-backed` | Plugin page | standalone admin page; `GET /song-thanh/customers`, `POST /song-thanh/customers`, `GET /song-thanh/customers/:id`, `PUT /song-thanh/customers/:id`, `POST /song-thanh/customers/:id/archive`, `POST /song-thanh/customers/:id/restore` | list query: `q`, `source_kind`, `deleted_scope`, `page`, `page_size`; create body `{ full_name, phone?, email?, company_name? }`; update body cùng tập optional | list: `{ items, pagination, filters }`; detail/mutations: `{ customer, summary, interactions, contacts, quotes }` | `customer_profile.full_name`, `phone`, `email`, `company_name`, timestamps, `deleted_at`; summary `contact_count`, `quote_count`, `last_interaction_at`, `last_interaction_kind`; interaction timeline; related contact/quote read model | `full_name`, `phone`, `email`, `company_name`; không ghi timeline hay dữ liệu gốc của `contact_request` / `quote_request` | `full_name` không blank; `email` đúng format nếu có; không có field `address`; archive/restore chỉ áp lên `customer_profile` | CRM pipeline/deal/lead score, merge wizard, rewrite dữ liệu gốc khách gửi, relation editor cho contact/quote source rows | build full live workbench list/detail/form/archive/restore với timeline và deep-link sang Liên hệ/Yêu cầu báo giá |
| `contact` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; `GET /song-thanh/contacts`, `GET /song-thanh/contacts/:id`, `PUT /song-thanh/contacts/:id/status`, `PUT /song-thanh/contacts/:id/assignee`, `POST /song-thanh/contacts/:id/internal-notes` | list query: `q`, `status`, `assigned_to`, `created_from`, `created_to`, `deleted_scope`, `page`, `page_size`; status body `{ status }`; assignee body `{ assigned_to }`; note body `{ note_text }` | list: `{ items, assignee_options, pagination, filters }`; detail/mutations: `{ contact, internal_notes, assignee_options }` | `full_name`, `phone`, `email`, `company_name`, `message`, `source_page`, `status`, `assigned_to`, `assigned_to_label`, `ip_address`, `user_agent`, `created_at`, `updated_at`, `deleted_at`; note reads từ `contact_internal_note.note_text`, `added_by`, `added_by_label`, timestamps | `status`, `assigned_to`, `note_text`; không ghi dữ liệu khách gốc | `status = new|in_progress|done|spam|invalid`; `assigned_to` nếu có phải là Strapi admin user hợp lệ; `full_name` không blank; `phone` không blank; `email` đúng format nếu có; note text không blank | edit dữ liệu khách gốc, admin-created contact, CRM pipeline/deal/lead score, email thread, marketing tags | build live workbench list/detail drawer/status/assignee/notes, permission-aware read-only mode |
| `quote` | `code-backed` | Plugin page | standalone/admin workbench; `GET /song-thanh/quotes`, `GET /song-thanh/quotes/:id`, `PUT /song-thanh/quotes/:id/status`, `PUT /song-thanh/quotes/:id/assignee`, `POST /song-thanh/quotes/:id/internal-notes` | list query: `q`, `status`, `assigned_to`, `product_group_id`, `product_variant_id`, `created_from`, `created_to`, `deleted_scope`, `page`, `page_size`; status body `{ status }`; assignee body `{ assigned_to }`; note body `{ note_text }` | list: `{ items, assignee_options, pagination, filters }`; detail/mutations: `{ quote, items, internal_notes, assignee_options }` | `full_name`, `company_name`, `phone`, `email`, `address`, `message`, `status`, `assigned_to`, `ip_address`, `user_agent`, `created_at`, `updated_at`, `deleted_at`; item reads từ `quote_item`, joined product labels và `item_count`; note reads từ `quote_internal_note` | `status`, `assigned_to`, `note_text` | `status = new|in_progress|done|spam|invalid`; `full_name` không blank; `phone` không blank; `email` đúng format nếu có; `quote_item.quantity` phải > 0 nếu có; note text không blank | edit trực tiếp `quote_item`, sửa dữ liệu khách gốc, pricing engine hay quote calculation flow ngoài scope | build live workbench list/detail/quote-item table/status/assignee/notes, permission-aware read-only mode |
| `file_manager` | `code-backed` | Plugin page | `song-thanh-admin` plugin page | `GET /song-thanh/files`, `GET /song-thanh/files/:id`, `GET /song-thanh/files/:id/usages`, `GET /song-thanh/file-usages/:usageId` | `POST /song-thanh/files`, `POST /song-thanh/files/:id/archive`, `POST /song-thanh/files/:id/restore` | `file_metadata.original_filename`, `stored_path`, `file_size`, `mime_type`, `storage_location`, `uploaded_by`, `is_orphan`, timestamps, `deleted_at`; `file_usage.entity_type`, `entity_id`, `field_name`, timestamps | metadata intake fields `original_filename`, `stored_path`, `file_size`, `mime_type`, `storage_location`, optional `is_orphan`; archive/restore intent; không có metadata inline-edit confirmed | `storage_location = local|r2|other`; `original_filename` không blank; `stored_path` không blank và unique; `file_size >= 0`; archive bị chặn khi còn active `file_usage`; restore chỉ cho file đã soft-delete | hard delete mặc định, binary upload/storage adapter tự tạo, editable metadata update route ngoài contract | build full page shell, preview drawer, usage drawer, upload metadata dialog; frontend live-data chưa wire |
| `import_workspace` | `code-backed` | Plugin page | `song-thanh-admin` plugin page; HTTP routes import đã xác nhận trong repo | intake: `{ source_workbook_path, batch_name, notes, row_ranges }`; list/detail/readiness không có body; resolve: `{ decision, note }`; review-transition: `{ target_status, pending_product_groups[], pending_variants[] }`; apply/bootstrap không có body đáng kể | batch list: `{ items, pagination, filters }`; detail: `{ batch, source_file, summaries }`; pending groups/variants/conflicts: `{ batch_id, items, pagination, filters, summary }`; resolve: `{ batch_id, conflict }`; review-transition: `{ batch_id, previous_status, batch, review_updates, identifier_prerequisites, readiness }`; readiness: `{ batch_id, batch_status, required_batch_status, validation }`; intake: `{ batch, source_file, raw_summary, staging_summary, conflict_summary, next_step }`; apply: `{ batch_id, applied, result }` | batch meta, source file meta, raw/staging/conflict summaries, pending rows, readiness validation, conflict details | tất cả field trong payload intake/resolve/review-transition; cụ thể pending-group update chỉ được ghi `status`, `external_code`, `category_id`, `review_note`; pending-variant update chỉ được ghi `status`, `external_code`, `sku`, `model_code`, `public_price_mode`, `public_price_amount` | `source_workbook_path` phải là absolute path `.xlsx`; `row_ranges` không rỗng, mỗi item `start_row <= end_row`; `decision` bắt buộc khi resolve; `target_status` bắt buộc khi review-transition; mỗi pending review item phải có ít nhất một mutable field hợp lệ | generic import CRUD, auto-generate `model_code`, bypass pipeline, direct write từ raw vào official tables | build full live import list/detail/review/apply flows trong phạm vi route hiện có |

### 3.6. Strapi RBAC Mapping

Mục này là lớp triển khai RBAC cho UI:
- `3.2` vẫn giữ vai trò ma trận nghiệp vụ tổng quan.
- `3.6` khóa cách map vai trò nghiệp vụ vào menu, route, action và biểu hiện UI cụ thể.
- Chỉ các action UID hiện có trong repo mới được coi là server-enforced. Phần còn lại là UI rule mặc định để frontend không render sai bề mặt.

#### 3.6.1. Vai trò nghiệp vụ và cách map sang hành vi Strapi

| Vai trò nghiệp vụ | Hành vi vai trò trong Strapi | Menu mặc định thấy | Kiểu access mặc định | Ghi chú triển khai |
| --- | --- | --- | --- | --- |
| `Giám đốc` | `Super Admin` hoặc admin role được cấp toàn bộ action `admin::song-thanh.*` và bề mặt users/roles của Strapi core | toàn bộ menu | full access | Đây là role duy nhất mặc định vào được `User & Permission` và các action duyệt/xuất bản/archive mức cao. |
| `Hỗ trợ nội dung` | custom admin role dành cho website/content/service/project | `Dashboard`, `Cấu hình website`, `Menu`, `Trang nội dung`, `Dịch vụ`, `Dự án`; `Tệp` ở mode xem, `manage_files` là cấp thêm | edit nhưng không approve/publish | Action server-enforced hiện có thật cho website-settings, menu, page-content, service và project. |
| `Hỗ trợ sản phẩm` | custom admin role dành cho taxonomy/product/document | `Dashboard`, `Danh mục`, `Thương hiệu`, `Nhóm sản phẩm`, `Biến thể`, `Tài liệu kỹ thuật`; `Tệp` ở mode xem, `manage_files` là cấp thêm | edit nhưng không approve/publish | Catalog parent/variant/document đã có custom UID server-enforced theo từng slice; các child spec/gallery vẫn chưa mở route. |
| `Kinh doanh` | custom admin role dành cho customer/contact/quote workbench | `Dashboard`, `Thông tin khách hàng`, `Liên hệ`, `Yêu cầu báo giá` | process workbench | Không có quyền sửa dữ liệu gốc khách gửi, chỉ xử lý hồ sơ khách hàng riêng, trạng thái, ghi chú và assignment theo contract thật. |
| `Quản lý nhập liệu` | custom admin role dành cho import pipeline | `Dashboard`, `Nhập dữ liệu` | full trên import, trừ `review_transition` chỉ mở khi role thực tế được cấp action | Các action import là nhóm custom UID đã có thật trong repo. |

#### 3.6.2. Current custom action UID registry đã xác nhận trong repo

| Domain | Action UID | Server-enforced trong repo |
| --- | --- | --- |
| `service` | `admin::song-thanh.service.read` | có |
| `service` | `admin::song-thanh.service.create` | có |
| `service` | `admin::song-thanh.service.update` | có |
| `service` | `admin::song-thanh.service-product-group.update` | có |
| `project` | `admin::song-thanh.project.read` | có |
| `project` | `admin::song-thanh.project.create` | có |
| `project` | `admin::song-thanh.project.update` | có |
| `project` | `admin::song-thanh.project-product-group.update` | có |
| `import` | `admin::song-thanh.import.intake` | có |
| `import` | `admin::song-thanh.import.read` | có |
| `import` | `admin::song-thanh.import.resolve` | có |
| `import` | `admin::song-thanh.import.taxonomy-bootstrap` | có |
| `import` | `admin::song-thanh.import.review-transition` | có |
| `import` | `admin::song-thanh.import.apply` | có |
| `customer` | `customer.read` | có |
| `customer` | `customer.create` | có |
| `customer` | `customer.update` | có |
| `customer` | `customer.archive` | có |
| `customer` | `customer.restore` | có |
| `quote` | `admin::song-thanh.quote.read` | có |
| `quote` | `admin::song-thanh.quote.update-status` | có |
| `quote` | `admin::song-thanh.quote.assign` | có |
| `quote` | `admin::song-thanh.quote-note.create` | có |

Action chưa có trong bảng trên:
- Không được coi là server-enforced.
- UI vẫn có thể render theo business-role matrix, nhưng network layer không được giả định quyền server đã tồn tại.

#### 3.6.3. Role × screen matrix cho menu và route

Quy ước:
- `F`: full access.
- `E`: edit nhưng không approve/publish mặc định.
- `V`: view-only.
- `P`: process workbench.
- `C`: conditional, chỉ mở khi role Strapi thực tế được cấp action tương ứng.
- `H`: không thấy menu, direct-link bị chặn bằng `AccessDeniedState`.

| Screen | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Current enforcement |
| --- | --- | --- | --- | --- | --- | --- |
| `login` | F | F | F | F | F | Strapi core auth surface |
| `app_shell` | V | V | V | V | V | shell gating theo session + route permission |
| `dashboard` | V | V | V | V | V | route page của plugin; data contract chưa có |
| `website_settings` | F | E | H | H | H | Code-backed: route gate + Strapi action UIDs |
| `menu_manager` | F | E | H | H | H | Code-backed: route gate + Strapi action UIDs |
| `page_content` | F | E | H | H | H | server-enforced `page-content.read/create/update/archive/restore` |
| `category` | F | H | E | H | H | UI-default only |
| `brand` | F | H | E | H | H | UI-default only |
| `product_group_list` | F | H | E | H | H | UI-default only |
| `product_group_editor` | F | H | E | H | H | UI-default only |
| `variant_registry` | F | H | E | H | H | UI-default only |
| `technical_document` | F | H | E | H | H | server-enforced `technical-document.read/create/update/archive/restore` |
| `service` | F | E | H | H | H | server-enforced `service.read/create/update` + relation update |
| `project` | F | E | H | H | H | server-enforced `project.read/create/update` + relation update |
| `contact` | F | H | H | P | H | Code-backed custom actions |
| `quote` | F | H | H | P | H | Code-backed custom actions |
| `file_manager` | F | V | V | H | H | UI-default view; mutate actions conditional |
| `import_workspace` | F | H | H | H | F | server-enforced import action UIDs |
| `redirect_manager` | F | H | H | H | H | server-enforced redirect action UIDs |
| `user_permission` | F | H | H | H | H | Strapi core settings permissions |
| `audit_log` | V | H | H | H | H | server-enforced `audit-log.read`; read-only |

#### 3.6.4. Role × action matrix ở mức UI implementation

| Action | Giám đốc | Hỗ trợ nội dung | Hỗ trợ sản phẩm | Kinh doanh | Quản lý nhập liệu | Áp vào màn nào | Current enforcement | UI rule khi thiếu quyền |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `view` | yes | yes | yes | yes | yes | tất cả màn đã được cấp ở matrix screen | hỗn hợp: core, server-enforced, hoặc UI-default | không thấy menu và direct-link bị chặn nếu screen không được cấp |
| `create` | yes | yes | yes | no | no | website/page/service/project/category/brand/product/document | server-enforced thật cho `service.create`, `project.create`; màn còn lại là UI-default | ẩn `Tạo mới`, không để disabled button treo |
| `edit` | yes | yes | yes | no | no | website/page/service/project/category/brand/product/variant/document | server-enforced thật cho `service.update`, `project.update`; màn còn lại là UI-default | route vào được thì render read-only, không cho mutate field |
| `submit_review` | yes | yes | yes | no | no | page/service/project/product_group/product_variant | hiện chưa có custom UID riêng được xác nhận; UI workflow only | ẩn CTA `Gửi duyệt` nếu role không có |
| `approve` | yes | no | no | no | no | page/service/project/product_group/product_variant | chưa có custom UID approve riêng xác nhận trong repo | ẩn CTA `Duyệt`; không dùng disabled giả |
| `publish` | yes | no | no | no | no | page/service/project/product_group/product_variant | chưa có custom UID publish riêng xác nhận trong repo | ẩn CTA `Xuất bản` |
| `archive_restore` | yes | conditional | conditional | no | no | service/project/category/brand/product/document/file/redirect | service/project archive/restore đi qua route thật; màn khác UI-default | nếu không có action thì ẩn CTA; nếu có action nhưng bị dependency block thì disabled + helper text |
| `manage_relations` | yes | yes | yes | no | no | service-project ↔ product_group, product_group ↔ variant/document | server-enforced thật cho `service-product-group.update`, `project-product-group.update`; màn khác UI-default | ẩn tab relation hoặc ẩn row action relation |
| `manage_files` | yes | conditional | conditional | no | no | website settings, page content, product group, document, file manager | custom UID đã xác nhận: `admin::song-thanh.file.read`, `admin::song-thanh.file.create`, `admin::song-thanh.file.archive`, `admin::song-thanh.file.restore` | route vào được nhưng thiếu action tương ứng thì preview/usage còn, upload/archive/restore bị ẩn hoặc disabled có helper |
| `process_lead` | yes | no | no | yes | no | contact, quote | contact và quote đều có action update-status, assign, internal-note create đã đăng ký | render workbench read-only nếu route view có nhưng action này không có |
| `intake` | yes | no | no | no | yes | import workspace | server-enforced `admin::song-thanh.import.intake` | ẩn CTA `Tạo lô nhập` nếu thiếu |
| `taxonomy_bootstrap` | yes | no | no | no | yes | import workspace | server-enforced `admin::song-thanh.import.taxonomy-bootstrap` | ẩn CTA bootstrap taxonomy nếu thiếu |
| `resolve_conflict` | yes | no | no | no | yes | import workspace | server-enforced `admin::song-thanh.import.resolve` | ẩn CTA xử lý conflict |
| `review_transition` | yes | no | no | no | conditional | import workspace | server-enforced `admin::song-thanh.import.review-transition` | với import manager mặc định chưa cấp thì ẩn CTA transition và hiện helper giải thích |
| `apply_import` | yes | no | no | no | yes | import workspace | server-enforced `admin::song-thanh.import.apply` | ẩn CTA apply nếu thiếu |
| `manage_users` | yes | no | no | no | no | user_permission | Strapi core permissions surface | ẩn menu settings này và direct-link bị chặn |

#### 3.6.5. UI rule matrix khi quyền không đủ

| Scope | Khi nào | UI treatment bắt buộc | Copy/helper text chuẩn |
| --- | --- | --- | --- |
| Menu item | Role không có route access của screen | Ẩn item khỏi sidebar hoàn toàn | không hiển thị helper inline trong menu |
| Direct-link route | User gõ URL hoặc click link sâu tới screen bị cấm | Render `AccessDeniedState`, giữ shell và breadcrumb tối thiểu, có CTA quay về `Dashboard` | `Bạn không có quyền truy cập màn này.` |
| Page surface | Có `view` nhưng không có mutate action | Render full page ở mode read-only, ẩn CTA mutate chính, giữ badge/trạng thái đọc được | `Vai trò hiện tại chỉ có quyền xem.` |
| Section / tab | Có route access nhưng thiếu action của tab đó | Ẩn toàn bộ tab hoặc block nếu thao tác hoàn toàn vô nghĩa khi chỉ xem; nếu vẫn cần đọc dữ liệu thì giữ tab và khóa control bên trong | `Bạn không có quyền thao tác ở phần này.` |
| Field | Có route access nhưng field là mutate-only | `readOnly` với input text; upload/select control chuyển sang plain value hoặc disabled | `Trường này đang bị khóa theo quyền hiện tại.` |
| Primary button | Thiếu action mutate | Ẩn nút, không để disabled button treo | không cần helper nếu nút bị ẩn |
| Primary button | Có action nhưng bị workflow/dependency block | Disable nút và hiện helper text ngay dưới hàng action | ví dụ `Bản ghi cha đang inactive nên chưa thể xuất bản.` |
| Destructive button | Thiếu action mutate | Ẩn hoàn toàn khỏi UI | không cần helper |
| Destructive button | Có action nhưng bị usage/dependency block | Disable + helper text gắn trực tiếp ở control | ví dụ `Tệp này đang được dùng ở {usage_count} vị trí, cần gỡ liên kết trước khi lưu trữ.` |
| Permission editor | Runtime thiếu custom action đã mong đợi | Render `PermissionGuardBanner`, không vẽ toggle giả cho action không tồn tại | `Máy chủ chưa đăng ký đầy đủ custom action Song Thanh.` |

### 3.7. Extension Boundary Spec

#### 3.7.1. Boundary theo từng screen

| Screen | Placement | Owner | Allowed customization | Forbidden customization | Notes for dev |
| --- | --- | --- | --- | --- | --- |
| `login` | Strapi core, theme/copy only | Strapi admin auth | token, spacing, hierarchy, error banner tone, environment badge nhỏ nếu extension point cho phép | plugin login route, auth state riêng, field mới, forgot-password flow riêng, social login riêng | Đây là surface xác thực của Strapi, không phải domain UI Song Thanh |
| `app_shell` | Strapi core shell + plugin slots | Strapi admin app + Song Thanh plugin | sidebar grouping, breadcrumbs, permission banners, page chrome, unsaved guard | thay router/session/auth provider, chép lại shell thành app riêng | Shared primitives phải sống ở plugin hoặc admin app, không tái tạo core shell |
| `dashboard` | Plugin page | Song Thanh domain UI | toàn bộ layout/panel/card/trạng thái/CTA route gating | dashboard HTTP contract mới, import workspace đầy đủ trong dashboard | Custom domain page, nhưng data adapter chưa được bind |
| `website_settings` | Song Thanh plugin page | Song Thanh sidebar `Cấu hình website` | live singleton form UI, social-link table, UUID logo/favicon inputs, validation, archive/restore confirm | tạo content-type/auth surface mới, menu/page/banner/theme builder, file picker khi chưa có contract | Đây là settings page, không phải plugin workflow page |
| `menu_manager` | Plugin page | Song Thanh sidebar `Menu điều hướng` | live tree editor UI, menu/item forms, move up/down reorder bằng route thật | tự tạo menu visibility field ngoài schema, custom public-nav store riêng, page selector khi schema chưa có relation | Code-backed, bám `menu` + `menu_item`, không thay model |
| `page_content` | Plugin page | Song Thanh sidebar `Trang nội dung` | live list/editor/workflow shell, UUID file inputs, archive/restore confirm | page builder, banner, public renderer/preview, file picker khi chưa có contract, workflow collapse `review_status`/`publish_status` | Code-backed, dùng route `/song-thanh/page-contents` |
| `category` | Plugin page | Song Thanh domain UI | live list/create/edit drawer, icon UUID field, dependency warning | general CRUD endpoint tự tạo rồi xem như repo-confirmed, file picker ngoài scope | Code-backed, dùng route hiện có |
| `brand` | Plugin page | Song Thanh domain UI | live list/create/edit drawer, logo UUID field, dependency warning | multi-logo system, extra brand marketing module ngoài schema, file picker ngoài scope | Code-backed, dùng route hiện có |
| `product_group_list` | Plugin page | Song Thanh domain UI | live parent list/filter/row-action shell | flatten variant thành public-product list khác mô hình, child tab route trong parent slice | Code-backed parent route |
| `product_group_editor` | Plugin page | Song Thanh domain UI | parent fields live editor; full 7-tab editor vẫn là future shell | payload hợp nhất tự nghĩ ra, product model riêng ngoài schema, public page preview adapter giả | Parent fields code-backed; full 7-tab vẫn Foundation-only |
| `variant_registry` | Plugin page | Song Thanh domain UI | live registry list/editor, price mode branch, archive/restore confirm | auto-generated SKU/model flow ngoài repo, stock/cart/checkout/payment UI, variant screen tách khỏi product-group ownership logic | Code-backed |
| `technical_document` | Plugin page | Song Thanh domain UI | live metadata list/editor, UUID file input, archive/restore confirm | metadata document ngoài schema, hard delete mặc định, binary upload/download URL, file picker giả | Code-backed |
| `service` | Plugin page | Song Thanh domain UI | full list/detail/editor/relation flows, real HTTP binding | route ngoài contract, action UID ngoài registry đã có | Code-backed, dùng route hiện có |
| `project` | Plugin page | Song Thanh domain UI | full list/detail/editor/relation flows, real HTTP binding | route ngoài contract, gallery/editor fields chưa có trong contract admin | Code-backed, dùng route hiện có |
| `contact` | Plugin page | Song Thanh domain UI | live workbench list/detail drawer, notes/status/assignment UI, permission-aware read-only mode | edit dữ liệu khách gốc, lead engine riêng, API tự nghĩ | Code-backed via `contact-admin-integration`, no admin-created contact route |
| `quote` | Plugin page | Song Thanh domain UI | live workbench list/detail drawer, quote-item read table, notes/status/assignment UI | edit `quote_item`, quote calculator, API tự nghĩ, order/payment flow | Code-backed via `quote-admin-integration`, no admin-created quote route |
| `file_manager` | Plugin page | Song Thanh domain UI | full table/preview/usage/upload shell, `FilePicker` integration | dùng `Strapi Media Library` như source-of-truth cho `file_usage`, hard delete mặc định, binary upload adapter tự tạo | Code-backed backend contract; UI live-data chưa wire |
| `import_workspace` | Plugin page | Song Thanh domain UI | bind thật vào import routes, list/detail/conflict/review/apply flows | bypass pipeline, payload mới ngoài contract | Code-backed trong phạm vi import routes đã có |
| `redirect_manager` | Plugin page | Song Thanh domain UI | live list/editor, local validation, archive/restore confirm, server loop guard | public router, Nginx/Cloudflare sync, analytics, crawler/test engine, regex/wildcard redirect ngoài schema | Code-backed |
| `user_permission` | Strapi core settings surface | Strapi admin core | grouping, naming, helper banner, acceptance criteria cho custom action registry | copy lại full screen users/roles, role store riêng, auth logic riêng | Reuse Strapi-owned flow, chỉ skin và bổ sung guard messaging |
| `audit_log` | Plugin page | Song Thanh domain UI | live read-only list/detail, filters theo actor/action/entity/date, JSON before/after viewer | editable audit rows, export API tự nghĩ, replay/rollback | Code-backed |

### 4. Mapping token sang lớp utility kiểu Tailwind

Không giả định cài Tailwind ngay, nhưng nên giữ token alias có thể map 1:1 nếu sau này dùng utility layer:

| Semantic token | Utility alias gợi ý |
| --- | --- |
| `--st-bg-canvas` | `bg-canvas` |
| `--st-bg-surface` | `bg-surface` |
| `--st-bg-subtle` | `bg-subtle` |
| `--st-text-strong` | `text-strong` |
| `--st-text-muted` | `text-muted` |
| `--st-accent-brand` | `text-brand` / `bg-brand` |
| `--st-space-*` | `space-1`, `space-2`, `space-3`, `space-4`, `space-6`, `space-8`, `space-12` |
| `--st-radius-*` | `rounded-sm`, `rounded-md`, `rounded-lg` |

Khuyến nghị hiện tại:
- shell và page primitives dùng `@strapi/design-system` và `styled-components`
- token semantic vẫn tách riêng để không khóa chặt vào một thư viện CSS

### 5. Naming conventions

- Page: `SomethingPage`
- Section: `SomethingSection`
- Editor tab: `SomethingTab`
- Modal/dialog/drawer: hậu tố đúng ngữ nghĩa, ví dụ `VariantModal`, `LeadDetailDrawer`
- Adapter: `domain.adapter.ts`
- Query key: `['song-thanh', domain, action, params]`

### 6. Flagship module contract mapping

`ProductGroupEditorPage` phải có các sub-tree và props tối thiểu:

```ts
interface ProductGroupEditorProps {
  mode: 'create' | 'edit' | 'read-only';
  readiness: DataReadiness;
  permissions: EntityPermissionMap;
  productGroupId?: string;
}

interface VariantModalProps {
  mode: 'create' | 'edit';
  productGroupId: string;
  initialValue?: ProductVariantFormValue;
  onSubmit: (value: ProductVariantFormValue) => Promise<void>;
}
```

`ProductVariantFormValue` phải giữ riêng:
- `external_code`
- `sku`
- `model_code`
- `variant_name`
- `public_price_mode`
- `public_price_amount`
- `review_status`
- `publish_status`
- `status`
- `sort_order`
- `attributes[]`
- `spec_groups[]`

## Implementation Notes

### 1. Quyết định kiến trúc

- Dùng `Strapi admin shell` làm khung ngoài.
- Không thay thế auth của Strapi; màn đăng nhập là shell-owned, chỉ nên chỉnh theme ở mức nhẹ nếu cần.
- Màn quản lý người dùng và phân quyền cũng là `Strapi-owned`; chỉ mở rộng ở mức UX và định vị action, không nhân bản logic auth/role.
- Ưu tiên tạo một plugin admin nội bộ `song-thanh-admin` để tách route, page và component rõ ràng.
- Không thêm Tailwind làm điều kiện bắt buộc của pha này; giữ semantic tokens để tương thích nếu thêm sau.

### 1.1. Phân công rõ giữa `app.tsx` và plugin admin

- `cms/src/admin/app.tsx`:
  - nạp theme token
  - set provider toàn cục
  - chèn CSS variable và global shell treatment
  - không chứa page domain của Song Thanh
- `cms/src/plugins/song-thanh-admin/admin/src/index.ts`:
  - đăng ký plugin
  - khai báo setting section của Song Thanh
  - gắn lazy page component
  - nạp translations cho plugin
- `users-permissions` và các màn admin gốc khác:
  - giữ nguyên bề mặt gốc
  - chỉ bổ sung hướng dẫn điều hướng, copy hoặc visual treatment nếu extension cho phép

### 1.2. Quyết định placement cuối cùng

| Màn hình | Vị trí khuyến nghị |
| --- | --- |
| Đăng nhập | Strapi login gốc |
| Người dùng & phân quyền | Strapi settings gốc |
| Cấu hình website | Song Thanh sidebar route `/admin/song-thanh/website-settings` |
| Menu điều hướng | Song Thanh sidebar route `/admin/song-thanh/menus` |
| Dashboard | Plugin page của `song-thanh-admin` |
| Sản phẩm, biến thể, tài liệu, dịch vụ, dự án, thông tin khách hàng, liên hệ, yêu cầu báo giá, tệp | Plugin page của `song-thanh-admin` |

Lý do:
- singleton/config nên vào settings section
- workflow vận hành hàng ngày nên là page nghiệp vụ
- auth và role management là bề mặt quản trị hạ tầng, không phải domain UI riêng của Song Thanh

### 2. Guardrails khi triển khai

- Không hợp nhất `review_status` với `publish_status`.
- Không coi `deleted_at` là hard delete.
- Không cho public workflow hoặc child entity hoạt động như thể cha còn active nếu cha đã inactive/deleted.
- Không dựng fake API production cho module chưa có route.
- Không tạo auth, permission hoặc user management ngoài Strapi.
- Không biến màn phân quyền thành business-role system riêng nếu repo hiện mới dừng ở action-level RBAC của Strapi.
- Không đưa `login` hoặc `users/roles` vào plugin page của Song Thanh như một bản sao màn gốc.
- Không dùng một cờ `canEdit` duy nhất để quyết định toàn bộ UI; phải tách `route access`, `action permission`, `workflow block`, `parent-state block`.
- Không disable control chỉ để “cho có” nếu user hoàn toàn không có quyền dùng control đó; trường hợp này phải ẩn hoặc chặn từ route/section đúng cấp.

### 3. Ma trận ưu tiên build

1. `AdminShell`, `SidebarNav`, `Topbar`, `PageHeader`, `FilterBar`, `DataTable`, `StatusChip`, `ConfirmDialog`, `Drawer`, `Toast`.
2. `LoginExperience` và `AccessDeniedState` theo shell/permission flow của Strapi.
3. `EntityListPage`, `EntityEditorPage`, `EntityToolbar`, `EntityMetaRail`, `NotesPanel`, `RelationPicker`, `FilePicker`, `ArchiveRestoreFlow`, `PermissionMatrix`.
4. `DashboardPage`.
5. `ServiceManagerPage` và `ProjectManagerPage` vì đã có API contract rõ.
6. `ProductGroupListPage`, `ProductGroupEditorPage`, `VariantRegistryPage`, `DocumentManagerPage` trên nền adapter + readiness flag.
7. `WebsiteSettingsPage`, `MenuManagerPage`, `PageContentManagerPage`, `CategoryTreePage`, `BrandManagerPage`.
8. `QuoteWorkbenchPage` và rà lại deep-link/hướng dẫn cho bề mặt users/roles gốc của Strapi. `ContactWorkbenchPage` và `FileManagerPage` đã có live-data code-backed.

### 4. Cách biểu diễn readiness trong code

Mỗi page nên khai báo tường minh:

```ts
const moduleReadiness = {
  login: 'strapi-owned',
  dashboard: 'api-contract-pending',
  websiteSettings: 'code-backed',
  menu: 'code-backed',
  pageContent: 'code-backed',
  banner: 'code-backed',
  redirectManager: 'code-backed',
  category: 'code-backed',
  brand: 'code-backed',
  productGroup: 'code-backed',
  productVariant: 'code-backed',
  technicalDocument: 'code-backed',
  service: 'code-backed',
  project: 'code-backed',
  contact: 'code-backed',
  quote: 'code-backed',
  file: 'code-backed',
  auditLog: 'code-backed',
  userPermission: 'strapi-owned',
} as const;
```

Hành vi mong muốn:
- `code-backed`: bind thật với request layer.
- `foundation-only`: dựng UI thật, adapter thật, nhưng page loader trả `NotImplementedContractError` cho network layer nếu chưa có route.
- `api-contract-pending`: hiện shell hoàn chỉnh và banner kỹ thuật trong môi trường dev/staging, không ngụy tạo contract.
- `strapi-owned`: dùng surface của Strapi admin làm nguồn chân lý, chỉ áp thêm token, layout rule và permission messaging.

### 5. Test cases bắt buộc

#### Shell và điều hướng

- Sidebar mở/đóng đúng ở mobile, tablet, desktop.
- Sidebar chỉ hiển thị module đúng với role; đổi role phải đổi menu visibility và deep-link behavior tương ứng.
- Focus order đúng khi mở drawer, modal, dialog.
- Đóng overlay trả focus về trigger.
- `UnsavedChangesGuard` chặn khi rời editor đang dirty.
- Login card focus đúng field đầu tiên và lỗi auth đọc được bằng screen reader.
- 401 và 403 đi tới đúng screen trạng thái.
- Song Thanh sidebar mở đúng page singleton `Cấu hình website` và page live-data `Menu điều hướng`.
- Route bị chặn bởi role phải render `AccessDeniedState`, không chỉ ẩn menu.

#### Login

- Đăng nhập sai không làm mất `identifier` đã nhập.
- `session-expired` và `invalid credential` dùng hai message khác nhau.
- `network error` không reset form và cho phép submit lại.
- `returnTo` không hợp lệ hoặc không đủ quyền phải fallback về `Dashboard`.
- Đăng nhập thành công nhưng route đích bị chặn phải hiện `AccessDeniedState`, không tạo vòng redirect lỗi.

#### User & permission

- Chỉ `Giám đốc` vào được surface `Users / Roles / Permissions`.
- Đổi role luôn có dialog xác nhận và hiển thị đúng user đích.
- Reset password và khóa tài khoản là hai flow tách biệt, không dùng chung modal mơ hồ.
- `PermissionMatrix` nhóm đúng custom actions `service`, `project`, `import`.
- Khi runtime mất custom action `admin::song-thanh.*`, `PermissionGuardBanner` phải hiện rõ.
- User hiện tại phải có marker nhận biết để tránh thao tác nhầm lên chính mình.

#### Permission-aware UI

- Action không có quyền phải bị ẩn khỏi toolbar và row menu, không chỉ disabled.
- Action có quyền nhưng bị chặn bởi workflow phải disabled và có helper text.
- Page có quyền xem nhưng không có quyền sửa phải render read-only ổn định, không vỡ layout.
- Field ẩn do quyền không được lộ qua DOM control disabled nhìn thấy được.
- Dashboard không hiển thị shortcut dẫn tới màn chắc chắn bị chặn.

#### List view

- Loading skeleton giữ layout ổn định.
- Empty state và no-search-result state khác nhau.
- Filter, search, pagination được giữ khi quay về list.
- Bảng vẫn đọc được ở `1280px` và `1440px`.

#### Product group flagship

- 7 tab hiển thị đúng cấu trúc spec.
- Thêm biến thể bằng modal.
- Báo lỗi trùng `sku`, `external_code`, `model_code`.
- Chuyển `public_price_mode` đổi đúng UI của `public_price_amount`.
- Thêm nhóm thông số và dòng thông số không làm mất dirty state.
- Gắn tài liệu, đổi `is_public`, archive/restore đúng flow.

#### Contact / quote

- Thêm ghi chú nội bộ.
- Đổi trạng thái xử lý `new -> in_progress -> done`.
- Xử lý `spam` và `invalid`.
- Sao chép nhanh số điện thoại, email, địa chỉ.

#### Menu / file

- Kéo thả menu có fallback keyboard.
- Menu item `group` không yêu cầu target.
- File preview đúng loại tệp.
- File đang có usage không cho thao tác phá hủy trái quy tắc.

#### Accessibility

- Contrast AA cho text, chip, button.
- `aria-describedby` hoạt động với lỗi form.
- Dialog có role đúng.
- Table header đọc được với screen reader.
- `PermissionMatrix` đọc được theo hàng/cột và không phụ thuộc màu.
- `PermissionMatrix` phải phản ánh đúng role thật của Strapi, không để UI matrix và action gating lệch nhau.

### 6. Contract Gap Closure Plan

#### 6.1. Repo re-check snapshot

- `cms/src/index.ts` là seam thật để đăng ký foundation service, admin integration service, admin routes và permission actions. Mọi domain mới muốn lên `code-backed` phải đi qua seam này, không tạo một backend bootstrap song song.
- Pattern backend admin đã được chứng minh trong repo là `cms/src/<domain>-admin-integration/{service,controller,routes}.ts`.
- `service`, `project`, `import` là 3 mẫu triển khai đầy đủ nhất hiện có. `import` còn cho thấy một domain có thể có helper file riêng (`identifier-fallback.ts`, `workbook.ts`) nhưng outer contract vẫn đi qua `service/controller/routes`.
- `product-category`, `brand`, `product-group`, `product-variant`, `technical-document` đã có foundation service nội bộ trong `cms/src`; `file-foundation` đã được bọc thêm bằng `file-admin-integration` code-backed.
- `menu` và `menu_item` hiện đã có `cms/src/menu/*` và `cms/src/menu-admin-integration/*` code-backed. `page_content` hiện đã có `cms/src/page-content/*` và `cms/src/page-content-admin-integration/*` code-backed. `banner` hiện đã có `cms/src/banner/*` và `cms/src/banner-admin-integration/*` code-backed. `redirect_rule` hiện đã có `cms/src/redirect-rule/*` và `cms/src/redirect-admin-integration/*` code-backed. `audit_log` hiện đã có `cms/src/audit-log/*` và `cms/src/audit-log-admin-integration/*` code-backed read-only. `company_info` và `company_social_link` hiện đã có foundation `website-settings` và `website-settings-admin-integration`.
- `dashboard` chưa có backend aggregate service hoặc route riêng trong repo; hiện mới có spec UI.
- Repo có một chi tiết cần khóa theo mã nguồn thật: `cms/src/import-admin-integration/routes.ts` đăng ký action `admin::song-thanh.import.taxonomy-bootstrap`. Bất kỳ plan hardening RBAC nào cũng phải tính action này, không chỉ `read/intake/resolve/review-transition/apply`.

#### 6.2. Nhóm gap sau khi rà lại repo

| Nhóm gap | Module | Tín hiệu repo hiện tại | Việc phải làm để đủ |
| --- | --- | --- | --- |
| `Schema-only -> foundation + admin contract` | none currently in this slice | `audit_log` đã được promote trong slice read-only audit viewer | Không còn schema-only gap cho Audit Log; Dashboard aggregate vẫn làm sau |
| `Foundation -> admin contract` | none in current product/document group | `technical_document` đã được promote trong slice admin live-data metadata | Các child product image/spec slices vẫn tách riêng, không gộp vào document slice |
| `Completed code-backed` | `category`, `brand`, `product_group`, `variant_registry`, `technical_document`, `contact`, `quote`, `file_manager`, `menu_manager`, `page_content`, `banner`, `redirect_manager`, `audit_log` | Category/brand/product_group/product_variant/technical_document/contact/quote/menu/page_content/banner/redirect_manager/audit_log có admin integration + UI live-data; `file-foundation/service.ts` đã có list/detail/usage/create metadata/archive/restore và `file-admin-integration` đã expose route admin thật | Category/brand/product_group/product_variant/technical_document/contact/quote/menu/page_content/banner/redirect_manager/audit_log đã sẵn sàng vận hành trong plugin ở scope đã chốt; file_manager đã có live-data UI trong metadata scope |
| `Aggregate-last` | `dashboard` | Chỉ có spec UI, không có backend aggregate | Chỉ làm sau khi các nguồn dữ liệu chính đã có route thật |
| `Already code-backed` | `service`, `project`, `import_workspace` | Đã có admin integration hoàn chỉnh | Dùng làm template cho domain mới, không cần thiết kế lại pattern |

#### 6.3. Module-by-module closure matrix

| Module | Repo state sau khi rà lại | Minimum backend slice để đủ production-safe | Seam cần thêm hoặc chạm vào | Promotion target |
| --- | --- | --- | --- | --- |
| `website_settings` | Có `cms/src/website-settings/*` và `cms/src/website-settings-admin-integration/*` | 1. Singleton read/update `company_info`.<br>2. Child collection read/create/update/archive/restore cho `company_social_link`.<br>3. Validation email, singleton active row, file FK và social URL chạy ở server.<br>4. UI live-data đã gắn vào Song Thanh shell. | Đã đăng ký routes + permission actions ở [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts); API contract đã cập nhật. | `code-backed` |
| `menu_manager` | Có foundation `cms/src/menu/*`, admin integration `cms/src/menu-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | 1. List menu.<br>2. Read tree của một menu.<br>3. Create/update/archive/restore menu.<br>4. Create/update/archive/restore item.<br>5. Reorder/change-parent qua route thật.<br>6. Server chặn self-parent, loop và archive item khi còn active child. | Đã đăng ký routes + permission actions ở [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts); API contract đã cập nhật. | `code-backed` |
| `page_content` | Có foundation `cms/src/page-content/*`, admin integration `cms/src/page-content-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | 1. List/detail.<br>2. Create/update.<br>3. Archive/restore.<br>4. Server validation cho `slug`, `review_status`, `publish_status`, file refs.<br>5. Response shape ổn định cho editor. | Đã đăng ký routes + permission actions ở [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts); API contract đã cập nhật. | `code-backed` |
| `banner` | Có foundation `cms/src/banner/*`, admin integration `cms/src/banner-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | 1. List/detail.<br>2. Create/update.<br>3. Archive/restore.<br>4. Server validation cho `position`, `title`, `image_file_id`, `link_type/link_target`, `status`.<br>5. Response shape ổn định cho manager/editor. | Đã đăng ký routes + permission actions ở [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts); API contract đã cập nhật. | `code-backed` |
| `category` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/product-category/service.ts), admin integration `cms/src/product-category-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | Đã có list/detail read model, create/update, archive/restore, slug/parent/loop/dependency guard. Tree response chuyên biệt chưa mở vì UI hiện dùng list + parent lookup theo contract. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). | `code-backed` |
| `brand` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/brand/service.ts), admin integration `cms/src/brand-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | Đã có list/detail read model, create/update, archive/restore, slug/logo/dependency guard; file-usage side effect cho logo vẫn đi qua foundation. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). | `code-backed` |
| `file_manager` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/file-foundation/service.ts) và admin integration `cms/src/file-admin-integration/{service,controller,routes}.ts` | 1. Foundation read model: list file, detail file, list usage, usage detail, restore metadata.<br>2. Upload/intake contract chỉ tạo metadata mới, không upload binary.<br>3. Admin routes list/detail/usage/create metadata/archive/restore đã đăng ký.<br>4. Server chặn archive khi file còn active usage. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). | `code-backed` |
| `contact` | Đã có foundation `contact-request`, admin integration, route và action UID trong `cms/src`; bám schema `contact_request` + `contact_internal_note` | 1. List/detail cho `contact_request`.<br>2. Mutation `status`.<br>3. Mutation `assigned_to`.<br>4. Create `contact_internal_note`.<br>5. Không có create route từ admin, vì record gốc đi từ public site.<br>6. Giữ dữ liệu khách gốc ở chế độ read-only. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts), UI `ContactWorkbenchPage.tsx` đọc live data. | `code-backed` |
| `quote` | Có foundation `quote-request`, admin integration, route và action UID trong `cms/src`; bám schema `quote_request`, `quote_item`, `quote_internal_note` | 1. List/detail cho `quote_request`.<br>2. Detail trả `quote_item` read-only.<br>3. Mutation `status`.<br>4. Mutation `assigned_to`.<br>5. Create `quote_internal_note`.<br>6. Không mở admin edit cho `quote_item` trong first slice. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts), UI `QuoteWorkbenchPage.tsx` đọc live data. | `code-backed` |
| `product_group` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/product-group/service.ts), admin integration `cms/src/product-group-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data parent đã wire. Child foundations vẫn có rải rác cho ảnh, spec, tag, document, variant. | 1. Parent slice đã chốt `product_group` list/detail/create/update/archive/restore.<br>2. Không dồn toàn bộ 7 tab vào một mega-payload.<br>3. Sau parent contract ổn định mới expose child slices: image, shared spec, technical document, variant summary. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). Child slices chưa đăng ký route trong task này. | `code-backed` cho parent; child tabs vẫn `foundation-only` |
| `variant_registry` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/product-variant/service.ts), admin integration `cms/src/product-variant-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. Foundations child cho spec/attribute vẫn chưa expose route trong slice này. | 1. Variant slice đã chốt list/detail/create/update/archive/restore cho `product_variant`.<br>2. Server validation khóa `sku`, `external_code`, `model_code`, `public_price_mode`, `public_price_amount`.<br>3. Child attribute/spec route chỉ thêm sau khi variant row contract ổn định. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). Child attribute/spec routes chưa đăng ký trong task này. | `code-backed` |
| `technical_document` | Có foundation [service.ts](/abs/path/D:/WebSongThanh/cms/src/technical-document/service.ts), admin integration `cms/src/technical-document-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | 1. Slice hiện tại chốt list/detail/create/update/archive/restore cho metadata `technical_document`.<br>2. Response shape đủ cho standalone screen; tab tài liệu trong full ProductGroupEditor vẫn là future scope.<br>3. File usage trace được giữ ở server qua foundation service. | Đã đăng ký route + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). Không thêm binary upload/download URL/file picker trong slice này. | `code-backed` |
| `redirect_manager` | Có foundation `cms/src/redirect-rule/*`, admin integration `cms/src/redirect-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data đã wire. | 1. List/detail/create/update/archive/restore.<br>2. Server validation `from_path`, `to_path`, `redirect_type`, `status`, duplicate `from_path`, self redirect và redirect loop.<br>3. Không có relation layer, public router, analytics, crawler, regex/wildcard hoặc Nginx/Cloudflare sync. | Đã đăng ký routes + permission actions trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts). | `code-backed` |
| `audit_log` | Có foundation `cms/src/audit-log/*`, admin integration `cms/src/audit-log-admin-integration/{service,controller,routes}.ts`, route/action UID đã đăng ký và UI live-data read-only đã wire. | 1. Read-only list/detail.<br>2. Filter theo `entity_type`, `entity_id`, `actor_id`, `action`, date range.<br>3. Không tạo mutation/export/replay/rollback route cho audit log. | Đã đăng ký routes + permission action `admin::song-thanh.audit-log.read` trong [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts); API contract đã cập nhật. | `code-backed` |
| `dashboard` | Không có backend module trong `cms/src`; chỉ có spec screen | 1. Không làm đầu tiên.<br>2. Chỉ tạo aggregate read-only service sau khi `contact`, `quote`, `product_group`, `import`, `audit_log` đã có route thật.<br>3. Controller dashboard phải tổng hợp từ domain service/read model hiện hữu, không query ad hoc trực tiếp rồi biến thành contract khó bảo trì. | Tạo `dashboard-admin-integration` sau cùng; đăng ký routes và permission action riêng nếu cần. | `api-contract-pending -> code-backed` sau các nguồn dữ liệu |

#### 6.4. Thứ tự vertical slice nên làm theo repo hiện tại

| Slice | Làm gì | Vì sao làm ở bước này | Mở khóa cho màn nào |
| --- | --- | --- | --- |
| `0. Hardening seam hiện có` | Khóa lại pattern `*-admin-integration`, rà [cms/src/index.ts](/abs/path/D:/WebSongThanh/cms/src/index.ts), giữ `resetSuperAdminPermissions()`, bổ sung missing action inventory như `import.taxonomy-bootstrap` | Nếu seam đăng ký route và permission chưa ổn, mở thêm domain mới sẽ tiếp tục mất quyền sau restart | Toàn bộ các slice sau |
| `1. Category + brand` | Bọc 2 foundation hiện có thành admin route | Đây là dependency FK trực tiếp của `product_group`; ít phức tạp hơn product suite | `ProductGroupEditor`, filter product suite, import review |
| `2. File manager base` | Mở rộng `file-foundation` rồi expose admin routes list/detail/upload/archive/restore/usage | Logo, thumbnail, document, image picker và website settings đều cần file contract trước | `Website Settings`, `Page Content`, `Brand`, `ProductGroup`, `TechnicalDocument` |
| `3. Website settings + page content` | Dựng foundation mới rồi expose contract | Hai màn này có shape tương đối độc lập, giá trị nghiệp vụ cao, ít phụ thuộc vào product suite | `Dashboard` shortcut, website operations |
| `4. Contact + quote` | Dựng 2 workbench contract chỉ đọc + xử lý | Không phụ thuộc product suite sâu; giúp có dữ liệu sống cho sales flow sớm | `Dashboard`, sales workbench |
| `5. Menu` | Dựng tree contract + reorder | Phức tạp hơn settings/page vì có tree và drag-drop semantics | `Website` operations |
| `6. Product group + variant + technical document` | Nâng foundation hiện có lên admin contracts theo 2 bước parent rồi child | Đây là cụm khó nhất, phụ thuộc taxonomy + file + relation semantics; nên làm sau khi các dependency đã ổn | `ProductGroupEditor`, `VariantRegistry`, `DocumentManager`, relation pickers |
| `7. Redirect + audit` | Dựng read/write redirect và read-only audit | Không chặn các flow content chính; có thể đi sau khi vận hành cơ bản đã có | Ops/admin support |
| `8. Dashboard aggregate` | Tạo read-only aggregate contract | Dashboard chỉ đủ giá trị khi source contracts đã ổn định | `Dashboard` live data production-safe |

#### 6.5. Definition of done để một module được đổi sang `code-backed`

| Điều kiện | Bằng chứng phải có trong repo |
| --- | --- |
| Foundation hợp lệ | Có service module thật trong `cms/src/<domain>/service.ts` hoặc module tương đương, bám schema hiện tại |
| Admin integration hợp lệ | Có `cms/src/<domain>-admin-integration/service.ts`, `controller.ts`, `routes.ts` |
| Route đã đăng ký thật | `cms/src/index.ts` gọi `register<Domain>AdminIntegrationRoutes(strapi)` |
| Permission đã đăng ký thật | `cms/src/index.ts` gọi `register<Domain>AdminIntegrationPermissionActions(strapi)` và bootstrap vẫn re-sync `super-admin` |
| Contract đã được chốt | [docs/api-contract.md](/abs/path/D:/WebSongThanh/docs/api-contract.md) có route inventory, request shape, response shape, error mapping |
| Error semantics đủ dùng | Có ít nhất đường kiểm thử hoặc xác minh cho `200`, `400`, `403`, `404`, và `409` nếu domain có conflict logic |
| Frontend có thể nối live | Module đó không còn dùng `NotImplementedContractError` trong request layer và handoff row không còn `none confirmed in repo` |

### 7. Phần intentionally not covered

- Thiết kế visual cực sâu cho workspace import review/apply, redirect manager và audit log; tài liệu này chỉ khóa inventory, state và permission level để tránh mù phạm vi.
- Auth flow ngoài Strapi.
- Public redirect execution, redirect analytics, redirect crawler/test engine, audit log export/replay/rollback, user/role manager tùy biến riêng ngoài Strapi.
- Dark mode.

### 8. Tiêu chí nghiệm thu tài liệu handoff

Tài liệu này được xem là đủ cho AI coding agent hoặc frontend developer khi:
- có thể dựng được shared shell mà không phải tự quyết lại layout system
- có thể dựng `service/project` list-detail-editor từ contract hiện có
- có thể dựng đầy đủ `ProductGroupEditor` về mặt UI và state ngay cả khi contract còn pending
- có quy tắc rõ cho loading, empty, error, destructive actions và accessibility
- không cần tự suy diễn lại màu, spacing, typography hoặc workflow semantics
