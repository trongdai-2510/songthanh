# DATA DICTIONARY SONG THANH - 44 BẢNG
Mức mô tả cấu trúc dữ liệu chi tiết - phục vụ đối chiếu ERD logical và chuẩn bị đi sang schema
Tài liệu này bổ sung cho file ERD 44 bảng. Mỗi bảng gồm: vai trò, PK, FK chính và danh sách trường dữ liệu ở mức chi tiết để đội phát triển, CMS và database có cùng cách hiểu.
Lưu ý sử dụng: Đây chưa phải physical schema cuối cùng. Kiểu cột bên dưới là kiểu tham khảo tổng hợp từ bản schema draft hiện tại để giúp đọc hiểu tốt hơn; khi triển khai vẫn có thể điều chỉnh thêm NOT NULL, UNIQUE, index, ON DELETE và trigger theo quyết định kỹ thuật cuối.

## A. Nhóm nội dung / website

### 1. company_info
**Vai trò: Lưu thông tin doanh nghiệp dùng chung cho toàn website: tên hiển thị, tên pháp lý, hotline, email, địa chỉ, logo, favicon, giờ làm việc.**
- **PK: id    \|    FK chính: logo_file_id, favicon_file_id, created_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | BOOLEAN | Khóa chính định danh duy nhất của bản ghi. |
| display_name | VARCHAR(255) | Tên hiển thị chính trên website. |
| legal_name | VARCHAR(255) | Tên pháp lý hoặc tên đầy đủ theo hồ sơ doanh nghiệp. |
| hotline | VARCHAR(32) | Số hotline chính của doanh nghiệp. |
| email | VARCHAR(128) | Địa chỉ email liên hệ. |
| address | TEXT | Địa chỉ liên hệ hoặc địa chỉ cần hiển thị/cung cấp báo giá. |
| map_embed_code | TEXT | Mã nhúng bản đồ dùng trên trang liên hệ. |
| working_hours_from | TIME | Giờ bắt đầu làm việc. |
| working_hours_to | TIME | Giờ kết thúc làm việc. |
| logo_file_id | UUID | File logo tham chiếu từ kho file. |
| favicon_file_id | UUID | File favicon tham chiếu từ kho file. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 2. company_social_link
**Vai trò: Lưu các kênh mạng xã hội hoặc liên kết ngoài chính thức của công ty.**
- **PK: id    \|    FK chính: company_info_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| company_info_id | BOOLEAN | Thông tin công ty cha mà liên kết này trực thuộc. |
| platform | VARCHAR(32) | Nền tảng mạng xã hội hoặc loại kênh liên kết. |
| label | VARCHAR(64) | Nhãn hiển thị ngắn gọn. |
| url | TEXT | Đường dẫn liên kết đầy đủ. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 3. menu
**Vai trò: Định nghĩa menu chính theo từng vị trí hiển thị như header, footer hoặc mobile.**
- **PK: id    \|    FK chính: -**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(128) | Tên hiển thị của bản ghi. |
| position | VARCHAR(32) | Vị trí hiển thị trong giao diện hoặc bố cục. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 4. menu_item
**Vai trò: Lưu từng mục trong menu; hỗ trợ cấu trúc cha – con để làm menu nhiều tầng.**
- **PK: id    \|    FK chính: menu_id, parent_id (self)**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| menu_id | UUID | Menu cha mà mục menu này trực thuộc. |
| parent_id | UUID | Bản ghi cha trong cấu trúc cây. |
| title | VARCHAR(128) | Tiêu đề hiển thị. |
| link_type | VARCHAR(16) | Loại liên kết: nội bộ, ngoài hoặc neo trang. |
| link_target | TEXT | Đích liên kết hoặc đường dẫn đích. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 5.1 news_category
**Vai trò: Phân loại bài tin tức hiển thị trên `/tin-tuc` và trong editor trang nội dung.**
- **PK: id    \|    FK chính: none**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(100) | Tên chuyên mục hiển thị. |
| slug | VARCHAR(100) | Đường dẫn thân thiện URL cho chuyên mục tin. |
| sort_order | INTEGER | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Thời điểm lưu trữ / ngừng sử dụng bản ghi. |


### 5. page_content
**Vai trò: Quản lý các trang nội dung tĩnh hoặc bán tĩnh như giới thiệu, chính sách, năng lực công ty.**
- **PK: id    \|    FK chính: news_category_id, featured_image_file_id, seo_og_image_file_id, created_by, updated_by, approved_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| title | VARCHAR(255) | Tiêu đề hiển thị. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| content_type | VARCHAR(20) | Phân loại nội dung: `page` cho trang tĩnh, `news` cho bài tin tức hiển thị ở `/tin-tuc`. |
| excerpt | TEXT | Đoạn trích ngắn dùng để tóm tắt nội dung. |
| content_html | TEXT | Nội dung HTML hoặc rich text đã biên tập. |
| news_category_id | UUID | Chuyên mục tin tức áp dụng cho bài viết `content_type = news`. |
| featured_image_file_id | UUID | Ảnh đại diện của nội dung. |
| review_status | VARCHAR(16) | Trạng thái duyệt trước khi được phép công khai. |
| publish_status | VARCHAR(16) | Trạng thái xuất bản trên website công khai. |
| seo_title | VARCHAR(255) | Tiêu đề SEO của trang hoặc bản ghi. |
| seo_description | VARCHAR(512) | Mô tả SEO dùng cho thẻ meta. |
| seo_og_image_file_id | UUID | Ảnh dùng cho Open Graph / chia sẻ mạng xã hội. |
| published_at | TIMESTAMPTZ | Thời điểm bản ghi được xuất bản. |
| is_featured | BOOLEAN | Đánh dấu bài viết nổi bật trên danh sách tin tức. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| updated_by | INTEGER | Người cập nhật bản ghi gần nhất; user nội bộ do Strapi quản lý. |
| approved_by | INTEGER | Người duyệt bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Thời điểm xóa mềm hoặc ngừng sử dụng bản ghi. |


