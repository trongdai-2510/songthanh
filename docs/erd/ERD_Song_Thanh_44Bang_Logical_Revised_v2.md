# ĐẶC TẢ ERD WEBSITE SONG THANH – BẢN ĐIỀU CHỈNH

*Mức thiết kế dữ liệu (Logical Design) – chưa phải Physical Schema / SQL*

Tài liệu này chốt danh sách thực thể, vai trò của từng bảng, khóa chính, khóa ngoại chính và các quan hệ dữ liệu ở mức logic. Bản điều chỉnh này đã cập nhật theo 2 quyết định mới: (1) phần đăng nhập / vai trò nội bộ do Strapi quản lý; (2) biến thể sản phẩm có thể có bộ thông số kỹ thuật riêng.

# A. Nhóm nội dung / website (12 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 1 | `company_info` | Lưu thông tin doanh nghiệp dùng chung cho toàn website: tên hiển thị, tên pháp lý, hotline, email, địa chỉ, logo, favicon, giờ làm việc. | id | logo_file_id, favicon_file_id, created_by |

| 2 | `company_social_link` | Lưu các kênh mạng xã hội hoặc liên kết ngoài chính thức của công ty. | id | company_info_id |

| 3 | `menu` | Định nghĩa menu chính theo từng vị trí hiển thị như header, footer hoặc mobile. | id | - |

| 4 | `menu_item` | Lưu từng mục trong menu; hỗ trợ cấu trúc cha – con để làm menu nhiều tầng. | id | menu_id, parent_id (self) |

| 5 | `page_content` | Quản lý các trang nội dung tĩnh hoặc bán tĩnh như giới thiệu, chính sách, năng lực công ty. | id | featured_image_file_id, seo_og_image_file_id, created_by, updated_by, approved_by |

| 6 | `banner` | Quản lý banner hiển thị theo vị trí trên website công khai. | id | image_file_id |

| 7 | `service` | Quản lý dịch vụ hoặc giải pháp mà công ty cung cấp. | id | image_file_id, created_by, updated_by, approved_by |

| 8 | `project` | Quản lý dự án / công trình đã thực hiện. | id | image_file_id, created_by, updated_by, approved_by |

| 9 | `project_gallery` | Lưu nhiều hình ảnh cho một dự án để làm gallery dự án. | id | project_id, file_id |

| 10 | `partner` | Quản lý đối tác, thương hiệu đối tác hoặc đơn vị liên kết. | id | logo_file_id |

| 11 | `certificate` | Quản lý chứng chỉ, năng lực, giấy tờ chứng minh uy tín doanh nghiệp. | id | file_id, image_file_id |

| 12 | `redirect_rule` | Lưu các quy tắc chuyển hướng URL để giữ SEO và tránh gãy liên kết khi đổi đường dẫn. | id | created_by |

# B. Nhóm sản phẩm (16 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 13 | `product_category` | Danh mục sản phẩm theo cấu trúc cây cha – con. | id | parent_id (self), icon_file_id |

| 14 | `brand` | Thương hiệu của sản phẩm. | id | logo_file_id |

| 15 | `product_group` | Nhóm sản phẩm gốc – đây là đơn vị hiển thị chính trên website công khai. | id | category_id, brand_id, thumbnail_file_id, seo_og_image_file_id, created_by, updated_by, approved_by |

| 16 | `product_variant` | Biến thể / model cụ thể nằm trong một product_group. | id | product_group_id |

| 17 | `variant_attribute` | Lưu thuộc tính linh hoạt riêng của từng biến thể theo kiểu tên – giá trị. | id | product_variant_id |

| 18 | `spec_group` | Nhóm thông số kỹ thuật dùng chung ở mức product_group. | id | product_group_id |

| 19 | `product_spec` | Từng dòng thông số kỹ thuật dùng chung ở mức product_group. | id | spec_group_id |

| 20 | `variant_spec_group` | Nhóm thông số kỹ thuật riêng ở mức product_variant. | id | product_variant_id |

