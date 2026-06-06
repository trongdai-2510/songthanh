# Admin Information Architecture

Tài liệu này chốt cách phân tầng thông tin cho admin Song Thanh. Mục tiêu là để mỗi màn hình cho người dùng biết rõ:

- việc chính cần làm là gì
- control nào hỗ trợ việc đó
- chi tiết nào chỉ nên xem khi cần
- cảnh báo nào thực sự chặn thao tác
- lỗi nào phải diễn đạt theo ngôn ngữ người dùng trước

## Level 1 — Primary workflow

Việc chính người dùng vào màn hình để làm.

Quy tắc:

- luôn nằm trong vùng nội dung chính
- không nhét vào side rail hẹp
- không giấu sau mục nâng cao
- là điểm bắt đầu rõ ràng nhất của màn hình

Ví dụ:

- `/import`: tải workbook và tạo lô nhập
- `/website-settings`: sửa và lưu cấu hình website
- `/files`: duyệt và chọn tệp
- `/contacts`, `/quotes`: xử lý yêu cầu đã gửi

## Level 2 — Supporting controls

Control hỗ trợ workflow chính.

Quy tắc:

- nằm sát nội dung mà nó điều khiển
- nếu đang bật thì phải làm việc thật
- nếu chưa có chức năng thì ẩn hoặc disable kèm lý do rõ bằng tiếng Việt

Ví dụ:

- search, filter, clear filter
- nút tạo mới, lưu, áp dụng
- status selector
- picker liên kết hoặc tệp

## Level 3 — Contextual helper

Gợi ý ngắn để người dùng hiểu ngay thao tác hiện tại.

Quy tắc:

- tối đa một đến hai câu
- đặt gần field hoặc action liên quan
- không biến thành card giải thích dài luôn hiển thị
- không lặp lại cùng một limitation ở mọi màn

Ví dụ tốt:

> File sẽ được tải lên hệ thống và đưa vào vùng tạm để kiểm tra trước khi áp dụng.

## Level 4 — Progressive details

Chi tiết chỉ cần khi người dùng muốn xem thêm.

Quy tắc:

- dùng `details`, drawer, modal hoặc panel phụ
- chứa chi tiết kỹ thuật, giải thích dài, dữ liệu nội bộ
- không để phần này lấn át workflow chính

Nhãn gợi ý:

- `Tùy chọn kỹ thuật`
- `Chi tiết kỹ thuật`
- `Xem thêm`
- `Cột chưa xử lý`
- `Thông tin hệ thống`

Ví dụ:

- import bằng đường dẫn nội bộ
- MIME type, stored path, internal ID
- giải thích đầy đủ về cột Excel chưa xử lý
- raw backend error detail

## Level 5 — Warnings and blockers

Cảnh báo chỉ hiện rõ khi ảnh hưởng trực tiếp tới hành động hiện tại.

Quy tắc:

- dùng warning card nổi bật khi thật sự có blocker hoặc rủi ro tức thời
- không biến mọi limitation tương lai thành warning
- thao tác nguy hiểm luôn cần confirm

Ví dụ:

- lô import chưa đạt readiness nhưng người dùng bấm áp dụng
- file đang được tham chiếu mà vẫn bị yêu cầu lưu trữ
- row range sai định dạng
- thiếu field bắt buộc trước khi lưu

## Level 6 — Errors

Lỗi phải ưu tiên ngôn ngữ người dùng trước, kỹ thuật sau.

Quy tắc:

- không hiển thị raw backend message như thông điệp chính duy nhất
- lỗi hiển thị theo thứ tự:
  1. tiêu đề tiếng Việt
  2. lý do dễ hiểu
  3. gợi ý bước tiếp theo
  4. chi tiết kỹ thuật thu gọn nếu có

Ví dụ:

- không dùng trực tiếp: `source_workbook_path is not a readable .xlsx file.`
- phải hiển thị:
  - tiêu đề: `Không đọc được file Excel`
  - thông điệp: `Hệ thống chưa đọc được file vừa tải lên. Hãy kiểm tra file có đúng định dạng .xlsx hoặc .csv và thử lại.`
  - gợi ý: `Chọn lại file hoặc thử file khác.`
  - chi tiết kỹ thuật thu gọn nếu cần

## Áp dụng nhanh cho các nhóm màn

- `/import`: Level 1 là upload workbook, Level 4 mới là đường dẫn nội bộ và giải thích cột chưa xử lý
- `/files`: Level 1 là list/grid, Level 4 mới là metadata kỹ thuật trong drawer
- `/technical-documents`: Level 1 là quản lý attachment metadata, không dùng helper dài để giải thích lại mọi limitation
- `/users`, `/roles`: nếu chưa có API thì chỉ hiển thị shell state ngắn gọn, không giả CRUD
- `/website-settings`: form cấu hình là Level 1, prerequisite social links là helper ngắn, không phải warning card lớn