### 6. banner
**Vai trò: Quản lý banner hiển thị theo vị trí trên website công khai.**
- **PK: id    \|    FK chính: image_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| position | VARCHAR(32) | Vị trí hiển thị trong giao diện hoặc bố cục. |
| title | VARCHAR(255) | Tiêu đề hiển thị. |
| description | VARCHAR(500) | Mô tả ngắn hiển thị dưới tiêu đề banner trên website công khai. |
| content_position | VARCHAR(16) | Căn ngang nội dung banner: `left`, `center`, hoặc `right`. |
| title_size | VARCHAR(10) | Cỡ chữ tiêu đề banner: `small`, `medium`, hoặc `large`. |
| title_color | VARCHAR(7) | Màu chữ tiêu đề dạng mã hex `#rrggbb`. |
| description_color | VARCHAR(7) | Màu chữ mô tả dạng mã hex `#rrggbb`. |
| image_file_id | UUID | File ảnh chính tham chiếu từ kho file. |
| image_mobile_file_id | UUID | File ảnh riêng cho thiết bị di động; nếu trống thì dùng ảnh chính. |
| link_type | VARCHAR(16) | Loại liên kết: nội bộ, ngoài hoặc neo trang. |
| link_target | TEXT | Đích liên kết hoặc đường dẫn đích. |
| cta_buttons | JSONB | Danh sách nút CTA đã cấu hình cho banner, tối đa 2 nút. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| notes | TEXT | Ghi chú nội bộ cho người quản trị, không hiển thị công khai. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 7. service
**Vai trò: Quản lý dịch vụ hoặc giải pháp mà công ty cung cấp.**
- **PK: id    \|    FK chính: image_file_id, created_by, updated_by, approved_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| title | VARCHAR(255) | Tiêu đề hiển thị. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| subtitle | VARCHAR(220) | Tagline ngắn hiển thị dưới tên dịch vụ trên trang danh sách và trang chi tiết. |
| description | TEXT | Mô tả tổng quát hoặc mô tả ngắn. |
| content_html | TEXT | Nội dung chi tiết của dịch vụ, dùng cho trang chi tiết public. |
| when_to_contact | TEXT | Nội dung giải thích khi nào khách hàng nên chọn hoặc liên hệ về dịch vụ này. |
| deliverables | JSONB | Mảng các kết quả khách hàng nhận được sau khi sử dụng dịch vụ. |
| typical_duration | VARCHAR(120) | Thời gian phản hồi hoặc thời gian xử lý điển hình, hiển thị dạng nhãn tự do. |
| sort_order | INTEGER | Thứ tự hiển thị thủ công trên website public; số nhỏ hơn hiển thị trước. |
| icon_key | VARCHAR(40) | Khóa biểu tượng để frontend map sang icon tĩnh, không phải file upload. |
| image_file_id | UUID | File ảnh chính tham chiếu từ kho file. |
| review_status | VARCHAR(16) | Trạng thái duyệt trước khi được phép công khai. |
| publish_status | VARCHAR(16) | Trạng thái xuất bản trên website công khai. |
| seo_title | VARCHAR(255) | Tiêu đề SEO tùy chỉnh cho trang chi tiết dịch vụ. |
| seo_description | VARCHAR(512) | Mô tả SEO tùy chỉnh cho trang chi tiết dịch vụ. |
| seo_og_image_file_id | UUID | Ảnh chia sẻ SEO của dịch vụ, tham chiếu kho file. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| updated_by | INTEGER | Người cập nhật bản ghi gần nhất; user nội bộ do Strapi quản lý. |
| approved_by | INTEGER | Người duyệt bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Thời điểm xóa mềm hoặc ngừng sử dụng bản ghi. |


### 8. project
**Vai trò: Quản lý dự án / công trình đã thực hiện.**
- **PK: id    \|    FK chính: image_file_id, created_by, updated_by, approved_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| title | VARCHAR(255) | Tiêu đề hiển thị. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| location | VARCHAR(255) | Địa điểm dự án / công trình. |
| project_year | SMALLINT | Năm thực hiện dự án. |
| description | TEXT | Mô tả tổng quát hoặc mô tả ngắn. |
| image_file_id | UUID | File ảnh chính tham chiếu từ kho file. |
| review_status | VARCHAR(16) | Trạng thái duyệt trước khi được phép công khai. |
| publish_status | VARCHAR(16) | Trạng thái xuất bản trên website công khai. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| updated_by | INTEGER | Người cập nhật bản ghi gần nhất; user nội bộ do Strapi quản lý. |
| approved_by | INTEGER | Người duyệt bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Thời điểm xóa mềm hoặc ngừng sử dụng bản ghi. |


### 9. project_gallery
**Vai trò: Lưu nhiều hình ảnh cho một dự án để làm gallery dự án.**
- **PK: id    \|    FK chính: project_id, file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| project_id | UUID | Dự án liên quan. |
| file_id | UUID | File tham chiếu từ kho file. |
| alt_text | VARCHAR(255) | Nội dung thay thế cho ảnh phục vụ SEO và accessibility. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị; không âm. |
| created_by | INTEGER | Người gắn ảnh vào gallery; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Thời điểm gỡ ảnh khỏi gallery bằng xóa mềm; không xóa file gốc. |