| 21 | `variant_spec` | Từng dòng thông số kỹ thuật riêng của product_variant. | id | variant_spec_group_id |

| 21A | `product_highlight_spec` | Danh sách thông số nổi bật đã được admin curate để hiển thị nhanh trên public PDP, ở cấp product_group hoặc product_variant. | id | product_group_id, product_variant_id |

| 22 | `technical_document` | Tài liệu kỹ thuật gắn với nhóm sản phẩm, ví dụ datasheet, manual, catalogue. | id | product_group_id, file_id |

| 23 | `product_image` | Hình ảnh sản phẩm gắn với nhóm sản phẩm. | id | product_group_id, file_id |

| 24 | `tag` | Danh mục tag để gắn nhãn linh hoạt cho nhóm sản phẩm. | id | - |

| 25 | `product_group_tag` | Bảng nối giữa nhóm sản phẩm và tag. | product_group_id + tag_id | product_group_id, tag_id |

| 26 | `project_product_group` | Bảng liên kết dự án với các nhóm sản phẩm liên quan. | project_id + product_group_id | project_id, product_group_id |

| 27 | `service_product_group` | Bảng liên kết dịch vụ / giải pháp với các nhóm sản phẩm liên quan. | service_id + product_group_id | service_id, product_group_id |

# C. Nhóm khách gửi vào / lead (5 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 28 | `contact_request` | Lưu liên hệ gửi từ website: họ tên, điện thoại, email, nội dung, trạng thái xử lý. | id | assigned_to |

| 29 | `contact_internal_note` | Ghi chú nội bộ phát sinh trong quá trình xử lý một contact_request. | id | contact_id, added_by |

| 30 | `quote_request` | Lưu yêu cầu báo giá gửi từ website. | id | assigned_to |

| 31 | `quote_item` | Lưu các sản phẩm / biến thể mà khách quan tâm trong một yêu cầu báo giá. | id | quote_request_id, product_group_id, product_variant_id |

| 32 | `quote_internal_note` | Ghi chú nội bộ phát sinh trong quá trình xử lý một quote_request. | id | quote_id, added_by |

# D. Nhóm quản trị / audit (2 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 33 | permission | Danh mục quyền nghiệp vụ của hệ thống, dùng để chuẩn hóa các quyền cần map sang Strapi.<br><br>**Thuộc tính chính:** `id`, `code`, `name`, `description`, `created_at`, `updated_at`<br><br>**Ý nghĩa từng field:**<br>• `id`: khóa chính<br>• `code`: mã quyền duy nhất, dùng để định danh và map sang Strapi. Ví dụ: `content.view`, `content.update`, `product.publish`, `quote.assign`, `import.approve`<br>• `name`: tên quyền để người đọc dễ hiểu. Ví dụ: "Duyệt sản phẩm", "Phân công báo giá"<br>• `description`: mô tả rõ quyền đó cho phép làm gì trong nghiệp vụ<br>• `created_at`, `updated_at`: hỗ trợ quản lý danh mục quyền về sau | id | - |
| 34 | audit_log | Nhật ký thay đổi dùng để truy vết thao tác trên các thực thể quan trọng. | id | actor_id (logic user do Strapi quản lý) |

# E. Nhóm import dữ liệu (8 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 35 | `import_batch` | Đại diện cho một lô nhập dữ liệu từ file nguồn. | id | source_file_id, uploaded_by |

| 36 | `raw_data` | Lưu từng dòng dữ liệu gốc từ file import trước khi chuẩn hóa. | id | import_batch_id |

| 37 | `pending_product_group` | Bản ghi nhóm sản phẩm ở trạng thái chờ duyệt trong luồng import. | id | import_batch_id, conflict_id, mapped_official_id |

| 38 | `pending_variant` | Bản ghi biến thể ở trạng thái chờ duyệt trong luồng import. | id | import_batch_id, pending_product_group_id, conflict_id, mapped_official_id |

| 39 | `data_conflict` | Lưu các xung đột dữ liệu phát hiện trong quá trình import. | id | import_batch_id |