## Quyết định layout create/detail

- Trang `/new` phải dành gần như toàn bộ bề ngang cho form chính.
- Không hiển thị panel `Thông tin hệ thống` rỗng trên trang tạo mới.
- ID, thời gian tạo/cập nhật và trạng thái lưu trữ chỉ xuất hiện ở trang detail/edit của bản ghi đã tồn tại.
- Side rail ở trang detail chỉ chứa thông tin hệ thống gọn, tóm tắt read-only và action nguy hiểm nếu có.

## Quyết định SEO progressive

- `Page Content`: SEO là section bình thường vì đây là nội dung công khai.
- `Product Group`, `Service`, `Project`: SEO nằm trong `SEO nâng cao`, đóng mặc định ở trang tạo mới; mở sẵn ở trang edit nếu đã có dữ liệu SEO.
- `Product Category`, `Brand`: chỉ hiển thị SEO nếu API thật có field SEO; nếu chỉ có icon/logo thì vẫn để ở section tệp bình thường.
- `Product Variant`: không đưa SEO thành UI chính.
- `Technical Document`, `Banner`, `Redirect`: không tạo section SEO.

## Quyết định helper density

- Helper ngắn giữ ở cạnh field.
- Giải thích dài, chi tiết kỹ thuật, ID kỹ thuật, MIME, đường dẫn nội bộ, cột Excel chưa xử lý phải chuyển xuống `details`, drawer hoặc section progressive.
- Không nhắc limitation kiểu “chưa hỗ trợ” lặp lại trên mọi màn nếu không ảnh hưởng trực tiếp đến action hiện tại.


## Quy?t ??nh File Manager

- `/files` ???c xem nh? kho t?p chia theo khu nghi?p v?, kh?ng xem nh? m?t bucket pha tr?n.
- Khu hi?n th? ch?nh:
  - `T?t c? t?p`
  - `?nh s?n ph?m`
  - `Logo th??ng hi?u`
  - `Banner`
  - `T?i li?u k? thu?t`
  - `File import`
  - `C?u h?nh website`
  - `Kh?c`
- N?u schema/API ch?a c? `file_purpose`, `folder_key` ho?c category b?m DB, UI ph?i ghi r? ??y l? `Nh?m theo n?i s? d?ng`.
- Lu?ng `T?i t?p l?n` ph?i l? action th?t n?u API h? tr?. N?u kh?ng, UI ph?i disable ho?c n?u l? do r?.
- MIME, stored path, internal ID ch? n?m trong `Chi ti?t k? thu?t`, kh?ng chi?m ph?n ch?nh c?a list.

## Quy?t ??nh semantics cho product, file, document

- ?nh hi?n th? ch?nh c?a s?n ph?m g?n tr??c h?t v?i `Product Group`.
- `Product Variant` kh?ng b?t bu?c c? ?nh ri?ng trong MVP n?u API ch?a expose r? flow n?y.
- `Technical Document` l? metadata file ??nh k?m cho `Product Group`, kh?ng ph?i n?i nh?p th?ng s? s?n ph?m.
- C?c c?t workbook `Th?ng s?`, `Lo?i/M?u`, `Ki?u/H?nh d?ng`, `K?ch th??c`, `S? OC`, `S? CT` l? ?ng vi?n th?ng s?/thu?c t?nh.
- `S? OC` = `S? ? c?m`, `S? CT` = `S? c?ng t?c`.
- Ch?a auto-map c?c c?t n?y v?o d? li?u ch?nh th?c n?u API spec/attribute write flow ch?a s?n s?ng.

## Cập nhật implementation 2026-04-27

- Kho tệp hiện đã có trường `purpose` bền vững cho file upload mới.
- Các khu tệp chính trong admin gồm:
  - `Tất cả tệp`
  - `Ảnh sản phẩm`
  - `Logo thương hiệu`
  - `Banner`
  - `Tài liệu kỹ thuật`
  - `File import`
  - `Cấu hình website`
  - `Khác`
- File cũ chưa có `purpose` vẫn được nhóm bằng nơi sử dụng hiện tại để tránh mất ngữ cảnh quản trị.
- Trên `/import`, upload workbook là workflow chính; giải thích dài về cột thông số được chuyển xuống `details`.
- Bản xem workbook thật chỉ xuất hiện sau khi hệ thống đọc xong file và trả preview.
- Error UX hiển thị theo thứ tự: thông điệp tiếng Việt trước, chi tiết kỹ thuật sau trong phần thu gọn.