### 10. partner
**Vai trò: Quản lý đối tác, thương hiệu đối tác hoặc đơn vị liên kết.**
- **PK: id    \|    FK chính: logo_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(255) | Tên hiển thị của bản ghi. |
| logo_file_id | UUID | File logo tham chiếu từ kho file. |
| website_url | TEXT | Đường dẫn website của đối tác / thương hiệu. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 11. certificate
**Vai trò: Quản lý chứng chỉ, năng lực, giấy tờ chứng minh uy tín doanh nghiệp.**
- **PK: id    \|    FK chính: file_id, image_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| title | VARCHAR(255) | Tiêu đề hiển thị. |
| file_id | UUID | File tham chiếu từ kho file. |
| image_file_id | UUID | File ảnh chính tham chiếu từ kho file. |
| issued_date | DATE | Ngày cấp giấy tờ hoặc chứng chỉ. |
| expires_date | DATE | Ngày hết hiệu lực của chứng chỉ. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 12. redirect_rule
**Vai trò: Lưu các quy tắc chuyển hướng URL để giữ SEO và tránh gãy liên kết khi đổi đường dẫn.**
- **PK: id    \|    FK chính: created_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| from_path | TEXT | Đường dẫn cũ cần chuyển hướng. |
| to_path | TEXT | Đường dẫn đích sau chuyển hướng. |
| redirect_type | SMALLINT | Loại chuyển hướng HTTP, ví dụ 301 hoặc 302. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


## B. Nhóm sản phẩm

### 13. product_category
**Vai trò: Danh mục sản phẩm theo cấu trúc cây cha – con.**
- **PK: id    \|    FK chính: parent_id (self), icon_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(255) | Tên hiển thị của bản ghi. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| parent_id | UUID | Bản ghi cha trong cấu trúc cây. |
| description | TEXT | Mô tả tổng quát hoặc mô tả ngắn. |
| icon_file_id | UUID | File icon của danh mục. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 14. brand
**Vai trò: Thương hiệu của sản phẩm.**
- **PK: id    \|    FK chính: logo_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(255) | Tên hiển thị của bản ghi. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| logo_file_id | UUID | File logo tham chiếu từ kho file. |
| description | TEXT | Mô tả tổng quát hoặc mô tả ngắn. |
| website_url | TEXT | Đường dẫn website của đối tác / thương hiệu. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 15. product_group
**Vai trò: Nhóm sản phẩm gốc – đây là đơn vị hiển thị chính trên website công khai.**
- **PK: id    \|    FK chính: category_id, brand_id, thumbnail_file_id, seo_og_image_file_id, created_by, updated_by, approved_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(255) | Tên hiển thị của bản ghi. |
| slug | VARCHAR(255) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| category_id | UUID | Danh mục sản phẩm liên quan. |
| brand_id | UUID | Thương hiệu liên quan. |
| short_description | TEXT | Mô tả ngắn gọn của bản ghi. |
| detailed_description | TEXT | Mô tả chi tiết dùng cho nội dung dài. |
| thumbnail_file_id | UUID | Ảnh đại diện dạng thumbnail. |
| review_status | VARCHAR(16) | Trạng thái duyệt trước khi được phép công khai. |
| publish_status | VARCHAR(16) | Trạng thái xuất bản trên website công khai. |
| seo_title | VARCHAR(255) | Tiêu đề SEO của trang hoặc bản ghi. |
| seo_description | VARCHAR(512) | Mô tả SEO dùng cho thẻ meta. |
| seo_og_image_file_id | UUID | Ảnh dùng cho Open Graph / chia sẻ mạng xã hội. |
| created_by | INTEGER | Người tạo bản ghi; user nội bộ do Strapi quản lý. |
| updated_by | INTEGER | Người cập nhật bản ghi gần nhất; user nội bộ do Strapi quản lý. |
| approved_by | INTEGER | Người duyệt bản ghi; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| published_at | TIMESTAMPTZ | Thời điểm bản ghi được xuất bản. |
| deleted_at | TIMESTAMPTZ | Thời điểm xóa mềm hoặc ngừng sử dụng bản ghi. |


### 16. product_variant
**Vai trò: Biến thể / model cụ thể nằm trong một product_group.**
- **PK: id    \|    FK chính: product_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| external_code | VARCHAR(128) | Mã ngoài từ nguồn dữ liệu hoặc nhà cung cấp. |
| sku | VARCHAR(128) | Mã SKU nội bộ hoặc mã bán hàng. |
| model_code | VARCHAR(128) | Mã model của biến thể. |
| variant_name | VARCHAR(255) | Tên biến thể / model cụ thể. |
| detailed_description | TEXT | Mô tả chi tiết riêng cho biến thể / mã sản phẩm; nếu trống thì website dùng mô tả ở product_group. |
| public_price_mode | VARCHAR(32) | Chế độ giá công khai của biến thể: `public_price` hoặc `contact_for_quote`. |
| public_price_amount | INTEGER | Giá công khai của biến thể, chỉ dùng khi `public_price_mode = public_price`; phải là số nguyên dương và không vượt quá `2147483647`. |
| review_status | VARCHAR(16) | Trạng thái duyệt trước khi được phép công khai. |
| publish_status | VARCHAR(16) | Trạng thái xuất bản trên website công khai. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 17. variant_attribute
**Vai trò: Lưu thuộc tính linh hoạt riêng của từng biến thể theo kiểu tên – giá trị.**
- **PK: id    \|    FK chính: product_variant_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_variant_id | UUID | Biến thể sản phẩm liên quan. |
| attribute_name | VARCHAR(128) | Tên thuộc tính linh hoạt. |
| attribute_value | TEXT | Giá trị của thuộc tính linh hoạt. |
| display_order | SMALLINT | Thuộc tính nghiệp vụ của bảng. |