| 40 | `conflict_resolution` | Lưu quyết định xử lý cho từng data_conflict. | id | conflict_id, resolved_by |

| 41 | `import_mapping` | Ánh xạ giữa external_code từ nguồn ngoài với bản ghi chính thức trong hệ thống. | id | import_batch_id |

| 42 | `import_error_log` | Lưu log lỗi chi tiết phát sinh trong quá trình import. | id | import_batch_id, raw_data_id |

# F. Nhóm file (2 bảng)

| **STT** | **Bảng** | **Vai trò trong hệ thống** | **PK** | **FK chính** |
|---|---|---|---|---|
| 43 | `file_metadata` | Metadata của tất cả file/ảnh/tài liệu dùng trong hệ thống. | id | upload_by |

| 44 | `file_usage` | Theo dõi một file đang được dùng bởi thực thể nào và ở field nào. | id | file_id |

# 2. Quan hệ dữ liệu chính

**2.1. Quan hệ trong nhóm nội dung**

-   company_info 1:N company_social_link

-   menu 1:N menu_item

-   menu_item 1:N menu_item (cha – con)

-   project 1:N project_gallery

**2.2. Quan hệ trong nhóm sản phẩm**

-   product_category 1:N product_category (cha – con)

-   product_category 1:N product_group

-   brand 1:N product_group

-   product_group 1:N product_variant

-   product_variant 1:N variant_attribute

-   product_group 1:N spec_group

-   spec_group 1:N product_spec

-   product_variant 1:N variant_spec_group

-   variant_spec_group 1:N variant_spec

-   product_group 1:N product_highlight_spec

-   product_variant 1:N product_highlight_spec (tùy chọn)

-   product_group 1:N technical_document

-   product_group 1:N product_image

-   product_group N:N tag (qua product_group_tag)

-   project N:N product_group (qua project_product_group)

-   service N:N product_group (qua service_product_group)

**2.3. Quan hệ trong nhóm lead**

-   contact_request 1:N contact_internal_note

-   quote_request 1:N quote_item

-   quote_request 1:N quote_internal_note

-   product_group 1:N quote_item

-   product_variant 1:N quote_item (tùy chọn)

**2.4. Quan hệ trong nhóm quản trị / audit**

-   permission là bảng logic mô tả quyền ở mức thiết kế

-   audit_log dùng actor_id để ghi nhận người thao tác; user nội bộ do Strapi quản lý

**2.5. Quan hệ trong nhóm import**

-   import_batch 1:N raw_data

-   import_batch 1:N pending_product_group

-   import_batch 1:N pending_variant

-   import_batch 1:N data_conflict

-   import_batch 1:N import_mapping

-   import_batch 1:N import_error_log

-   pending_product_group 1:N pending_variant

-   data_conflict 1:N conflict_resolution

**2.6. Quan hệ với nhóm file**

-   file_metadata 1:N file_usage

-   file_metadata 1:N nhiều bảng nội dung, sản phẩm và import

# 3. Ghi chú chốt

-   Đây là tài liệu ERD ở mức thiết kế dữ liệu (logical design).

-   Bản này chưa đi vào datatype, NOT NULL, UNIQUE, index, ON DELETE, trigger hay migration SQL.

-   Phần đăng nhập, vai trò quản trị và phân quyền thực tế được triển khai bằng Strapi; ERD này chỉ giữ bảng permission như một danh mục quyền nghiệp vụ ở mức logic, với các field: id, code, name, description, created_at, updated_at. Field code là định danh duy nhất dùng để map sang policy và action trong Strapi.

-   Phần thông số kỹ thuật hiện có hai tầng: spec chung ở mức product_group và spec riêng ở mức product_variant.

-   `product_highlight_spec` là lớp curated để chọn nhanh các thông số nổi bật cho public PDP; nó không thay thế dữ liệu spec gốc và có thể trace nguồn từ product_spec, variant_spec, variant_attribute hoặc nhập tay.

-   Bước tiếp theo nếu cần mới là physical schema / SQL chi tiết.