### 18. spec_group
**Vai trò: Nhóm thông số kỹ thuật dùng chung ở mức product_group.**
- **PK: id    \|    FK chính: product_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| group_name | VARCHAR(128) | Tên nhóm dùng để gom các thông số. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 19. product_spec
**Vai trò: Từng dòng thông số kỹ thuật dùng chung ở mức product_group.**
- **PK: id    \|    FK chính: spec_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| spec_group_id | UUID | Nhóm thông số cha của bản ghi thông số. |
| spec_name | VARCHAR(128) | Tên thông số kỹ thuật. |
| spec_value | TEXT | Giá trị của thông số kỹ thuật. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 20. variant_spec_group
**Vai trò: Nhóm thông số kỹ thuật riêng ở mức product_variant.**
- **PK: id    \|    FK chính: product_variant_id**
> Ghi chú: Hai bảng này được thêm để phản ánh trường hợp một biến thể có bộ thông số kỹ thuật riêng, không chỉ dùng spec chung của product_group.

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_variant_id | UUID | Biến thể sản phẩm liên quan. |
| group_name | VARCHAR(128) | Tên nhóm dùng để gom các thông số. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 21. variant_spec
**Vai trò: Từng dòng thông số kỹ thuật riêng của product_variant.**
- **PK: id    \|    FK chính: variant_spec_group_id**
> Ghi chú: Hai bảng này được thêm để phản ánh trường hợp một biến thể có bộ thông số kỹ thuật riêng, không chỉ dùng spec chung của product_group.

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| variant_spec_group_id | UUID | Nhóm thông số riêng của biến thể. |
| spec_name | VARCHAR(128) | Tên thông số kỹ thuật. |
| spec_value | TEXT | Giá trị của thông số kỹ thuật. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 21A. product_highlight_spec
**Vai trò: Danh sách thông số nổi bật đã được admin curate cho product_group hoặc product_variant.**
- **PK: id    \|    FK chính: product_group_id, product_variant_id**
> Ghi chú: Bảng này không thay thế `product_spec`, `variant_spec`, hay `variant_attribute`. Nó lưu bản hiển thị nhanh trên public PDP, có thể trace nguồn từ các bảng spec gốc hoặc nhập tay (`manual`).

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| product_variant_id | UUID, nullable | Biến thể sản phẩm nếu thông số nổi bật chỉ áp dụng cho một variant. Null nghĩa là thông số nổi bật cấp product_group. |
| source_type | VARCHAR(32) | Nguồn gợi ý: `product_spec`, `variant_spec`, `variant_attribute`, hoặc `manual`. |
| source_id | UUID, nullable | ID của dòng nguồn khi `source_type` khác `manual`; null khi admin nhập tay. |
| display_label | VARCHAR(128) | Nhãn hiển thị trên block thông số nổi bật. |
| display_value | TEXT | Giá trị hiển thị trên block thông số nổi bật. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_by | INTEGER | Admin tạo bản ghi nếu auth context cung cấp. |
| updated_by | INTEGER | Admin cập nhật bản ghi nếu auth context cung cấp. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Soft delete; bản ghi đã xóa mềm không hiển thị public. |


### 22. technical_document
**Vai trò: Tài liệu kỹ thuật gắn với nhóm sản phẩm, ví dụ datasheet, manual, catalogue.**
- **PK: id    \|    FK chính: product_group_id, file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| document_name | VARCHAR(255) | Tên tài liệu kỹ thuật. |
| document_type | VARCHAR(32) | Loại tài liệu kỹ thuật. |
| file_id | UUID | File tham chiếu từ kho file. |
| version | VARCHAR(32) | Phiên bản tài liệu hoặc phiên bản kỹ thuật. |
| is_public | BOOLEAN | Có công khai tài liệu trên website hay không. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 23. product_image
**Vai trò: Hình ảnh sản phẩm gắn với nhóm sản phẩm, có thể gắn riêng cho một biến thể cụ thể.**
- **PK: id    \|    FK chính: product_group_id, product_variant_id, file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| product_variant_id | UUID | Biến thể sản phẩm liên quan nếu ảnh chỉ dùng riêng cho một mã SP; để trống nếu ảnh dùng chung cho cả nhóm. |
| file_id | UUID | File tham chiếu từ kho file. |
| alt_text | VARCHAR(255) | Nội dung thay thế cho ảnh phục vụ SEO và accessibility. |
| sort_order | SMALLINT | Thứ tự sắp xếp hiển thị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 24. tag
**Vai trò: Danh mục tag để gắn nhãn linh hoạt cho nhóm sản phẩm.**
- **PK: id    \|    FK chính: -**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| name | VARCHAR(64) | Tên hiển thị của bản ghi. |
| slug | VARCHAR(64) | Đường dẫn thân thiện URL, dùng cho public route và SEO. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 25. product_group_tag
**Vai trò: Bảng nối giữa nhóm sản phẩm và tag.**
- **PK: product_group_id + tag_id    \|    FK chính: product_group_id, tag_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| tag_id | UUID | Tag liên quan. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 26. project_product_group
**Vai trò: Bảng liên kết dự án với các nhóm sản phẩm liên quan.**
- **PK: project_id + product_group_id    \|    FK chính: project_id, product_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| project_id | UUID | Dự án liên quan. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 27. service_product_group
**Vai trò: Bảng liên kết dịch vụ / giải pháp với các nhóm sản phẩm liên quan.**
- **PK: service_id + product_group_id    \|    FK chính: service_id, product_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| service_id | UUID | Dịch vụ / giải pháp liên quan. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


## C. Nhóm khách gửi vào / lead

### 28A. customer_profile
**Vai trò: Lưu hồ sơ khách hàng tổng hợp được tách riêng khỏi các bản ghi liên hệ / báo giá gửi vào.**
- **PK: id    \|    FK chính: không có**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của hồ sơ khách hàng. |
| full_name | VARCHAR(128) | Tên hiển thị chính của khách hàng trong admin. |
| phone | VARCHAR(32) | Số điện thoại liên hệ chính được gắn với hồ sơ. |
| email | VARCHAR(128) | Email liên hệ chính được gắn với hồ sơ. |
| company_name | VARCHAR(255) | Tên công ty / đơn vị của khách hàng nếu có. |
| created_at | TIMESTAMPTZ | Thời điểm tạo hồ sơ khách hàng. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật hồ sơ gần nhất. |
| deleted_at | TIMESTAMPTZ | Dấu lưu trữ mềm; có giá trị khi hồ sơ được archive. |

### 28. contact_request
**Vai trò: Lưu liên hệ gửi từ website: họ tên, điện thoại, email, nội dung, trạng thái xử lý.**
- **PK: id    \|    FK chính: customer_id, assigned_to**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| customer_id | UUID | Hồ sơ khách hàng tổng hợp liên kết từ contact này; cho phép lưu khách riêng khỏi work item gốc. |
| full_name | VARCHAR(128) | Họ tên người gửi hoặc người liên hệ. |
| phone | VARCHAR(32) | Số điện thoại liên hệ. |
| email | VARCHAR(128) | Địa chỉ email liên hệ. |
| company_name | VARCHAR(255) | Tên công ty của người gửi hoặc khách hàng. |
| message | TEXT | Nội dung tin nhắn hoặc yêu cầu gửi vào hệ thống. |
| source_page | TEXT | Trang nguồn mà người dùng gửi form từ đó. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| assigned_to | INTEGER | Người được phân công xử lý; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| ip_address | INET | Địa chỉ IP của người gửi hoặc người thao tác. |
| user_agent | TEXT | Chuỗi nhận diện trình duyệt hoặc thiết bị. |


### 29. contact_internal_note
**Vai trò: Ghi chú nội bộ phát sinh trong quá trình xử lý một contact_request.**
- **PK: id    \|    FK chính: contact_id, added_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| contact_id | UUID | Liên hệ liên quan tới ghi chú nội bộ. |
| note_text | TEXT | Nội dung ghi chú nội bộ. |
| added_by | INTEGER | Người thêm ghi chú; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 30. quote_request
**Vai trò: Lưu yêu cầu báo giá gửi từ website.**
- **PK: id    \|    FK chính: customer_id, assigned_to**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| customer_id | UUID | Hồ sơ khách hàng tổng hợp liên kết từ yêu cầu báo giá này. |
| full_name | VARCHAR(128) | Họ tên người gửi hoặc người liên hệ. |
| company_name | VARCHAR(255) | Tên công ty của người gửi hoặc khách hàng. |
| phone | VARCHAR(32) | Số điện thoại liên hệ. |
| email | VARCHAR(128) | Địa chỉ email liên hệ. |
| address | TEXT | Địa chỉ liên hệ hoặc địa chỉ cần hiển thị/cung cấp báo giá. |
| message | TEXT | Nội dung tin nhắn hoặc yêu cầu gửi vào hệ thống. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| assigned_to | INTEGER | Người được phân công xử lý; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| ip_address | INET | Địa chỉ IP của người gửi hoặc người thao tác. |


### 31. quote_item
**Vai trò: Lưu các sản phẩm / biến thể mà khách quan tâm trong một yêu cầu báo giá.**
- **PK: id    \|    FK chính: quote_request_id, product_group_id, product_variant_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| quote_request_id | UUID | Yêu cầu báo giá cha. |
| product_group_id | UUID | Nhóm sản phẩm gốc liên quan. |
| product_variant_id | UUID | Biến thể sản phẩm liên quan. |
| quantity | INTEGER | Số lượng quan tâm hoặc số lượng cần báo giá. |
| notes | TEXT | Ghi chú bổ sung. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 32. quote_internal_note
**Vai trò: Ghi chú nội bộ phát sinh trong quá trình xử lý một quote_request.**
- **PK: id    \|    FK chính: quote_id, added_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| quote_id | UUID | Yêu cầu báo giá liên quan tới ghi chú nội bộ. |
| note_text | TEXT | Nội dung ghi chú nội bộ. |
| added_by | INTEGER | Người thêm ghi chú; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


## D. Nhóm quản trị / audit

### 33. permission
**Vai trò: Danh mục quyền nghiệp vụ của hệ thống, dùng để chuẩn hóa các quyền cần map sang Strapi.**
- **PK: id    \|    FK chính: -**
> Ghi chú: Bảng này dùng như danh mục quyền nghiệp vụ ở mức logic để chuẩn hóa việc map sang Strapi; không phải hệ auth nội bộ độc lập.

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| code | VARCHAR(128) | Mã quyền duy nhất dùng để map sang Strapi hoặc policy. |
| name | VARCHAR(255) | Tên hiển thị của bản ghi. |
| description | TEXT | Mô tả tổng quát hoặc mô tả ngắn. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |


### 34. audit_log
**Vai trò: Nhật ký thay đổi dùng để truy vết thao tác trên các thực thể quan trọng.**
- **PK: id    \|    FK chính: actor_id (logic user do Strapi quản lý)**
> Ghi chú: Các trường liên quan tới người dùng nội bộ như actor_id là tham chiếu logic tới user do Strapi quản lý.

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| entity_type | VARCHAR(64) | Loại thực thể được ghi nhận hoặc bị tác động. |
| entity_id | TEXT | Định danh bản ghi đích trong thực thể tương ứng. |
| actor_id | INTEGER | Người thao tác được ghi trong audit log; logic user do Strapi quản lý. |
| action | VARCHAR(32) | Hành động được ghi nhận trong audit log. |
| old_value | JSONB | Giá trị cũ trước thay đổi. |
| new_value | JSONB | Giá trị mới sau thay đổi. |
| changed_fields | TEXT[] | Danh sách trường đã thay đổi. |
| ip_address | INET | Địa chỉ IP của người gửi hoặc người thao tác. |
| user_agent | TEXT | Chuỗi nhận diện trình duyệt hoặc thiết bị. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


## E. Nhóm import dữ liệu

### 35. import_batch
**Vai trò: Đại diện cho một lô nhập dữ liệu từ file nguồn; lô có thể dừng ở trạng thái xem trước để xác nhận mapping trước khi tạo dữ liệu tạm.**
- **PK: id    \|    FK chính: source_file_id, uploaded_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| batch_name | VARCHAR(255) | Tên nhận diện của lô import. |
| source_file_name | TEXT | Tên file nguồn được nhập. |
| source_file_id | UUID | File nguồn tham chiếu từ kho file. |
| uploaded_by | INTEGER | Người tải lô dữ liệu lên hệ thống; user nội bộ do Strapi quản lý. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| total_rows | INTEGER | Tổng số dòng trong lô import. |
| error_count | INTEGER | Tổng số lỗi phát hiện trong lô import. |
| conflict_count | INTEGER | Tổng số xung đột phát hiện trong lô import. |
| notes | TEXT | Ghi chú bổ sung. |
| selected_row_ranges | JSONB | Danh sách khoảng dòng được chọn từ workbook nguồn để tạo bản xem trước hoặc staging. |
| column_mapping | JSONB | Cấu hình ánh xạ cột workbook vào các vai trò dữ liệu nhập đã được xác nhận cho lô này; có thể đến từ gợi ý hệ thống, profile file quen đã nhận diện, hoặc lựa chọn tay của người dùng. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| validated_at | TIMESTAMPTZ | Thời điểm hoàn thành bước kiểm tra dữ liệu. |
| applied_at | TIMESTAMPTZ | Thời điểm áp dữ liệu vào bản ghi chính thức. |
| cancelled_at | TIMESTAMPTZ | Thời điểm hủy lô import. |


### 35A. import_mapping_profile
**Vai trò: Lưu cấu hình mapping đã được xác nhận để nhận diện lại các workbook cùng mẫu cột ở những lần import sau.**
- **PK: id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| profile_name | VARCHAR(160) | Tên dễ hiểu của cấu hình mapping đã lưu. |
| header_signature | VARCHAR(1000) | Chữ ký cột chuẩn hóa của workbook, dùng để nhận diện file quen. |
| normalized_headers | JSONB | Danh sách cột đã chuẩn hóa để đối chiếu khi nhận diện lại workbook. |
| mapping_config | JSONB | Cấu hình ánh xạ cột đã xác nhận: danh mục chính, danh mục con, nhóm sản phẩm, biến thể, thông số, thuộc tính, bỏ qua. |
| usage_count | INTEGER | Số lần cấu hình này đã được dùng lại khi import. |
| last_used_at | TIMESTAMPTZ | Thời điểm gần nhất cấu hình được áp cho một lô import. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| updated_at | TIMESTAMPTZ | Thời điểm cập nhật bản ghi gần nhất. |
| deleted_at | TIMESTAMPTZ | Đánh dấu soft delete nếu cấu hình không còn được dùng. |


### 36. raw_data
**Vai trò: Lưu từng dòng dữ liệu gốc từ file import trước khi chuẩn hóa.**
- **PK: id    \|    FK chính: import_batch_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| row_number | INTEGER | Số dòng tương ứng trong file nguồn. |
| external_code | VARCHAR(128) | Mã ngoài từ nguồn dữ liệu hoặc nhà cung cấp. |
| raw_content | JSONB | Nội dung gốc của dòng dữ liệu, thường ở dạng JSON. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 37. pending_product_group
**Vai trò: Bản ghi nhóm sản phẩm ở trạng thái chờ duyệt trong luồng import.**
- **PK: id    \|    FK chính: import_batch_id, conflict_id, mapped_official_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| external_code | VARCHAR(128) | Mã ngoài từ nguồn dữ liệu hoặc nhà cung cấp. |
| product_name | TEXT | Tên nhóm sản phẩm ở trạng thái chờ duyệt trong luồng import. |
| main_category_name | TEXT | Tên danh mục chính lấy từ file nguồn, dùng để xác định nhánh cấp trên trước khi map sang ID chính thức. |
| category_name | TEXT | Tên danh mục lấy từ file nguồn, chưa map sang ID chính thức. |
| brand_name | TEXT | Tên thương hiệu lấy từ file nguồn, chưa map sang ID chính thức. |
| short_description | TEXT | Mô tả ngắn gọn của bản ghi. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| conflict_id | UUID | Xung đột dữ liệu liên quan. |
| mapped_official_id | UUID | Bản ghi chính thức đã map tương ứng. |
| review_note | TEXT | Ghi chú của người duyệt trong bước staging/import. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| reviewed_at | TIMESTAMPTZ | Thời điểm hoàn thành bước duyệt. |
| applied_at | TIMESTAMPTZ | Thời điểm áp dữ liệu vào bản ghi chính thức. |


### 38. pending_variant
**Vai trò: Bản ghi biến thể ở trạng thái chờ duyệt trong luồng import.**
- **PK: id    \|    FK chính: import_batch_id, pending_product_group_id, conflict_id, mapped_official_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| pending_product_group_id | UUID | Khóa ngoại hoặc tham chiếu tới bản ghi liên quan. |
| external_code | VARCHAR(128) | Mã ngoài từ nguồn dữ liệu hoặc nhà cung cấp. |
| sku | VARCHAR(128) | Mã SKU nội bộ hoặc mã bán hàng. |
| model_code | VARCHAR(128) | Mã model của biến thể. |
| variant_name | TEXT | Tên biến thể / model cụ thể. |
| public_price_mode | VARCHAR(32) | Chế độ giá công khai chờ duyệt của biến thể: `public_price` hoặc `contact_for_quote`. |
| public_price_amount | INTEGER | Giá công khai chờ duyệt của biến thể, chỉ hợp lệ khi `public_price_mode = public_price`; phải là số nguyên dương và không vượt quá `2147483647`. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| conflict_id | UUID | Xung đột dữ liệu liên quan. |
| mapped_official_id | UUID | Bản ghi chính thức đã map tương ứng. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| applied_at | TIMESTAMPTZ | Thời điểm áp dữ liệu vào bản ghi chính thức. |


### 39. data_conflict
**Vai trò: Lưu các xung đột dữ liệu phát hiện trong quá trình import.**
- **PK: id    \|    FK chính: import_batch_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| entity_type | VARCHAR(32) | Loại thực thể được ghi nhận hoặc bị tác động. |
| entity_id | TEXT | Định danh bản ghi đích trong thực thể tương ứng. |
| conflict_type | VARCHAR(32) | Loại xung đột dữ liệu phát hiện. |
| existing_data | JSONB | Dữ liệu hiện có trong hệ thống để so sánh. |
| incoming_data | JSONB | Dữ liệu mới đi vào từ lô import. |
| status | VARCHAR(16) | Trạng thái hoạt động hoặc trạng thái xử lý của bản ghi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 40. conflict_resolution
**Vai trò: Lưu quyết định xử lý cho từng data_conflict.**
- **PK: id    \|    FK chính: conflict_id, resolved_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| conflict_id | UUID | Xung đột dữ liệu liên quan. |
| decision | VARCHAR(16) | Quyết định xử lý trong bước import hoặc mapping. |
| note | TEXT | Thuộc tính nghiệp vụ của bảng. |
| resolved_by | INTEGER | Người ra quyết định xử lý xung đột; user nội bộ do Strapi quản lý. |
| resolved_at | TIMESTAMPTZ | Thời điểm hoàn thành việc xử lý xung đột. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 41. import_mapping
**Vai trò: Ánh xạ giữa external_code từ nguồn ngoài với bản ghi chính thức trong hệ thống.**
- **PK: id    \|    FK chính: import_batch_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| external_code | VARCHAR(128) | Mã ngoài từ nguồn dữ liệu hoặc nhà cung cấp. |
| entity_type | VARCHAR(32) | Loại thực thể được ghi nhận hoặc bị tác động. |
| official_id | TEXT | Định danh bản ghi chính thức tương ứng trong hệ thống. |
| decision | VARCHAR(16) | Quyết định xử lý trong bước import hoặc mapping. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


### 42. import_error_log
**Vai trò: Lưu log lỗi chi tiết phát sinh trong quá trình import.**
- **PK: id    \|    FK chính: import_batch_id, raw_data_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| import_batch_id | UUID | Lô import cha. |
| raw_data_id | UUID | Dòng dữ liệu gốc liên quan tới lỗi import. |
| error_code | VARCHAR(32) | Mã lỗi kỹ thuật hoặc mã lỗi nghiệp vụ. |
| error_message | TEXT | Thông điệp lỗi chi tiết. |
| severity | VARCHAR(8) | Mức độ nghiêm trọng của lỗi. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |


## F. Nhóm file

### 43. file_metadata
**Vai trò: Metadata của tất cả file/ảnh/tài liệu dùng trong hệ thống.**
- **PK: id    \|    FK chính: upload_by**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| original_filename | TEXT | Tên file gốc khi người dùng tải lên. |
| stored_path | TEXT | Đường dẫn lưu trữ thực tế của file. |
| file_size | BIGINT | Kích thước file. |
| mime_type | VARCHAR(128) | Định dạng MIME của file. |
| storage_location | VARCHAR(32) | Vị trí lưu file, ví dụ local hoặc R2. |
| upload_by | INTEGER | Người tải file lên hệ thống; user nội bộ do Strapi quản lý. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |
| is_orphan | BOOLEAN | Đánh dấu file chưa được gắn với thực thể nào. |
| deleted_at | TIMESTAMPTZ | Thời điểm xóa mềm hoặc ngừng sử dụng bản ghi. |


### 44. file_usage
**Vai trò: Theo dõi một file đang được dùng bởi thực thể nào và ở field nào.**
- **PK: id    \|    FK chính: file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính định danh duy nhất của bản ghi. |
| file_id | UUID | File tham chiếu từ kho file. |
| entity_type | VARCHAR(64) | Loại thực thể được ghi nhận hoặc bị tác động. |
| entity_id | UUID | Định danh bản ghi đích trong thực thể tương ứng. |
| field_name | VARCHAR(64) | Tên field đang sử dụng file ở bảng file_usage. |
| created_at | TIMESTAMPTZ | Thời điểm tạo bản ghi. |

Ghi chú chốt
- Tài liệu này đi sau ERD logical và đi trước physical schema chi tiết.
- Phần đăng nhập, vai trò quản trị và phân quyền thực tế được triển khai bằng Strapi; data dictionary chỉ giữ bảng permission như danh mục quyền nghiệp vụ.
- Thông số kỹ thuật hiện có hai tầng: spec chung ở mức product_group và spec riêng ở mức product_variant.
- Các trường created_by, updated_by, approved_by, assigned_to, added_by, resolved_by, actor_id, upload_by, uploaded_by cần được hiểu là logic user do Strapi quản lý.
### Change note 2026-05-14 - service/project rich content

- `service.content_html` (`TEXT`): noi dung HTML/rich text chi tiet cua dich vu.
- `project.content_html` (`TEXT`): noi dung HTML/rich text chi tiet cua du an.
- `project.client_name` (`VARCHAR(200)`): ten khach hang hoac chu dau tu cua du an.

### Change note 2026-05-17 - brand detail page content

Brand detail không còn dùng `page_content`/Trang phụ. Nội dung chi tiết thương hiệu được quản lý bằng nhóm bảng riêng để giữ liên kết 1-1 với `brand`, đồng thời vẫn đặt trong luồng admin `Quản lý trang nội dung -> Trang thương hiệu`.

#### brand_page
**Vai trò: Lưu nội dung public riêng cho từng thương hiệu, gắn 1-1 với `brand`.**
- **PK: id | FK chính: brand_id, support_image_file_id, hero_banner_id, seo_og_image_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính của trang thương hiệu. |
| brand_id | UUID | Thương hiệu sở hữu trang, duy nhất trong bảng. |
| title | VARCHAR(255) | Tiêu đề public của trang chi tiết thương hiệu. |
| excerpt | TEXT | Mô tả ngắn dưới hero. |
| overview_title | VARCHAR(255) | Tiêu đề section tổng quan. |
| overview_body | TEXT | Nội dung tổng quan thương hiệu. |
| support_title | VARCHAR(255) | Tiêu đề section Song Thanh hỗ trợ. |
| support_intro | TEXT | Đoạn giới thiệu ngắn cho section hỗ trợ. |
| support_items | JSONB | Tối đa 4 ý hỗ trợ, dạng `{ title, description }`. |
| support_image_file_id | UUID | Ảnh section hỗ trợ nếu có. |
| hero_banner_id | UUID | Banner hero đang dùng, banner vẫn quản lý ở module Banner. |
| hero_title_size | VARCHAR(16) | Preset cỡ chữ tiêu đề hero: `medium`, `large`, `xlarge`. |
| hero_excerpt_size | VARCHAR(16) | Preset cỡ chữ mô tả hero: `medium`, `large`. |
| hero_eyebrow_color | VARCHAR(16) | Màu nhãn nhỏ hero dạng hex `#RRGGBB`. |
| hero_title_color | VARCHAR(16) | Màu tiêu đề hero dạng hex `#RRGGBB`. |
| hero_excerpt_color | VARCHAR(16) | Màu mô tả hero dạng hex `#RRGGBB`. |
| cta_title | VARCHAR(255) | Tiêu đề CTA cuối trang. |
| cta_description | TEXT | Mô tả CTA cuối trang. |
| cta_button_label | VARCHAR(120) | Nhãn nút CTA. |
| cta_button_url | TEXT | Đường dẫn nút CTA. |
| review_status | VARCHAR(24) | Trạng thái duyệt nội bộ: draft, pending_review, approved, rejected. |
| publish_status | VARCHAR(16) | Trạng thái public: unpublished, published, archived. |
| seo_title | VARCHAR(255) | Tiêu đề SEO riêng cho brand detail. |
| seo_description | VARCHAR(512) | Mô tả SEO riêng cho brand detail. |
| seo_og_image_file_id | UUID | Ảnh chia sẻ mạng xã hội. |
| created_by / updated_by / approved_by | INTEGER | Logic user do Strapi/admin auth quản lý. |
| created_at / updated_at / deleted_at | TIMESTAMPTZ | Audit thời gian và soft delete. |

#### brand_page_stat
**Vai trò: Lưu số liệu/claim ngắn của trang thương hiệu. FE chỉ hiển thị stat active, đã verified và có source URL hoặc source file.**
- **PK: id | FK chính: brand_page_id, source_file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính của stat. |
| brand_page_id | UUID | Trang thương hiệu sở hữu stat. |
| value | VARCHAR(80) | Giá trị số liệu hiển thị. |
| label | VARCHAR(160) | Nhãn giải thích số liệu. |
| note | TEXT | Ghi chú ngắn nếu cần. |
| source_url | TEXT | URL nguồn xác minh. |
| source_file_id | UUID | File nguồn xác minh. |
| is_verified | BOOLEAN | Đánh dấu đã kiểm tra nguồn. |
| sort_order | SMALLINT | Thứ tự hiển thị. |
| status | VARCHAR(16) | active hoặc inactive. |
| created_by / updated_by | INTEGER | Logic user do Strapi/admin auth quản lý. |
| created_at / updated_at / deleted_at | TIMESTAMPTZ | Audit thời gian và soft delete. |

#### brand_page_source
**Vai trò: Lưu nguồn tham khảo công khai của trang thương hiệu.**
- **PK: id | FK chính: brand_page_id, file_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính của nguồn. |
| brand_page_id | UUID | Trang thương hiệu sở hữu nguồn. |
| title | VARCHAR(255) | Tên nguồn hoặc tài liệu. |
| source_type | VARCHAR(32) | website, catalogue, certificate hoặc other. |
| url | TEXT | Đường dẫn nguồn. |
| file_id | UUID | File nguồn trong File Manager. |
| description | TEXT | Mô tả ngắn. |
| sort_order | SMALLINT | Thứ tự hiển thị. |
| status | VARCHAR(16) | active hoặc inactive. |
| created_by / updated_by | INTEGER | Logic user do Strapi/admin auth quản lý. |
| created_at / updated_at / deleted_at | TIMESTAMPTZ | Audit thời gian và soft delete. |

#### brand_page_featured_product_group
**Vai trò: Lưu danh sách Product Group được admin ghim trên trang thương hiệu. FE chỉ hiển thị product group đúng brand, active, approved và published.**
- **PK: id | FK chính: brand_page_id, product_group_id**

| Trường | Kiểu tham khảo | Ý nghĩa / cách hiểu |
| --- | --- | --- |
| id | UUID | Khóa chính của liên kết ghim. |
| brand_page_id | UUID | Trang thương hiệu sở hữu liên kết. |
| product_group_id | UUID | Product Group được ghim. |
| sort_order | SMALLINT | Thứ tự hiển thị. |
| created_by / updated_by | INTEGER | Logic user do Strapi/admin auth quản lý. |
| created_at / updated_at / deleted_at | TIMESTAMPTZ | Audit thời gian và soft delete. |
