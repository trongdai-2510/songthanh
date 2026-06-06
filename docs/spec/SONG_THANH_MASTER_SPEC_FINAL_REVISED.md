# BẢN ĐẶC TẢ TỔNG THỂ — DỰ ÁN WEBSITE SONG THANH

> **Phiên bản:** FINAL  
> **Trạng thái:** Dùng làm chuẩn chính thức cho toàn bộ dự án  
> **Ghi chú:** Khi có thay đổi ảnh hưởng đến phạm vi, dữ liệu, giao diện hoặc quy trình, phải cập nhật lại tài liệu trước khi triển khai.

---

**BẢN ĐẶC TẢ TỔNG THỂ\
DỰ ÁN WEBSITE SONG THANH**

**Tài liệu FINAL**

Dùng để thiết kế, lập trình, kiểm thử, triển khai,\
vận hành và bàn giao

  **Tên tài liệu**                    Bản đặc tả tổng thể dự án website Song Thanh

  **Phiên bản**                       FINAL

  **Phạm vi**                         Dự án website doanh nghiệp, quản trị nội dung và dữ liệu sản phẩm

  **Đối tượng sử dụng**               Công ty, thiết kế, lập trình, kiểm thử, triển khai, vận hành

  **Trạng thái**                      Dùng làm chuẩn chính thức cho toàn bộ dự án

  **Ghi chú:** Tài liệu này được biên soạn để trình công ty, định hướng triển khai và làm chuẩn tham chiếu trong suốt quá trình thực hiện dự án. Khi có thay đổi ảnh hưởng đến phạm vi, dữ liệu, giao diện hoặc quy trình, phải cập nhật lại tài liệu trước khi triển khai.


# SƠ ĐỒ NỘI DUNG TÀI LIỆU

  • 1. GIỚI THIỆU CHUNG                                                  • 2. TÓM TẮT CHỐT DỰ ÁN

  • 3. MỤC TIÊU CỐT LÕI CỦA WEBSITE                                      • 4. BẢN CHẤT CỦA DỰ ÁN

  • 5. PHẠM VI TRIỂN KHAI CHÍNH THỨC HIỆN TẠI                            • 6. KIẾN TRÚC TỔNG THỂ CỦA HỆ THỐNG

  • 7. DỮ LIỆU SẢN PHẨM VÀ QUY TRÌNH NHẬP DỮ LIỆU                        • 8. VAI TRÒ VÀ QUYỀN HẠN TRONG HỆ THỐNG

  • 9. TRẠNG THÁI DUYỆT NỘI DUNG                                         • 10. NHẬT KÝ THEO DÕI THAY ĐỔI

  • 11. QUẢN LÝ HÌNH ẢNH VÀ TÀI LIỆU                                     • 12. ĐẶC TẢ MÀN HÌNH BÊN NGOÀI CHO KHÁCH XEM

  • 13. QUY ĐỊNH HIỂN THỊ THÍCH ỨNG                                      • 14. ĐẶC TẢ MÀN HÌNH TRANG QUẢN TRỊ

  • 15. LUỒNG MÀN HÌNH THEO TỪNG VAI TRÒ                                 • 16. DANH SÁCH CỬA SỔ BẬT LÊN BẮT BUỘC

  • 17. QUY TRÌNH TRIỂN KHAI DỰ ÁN                                       • 18. GIẢI THÍCH LÝ DO CHỌN CÔNG NGHỆ

  • 19. HẠ TẦNG TRIỂN KHAI VÀ GIẢI THÍCH CHO NGƯỜI KHÔNG BIẾT KỸ THUẬT   • 20. ERD CUỐI CÙNG Ở GÓC NHÌN NGHIỆP VỤ

  • 21. ĐẶC TẢ CẤU TRÚC DỮ LIỆU CỦA TỪNG LOẠI NỘI DUNG                   • 22. BẢNG CÔNG VIỆC TRIỂN KHAI THEO TUẦN

  • 23. KẾ HOẠCH KIỂM THỬ CHI TIẾT                                       • 24. NHỮNG ĐIỀU TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM

  • 25. TIÊU CHÍ NGHIỆM THU                                              • 26. KẾT LUẬN CUỐI CÙNG

# 1. GIỚI THIỆU CHUNG

## 1.1 Mục đích của tài liệu

Tài liệu này là bản đặc tả cuối cùng của dự án website Song Thanh. Đây là tài liệu gốc để toàn bộ dự án bám theo trong suốt quá trình thực hiện. Mục đích của tài liệu gồm:

-   chốt một hướng triển khai duy nhất cho toàn bộ dự án

-   thống nhất cách hiểu giữa công ty, người thiết kế, người lập trình, người kiểm thử và người vận hành

-   tránh việc mỗi người hiểu một kiểu dẫn đến làm sai, làm thiếu hoặc sửa đi sửa lại

-   mô tả đầy đủ website cần có những gì, không được có những gì, và phải vận hành theo cách nào

-   làm cơ sở để thiết kế giao diện, xây dựng cơ sở dữ liệu, lập kế hoạch công việc, kiểm thử, nghiệm thu và bàn giao

-   làm tài liệu chuẩn để về sau công ty có thể mở rộng, thay người vận hành hoặc giao cho đội khác tiếp tục mà không bị mất hướng

## 1.2 Vai trò của tài liệu trong dự án

Tài liệu này là tài liệu gốc cao nhất của dự án. Mọi tài liệu con khác đều phải bám theo tài liệu này, bao gồm:

-   tài liệu thiết kế giao diện

-   tài liệu cơ sở dữ liệu

-   tài liệu kiểm thử

-   tài liệu triển khai

-   tài liệu bàn giao

-   tài liệu hướng dẫn sử dụng

Nếu có mâu thuẫn giữa các tài liệu con và tài liệu này, tài liệu này là chuẩn được ưu tiên.

## 1.3 Đối tượng sử dụng tài liệu

Tài liệu này được viết để các nhóm sau cùng hiểu giống nhau:

-   giám đốc hoặc người quyết định cuối cùng phía công ty

-   người hỗ trợ nhập nội dung, hình ảnh, sản phẩm hoặc tài liệu

-   người thiết kế giao diện

-   người lập trình website công khai

-   người lập trình trang quản trị nội dung

-   người xây dựng cơ sở dữ liệu

-   người kiểm thử

-   người triển khai máy chủ

-   người tiếp nhận bàn giao sau này

## 1.4 Nguyên tắc của tài liệu

Tài liệu này được viết theo các nguyên tắc sau:

-   dùng tiếng Việt rõ ràng, hạn chế tối đa thuật ngữ kỹ thuật khó hiểu

-   mọi phần quan trọng đều phải có lý do giải thích, không chỉ nêu kết luận

-   không viết mơ hồ kiểu "sẽ làm sau", "nếu có thời gian", "có thể tính tiếp" đối với các phần cốt lõi

-   phân biệt rõ phần bắt buộc và phần không nằm trong phạm vi hiện tại

-   ưu tiên góc nhìn doanh nghiệp trước, công nghệ sau

-   luôn nghĩ tới tình huống công ty nhỏ, người dùng nội bộ không rành công nghệ

## 1.5 Cách đọc tài liệu

Người đọc nên hiểu tài liệu theo thứ tự sau:

1\. đọc phần mục tiêu cốt lõi để hiểu website cần phục vụ điều gì

2\. đọc phần bản chất dự án để hiểu website này là gì và không phải là gì

3\. đọc phần phạm vi triển khai để biết chính xác dự án làm tới đâu

4\. đọc phần kiến trúc và dữ liệu để hiểu hệ thống sẽ hoạt động như thế nào

5\. đọc phần màn hình và luồng vai trò để hình dung người dùng sẽ thao tác ra sao

6\. đọc phần triển khai, kiểm thử và nghiệm thu để biết cách đưa dự án vào thực tế

# 2. TÓM TẮT CHỐT DỰ ÁN

Website Song Thanh sẽ được triển khai theo mô hình:

-   **Website giới thiệu bên ngoài:** Next.js

-   **Trang quản trị nội dung:** Strapi 5

-   **Cơ sở dữ liệu:** PostgreSQL

-   **Bộ điều hướng máy chủ:** Nginx

-   **Lớp bảo vệ bên ngoài:** Cloudflare

-   **Kho lưu trữ hình ảnh và tài liệu:** Cloudflare R2

-   **Triển khai hệ thống:** Docker Compose trên 1 máy chủ Ubuntu LTS

-   **Quản lý mã nguồn:** GitHub

-   **Tự động triển khai:** GitHub Actions

-   **Thiết kế giao diện:** Figma

Website này là một **website doanh nghiệp có danh mục sản phẩm, nội dung giới thiệu năng lực, dữ liệu kỹ thuật cơ bản, biểu mẫu liên hệ và biểu mẫu yêu cầu báo giá**, đi kèm một **trang quản trị nội dung để công ty tự vận hành**.

Website này **không phải** là sàn thương mại điện tử, không phải phần mềm quản lý kho, không phải phần mềm quản lý đơn hàng, không phải hệ thống ERP hay CRM đầy đủ, và cũng không phải phần mềm báo giá tự động theo bảng giá nội bộ.

# 3. MỤC TIÊU CỐT LÕI CỦA WEBSITE

Phần này xác định website phải đạt điều gì ở góc nhìn kinh doanh, thương hiệu, người dùng, dữ liệu và vận hành nội bộ. Đây là phần để trả lời câu hỏi: vì sao Song Thanh cần website này, website phải tạo ra giá trị thật gì, và khi nào thì có thể xem là website đã làm đúng mục tiêu chứ không chỉ đẹp giao diện.

## 3.1 Mục tiêu kinh doanh

### 3.1.1 Tăng độ tin cậy của doanh nghiệp trên môi trường số

Khi khách hàng, đơn vị mua hàng, nhà thầu, đối tác hoặc người tìm hiểu công ty tra cứu tên Song Thanh trên Internet, website phải cho thấy ngay rằng Song Thanh là doanh nghiệp có thật, đang hoạt động đúng ngành nghề, có thông tin rõ ràng, có sản phẩm rõ ràng và có năng lực đủ để làm việc nghiêm túc.

Mục tiêu này không chỉ dừng ở việc "có website", mà là phải làm cho người truy cập cảm thấy công ty có tổ chức, có dữ liệu, có đầu tư và có trách nhiệm. Điều này tác động trực tiếp tới quyết định liên hệ của khách hàng.

### 3.1.2 Hỗ trợ khách tự tìm hiểu trước khi liên hệ

Trong ngành kỹ thuật -- thương mại, phần lớn khách không mua ngay trên website. Họ dùng website như nơi để kiểm tra sơ bộ xem công ty có bán đúng nhóm hàng họ cần hay không, có tài liệu hay không, mức độ chuyên nghiệp ra sao, và sau đó mới liên hệ.

Vì vậy, website phải giúp khách tự trả lời được các câu hỏi đầu tiên như: công ty bán gì, nhóm sản phẩm nào phù hợp, có những thương hiệu nào, có tài liệu hay không, và liên hệ bằng cách nào. Nếu khách vẫn phải hỏi lại từ đầu toàn bộ những thứ rất cơ bản, website coi như chưa làm tròn vai.

### 3.1.3 Giảm thao tác thủ công lặp đi lặp lại cho công ty

Website phải giúp công ty giảm bớt các việc thủ công như gửi ảnh sản phẩm, gửi catalogue, gửi địa chỉ, gửi thông tin thương hiệu, gửi mô tả công ty hoặc giải thích công ty đang bán gì. Những thông tin này phải được chuẩn hóa và đặt lên website ở đúng vị trí để khách tự xem trước.

Mục tiêu không phải là thay con người hoàn toàn, mà là để con người chỉ tập trung vào phần tư vấn và chốt nhu cầu, thay vì lặp đi lặp lại các thao tác gửi tài liệu cơ bản.

### 3.1.4 Hình thành bộ dữ liệu chuẩn cho doanh nghiệp

Website còn là nơi giúp Song Thanh xây một bộ dữ liệu số chuẩn cho sản phẩm và nội dung doanh nghiệp. Dữ liệu đó phải có cấu trúc, có kiểm tra, có lịch sử, có người chịu trách nhiệm và có khả năng dùng lại lâu dài.

Nếu không đặt mục tiêu dữ liệu ngay từ đầu, website sẽ rất nhanh rơi vào tình trạng trang nào cũng có nội dung nhưng dữ liệu thì lệch nhau, tên gọi không thống nhất, tài liệu gắn sai chỗ, đường dẫn đổi liên tục và rất khó sửa về sau.

### 3.1.5 Tạo nền tảng mở rộng lâu dài

Dù hiện tại không làm bán hàng trực tuyến, website vẫn phải được xây theo hướng có thể mở rộng sau này mà không phải làm lại từ đầu. Mở rộng ở đây có thể là thêm nhiều sản phẩm hơn, thêm nhiều tài liệu hơn, thêm nhiều người dùng nội bộ hơn, thêm ngôn ngữ, hoặc thêm các quy trình sâu hơn cho báo giá và xử lý khách hàng.

## 3.2 Mục tiêu đối với người dùng bên ngoài

Đối với khách truy cập bên ngoài, website phải đạt các chỉ số cảm nhận sau: trong 5 đến 10 giây đầu phải hiểu công ty làm gì; trong vòng khoảng 20 giây phải tìm được nhóm sản phẩm chính; trong một phiên truy cập ngắn phải biết cách liên hệ nếu thấy phù hợp.

-   Khách phải nhìn thấy ngay công ty là ai, ở đâu và liên hệ bằng cách nào.

-   Khách phải tìm được sản phẩm bằng cả duyệt danh mục và ô tìm kiếm.

-   Khách phải xem được thông tin sản phẩm đủ để đánh giá sơ bộ mức độ phù hợp.

-   Khách phải tải được tài liệu nếu tài liệu đó được công khai.

-   Khách phải gửi được liên hệ hoặc yêu cầu báo giá nhanh gọn, không rườm rà.

## 3.3 Mục tiêu đối với người dùng nội bộ

Người dùng nội bộ chính của Song Thanh có thể là giám đốc hoặc người được giao hỗ trợ, và hoàn toàn có thể không rành công nghệ. Vì vậy, mục tiêu của phần quản trị không phải là "mạnh về kỹ thuật" trước, mà là "dễ dùng, khó sai, dễ hiểu và đủ chặt".

-   Những thông tin thường xuyên phải sửa như hotline, email, địa chỉ, banner, menu, sản phẩm, tài liệu phải sửa được mà không cần nhờ lập trình viên.

-   Các nút bấm phải rõ nghĩa, không dùng quá nhiều thuật ngữ kỹ thuật trong giao diện.

-   Mọi thao tác nguy hiểm như xuất bản, xóa dữ liệu, đổi đường dẫn phải có xác nhận rõ.

-   Người ít hiểu công nghệ vẫn phải có thể dùng sau khi được hướng dẫn cơ bản.

## 3.4 Mục tiêu về dữ liệu

Mục tiêu dữ liệu là phần cực kỳ quan trọng vì website này sẽ sống lâu hơn một kỳ làm đồ án hay một đợt triển khai ngắn. Hệ thống dữ liệu phải bảo đảm được 4 điều: có cấu trúc, không trùng lặp vô tội vạ, truy nguyên được nguồn gốc và có thể mở rộng dần.

-   Dữ liệu không được phụ thuộc vào riêng một file Excel hiện tại.

-   Dữ liệu nhập từ nguồn ngoài phải đi qua khu kiểm tra và chờ duyệt.

-   Dữ liệu công khai phải là dữ liệu đã được xác nhận là đủ điều kiện xuất bản.

-   Mỗi thay đổi quan trọng phải truy được người sửa và thời điểm sửa.

## 3.5 Mục tiêu về thương hiệu và cảm nhận

Website phải thể hiện Song Thanh là doanh nghiệp nghiêm túc, rõ ràng, chuyên về kỹ thuật và thương mại. Giao diện phải sạch, hiện đại, có cấu trúc, không lòe loẹt, không quá màu mè, không làm khách cảm thấy đây chỉ là một bộ mẫu giao diện thay logo.

Nói ngắn gọn, mục tiêu cuối cùng là: website phải giúp khách tin hơn, hiểu nhanh hơn, liên hệ dễ hơn; đồng thời giúp công ty quản lý nội dung và dữ liệu an toàn hơn, gọn hơn và bền hơn.

# 4. BẢN CHẤT CỦA DỰ ÁN

Phần này trả lời rõ website này là gì, không phải là gì và đang giải quyết bài toán nào của công ty. Nếu phần này không rõ, toàn bộ dự án rất dễ bị kéo sang các hướng không cần thiết như bán hàng trực tuyến, quản lý kho hoặc các yêu cầu ngoài phạm vi hiện tại.

## 4.1 Website này là gì

Website Song Thanh là một hệ thống website doanh nghiệp có danh mục sản phẩm, dữ liệu kỹ thuật cơ bản, nội dung giới thiệu năng lực và một trang quản trị nội dung để công ty tự vận hành. Hệ thống này phục vụ mục tiêu trình bày doanh nghiệp, trình bày sản phẩm, nhận liên hệ và nhận yêu cầu báo giá.

## 4.2 Website này không phải là gì

-   Không phải sàn thương mại điện tử.

-   Không phải phần mềm quản lý kho.

-   Không phải phần mềm kế toán hoặc quản lý công nợ.

-   Không phải hệ thống ERP hoặc CRM đầy đủ.

-   Không phải hệ thống báo giá tự động theo bảng giá nội bộ.

-   Không phải cổng khách hàng đăng nhập để theo dõi đơn hàng.

## 4.3 Bản chất vận hành của hệ thống

Về vận hành thực tế, hệ thống này có 3 lớp: lớp công khai để khách xem; lớp nội bộ để công ty quản lý; và lớp kiểm soát dữ liệu để giữ an toàn cho nội dung và dữ liệu. Ba lớp này phải đi cùng nhau. Nếu chỉ có lớp công khai mà không có lớp kiểm soát dữ liệu thì website sẽ rất dễ rơi vào trạng thái cập nhật bừa bãi và dữ liệu nhanh chóng rối loạn.

### 4.3.1 Lớp công khai

Là phần khách nhìn thấy. Nhiệm vụ của lớp này là trình bày doanh nghiệp, sản phẩm, dự án, chứng chỉ, dịch vụ và các cách liên hệ. Đây là nơi tạo niềm tin và dẫn khách tới hành động liên hệ.

### 4.3.2 Lớp nội bộ

Là phần công ty dùng để sửa nội dung, thêm sản phẩm, quản lý tài liệu, xử lý liên hệ và báo giá. Lớp này phải dễ dùng, an toàn và có kiểm soát trạng thái dữ liệu.

### 4.3.3 Lớp kiểm soát dữ liệu

Là phần bảo đảm dữ liệu không bị đưa thẳng từ file thô ra ngoài website. Lớp này gồm dữ liệu nguồn, khu chờ duyệt, xung đột dữ liệu, trạng thái duyệt và nhật ký thay đổi.

## 4.4 Bản chất nội dung của website

Nội dung website được chia thành 4 khối lớn: thông tin doanh nghiệp; sản phẩm và kỹ thuật; năng lực như dự án, đối tác, chứng chỉ, dịch vụ; và dữ liệu khách hàng gửi vào. Tách 4 khối này giúp không lẫn lộn giữa dữ liệu marketing, dữ liệu kỹ thuật và dữ liệu vận hành.

## 4.5 Bản chất tổ chức sử dụng trong công ty nhỏ

Hệ thống này phải phù hợp với công ty nhỏ, nghĩa là phải chạy được ngay cả khi chỉ có giám đốc dùng, hoặc giám đốc cùng 1--2 người hỗ trợ. Vì vậy, thiết kế không được giả định rằng công ty có cả một đội nội dung, một đội sản phẩm, một đội kinh doanh và một đội IT riêng biệt.

Tuy nhiên, để hệ thống đủ chặt và có thể mở rộng sau này, tài liệu vẫn phải mô tả các vai trò logic. Các vai trò này là logic quyền hạn của hệ thống, còn khi triển khai thực tế có thể gộp vào rất ít tài khoản.

## 4.6 Bài toán thật mà dự án này đang giải quyết

-   Làm cho công ty có một bộ mặt chuyên nghiệp trên Internet.

-   Giúp khách tìm được nhóm sản phẩm và thông tin cơ bản mà không phải hỏi mọi thứ từ đầu.

-   Giúp công ty quản lý dữ liệu doanh nghiệp và dữ liệu sản phẩm có cấu trúc.

-   Giúp nội bộ sửa nội dung được mà không cần sửa mã nguồn.

-   Giảm rủi ro dữ liệu bẩn hoặc dữ liệu sai ra ngoài website.

# 5. PHẠM VI TRIỂN KHAI CHÍNH THỨC HIỆN TẠI

Phần này chốt rõ phạm vi làm thật của dự án tại thời điểm hiện tại. Không dùng cách nói mơ hồ kiểu "phiên bản đầu tiên, phiên bản thứ hai" theo nghĩa để ngỏ vô hạn. Ở đây chỉ có một phạm vi triển khai chính thức hiện tại. Những gì nằm ngoài phạm vi đó thì không được tự ý đưa vào làm.

## 5.1 Phạm vi bắt buộc của khu website công khai

-   Trang chủ.

-   Trang giới thiệu công ty.

-   Trang danh mục sản phẩm.

-   Trang danh sách sản phẩm.

-   Trang chi tiết sản phẩm.

-   Trang dịch vụ / giải pháp.

-   Trang dự án / công trình tiêu biểu.

-   Trang đối tác / thương hiệu.

-   Trang chứng chỉ / năng lực.

-   Trang liên hệ.

-   Trang kết quả tìm kiếm.

-   Trang lỗi không tìm thấy.

Các trang này không chỉ tồn tại ở mức có tên trang, mà phải được hoàn thiện về giao diện, nội dung, điều hướng, hiển thị trên điện thoại và khả năng liên hệ từ các điểm quan trọng.

## 5.2 Phạm vi bắt buộc của khu dữ liệu sản phẩm

-   Danh mục cấp 1 và danh mục cấp 2.

-   Thương hiệu.

-   Nhóm sản phẩm gốc.

-   Biến thể sản phẩm.

-   Thông số kỹ thuật chung.

-   Thuộc tính kỹ thuật riêng theo biến thể.

-   Hình ảnh sản phẩm.

-   Tài liệu kỹ thuật.

Điểm quan trọng ở đây là sản phẩm phải được tổ chức theo mô hình nhóm sản phẩm gốc -- biến thể, không phải đổ nguyên từng dòng dữ liệu thô thành từng trang công khai độc lập.

## 5.3 Phạm vi bắt buộc của khu quản trị nội dung

-   Quản lý thông tin công ty.

-   Quản lý menu.

-   Quản lý trang chủ.

-   Quản lý banner.

-   Quản lý trang nội dung.

-   Quản lý danh mục sản phẩm.

-   Quản lý thương hiệu.

-   Quản lý nhóm sản phẩm.

-   Quản lý biến thể sản phẩm.

-   Quản lý thông số kỹ thuật.

-   Quản lý tài liệu kỹ thuật.

-   Quản lý dịch vụ / giải pháp.

-   Quản lý dự án.

-   Quản lý đối tác.

-   Quản lý chứng chỉ.

-   Quản lý liên hệ.

-   Quản lý yêu cầu báo giá.

-   Quản lý tệp.

-   Quản lý chuyển hướng liên kết.

-   Quản lý người dùng nội bộ.

-   Quản lý nhật ký thay đổi.

## 5.4 Phạm vi bắt buộc của khu nhập dữ liệu

Do Song Thanh có dữ liệu đầu vào từ file và nguồn ngoài, dự án bắt buộc phải có khu nhập dữ liệu riêng, không được nhập thẳng vào dữ liệu chính thức.

-   Lô nhập dữ liệu.

-   Khu dữ liệu gốc.

-   Khu nhóm sản phẩm chờ duyệt.

-   Khu biến thể chờ duyệt.

-   Khu xung đột dữ liệu.

-   Quy trình đưa dữ liệu đã duyệt lên dữ liệu chính thức.

## 5.5 Phạm vi bắt buộc của khu kiểm soát và vận hành

-   Phân quyền.

-   Trạng thái duyệt nội dung.

-   Sao lưu.

-   Theo dõi lỗi.

-   Chống trùng dữ liệu.

-   Chuyển hướng liên kết khi đổi đường dẫn.

## 5.6 Những gì cố ý không nằm trong phạm vi hiện tại

Không làm trong dự án hiện tại các nội dung sau, dù về mặt kỹ thuật có thể làm được: giỏ hàng, thanh toán, đặt hàng trực tuyến, tài khoản khách hàng, quản lý đơn hàng, quản lý kho, quản lý công nợ, đa ngôn ngữ, ứng dụng di động, máy tìm kiếm riêng nâng cao và báo giá tự động theo bảng giá nội bộ.

## 5.7 Quy tắc xử lý khi phát sinh yêu cầu mới

Nếu trong quá trình làm việc phát sinh yêu cầu mới ngoài phạm vi đã chốt, phải thực hiện đúng quy trình sau: ghi nhận yêu cầu → phân loại là ngoài phạm vi → trình giám đốc quyết định → chỉ khi chấp nhận mở phạm vi thì mới cập nhật tài liệu và lập kế hoạch thực hiện. Tuyệt đối không tự cộng dồn các yêu cầu mới vào giữa chừng mà không cập nhật tài liệu.

# 6. KIẾN TRÚC TỔNG THỂ CỦA HỆ THỐNG

Phần này mô tả chi tiết cách hệ thống hoạt động, dữ liệu đi như thế nào, ai đi vào đâu, vì sao phải tách nhiều lớp và những nguyên tắc kiến trúc nào bắt buộc phải giữ. Mục đích của phần này là để công ty hiểu hệ thống chạy ra sao và đội thực hiện không làm lệch hướng kiến trúc đã chốt.

## 6.1 Mục tiêu của kiến trúc

-   Ổn định khi vận hành.

-   An toàn cho dữ liệu.

-   Dễ bàn giao.

-   Dễ mở rộng.

-   Ít phụ thuộc thao tác tay.

-   Phù hợp công ty nhỏ không có đội hạ tầng riêng.

## 6.2 Các thành phần của hệ thống

### 6.2.1 Website giới thiệu bên ngoài

Đây là phần khách hàng nhìn thấy. Nó chịu trách nhiệm hiển thị giao diện, trình bày nội dung doanh nghiệp, sản phẩm, dự án và các điểm liên hệ.

### 6.2.2 Trang quản trị nội dung

Đây là phần nội bộ công ty dùng để quản lý mọi dữ liệu và nội dung. Phần này không được công khai và phải được bảo vệ riêng.

### 6.2.3 Cơ sở dữ liệu

Là nơi lưu toàn bộ dữ liệu có cấu trúc: thông tin công ty, sản phẩm, biến thể, tài liệu, liên hệ, báo giá, dữ liệu nhập, nhật ký thay đổi.

### 6.2.4 Kho lưu trữ hình ảnh và tài liệu

Là nơi chứa ảnh và tệp PDF, tách biệt khỏi ứng dụng để tránh mất khi cập nhật hoặc khởi động lại máy chủ.

### 6.2.5 Bộ điều hướng máy chủ

Là lớp đứng trước các thành phần ứng dụng để phân đúng truy cập tới website công khai hoặc trang quản trị.

### 6.2.6 Lớp bảo vệ và tăng tốc bên ngoài

Là lớp giúp giảm truy cập bất thường, tăng tốc nội dung công khai và bảo vệ tên miền quản trị khỏi việc bị truy cập tùy tiện.

## 6.3 Luồng truy cập chi tiết

### 6.3.1 Luồng khách xem website công khai

1\. Khách truy cập tên miền chính.

2\. Lớp bảo vệ bên ngoài tiếp nhận và lọc truy cập cơ bản.

3\. Truy cập được chuyển tới website công khai.

4\. Website xác định khách đang vào trang nào.

5\. Website lấy dữ liệu tương ứng từ hệ quản trị nội dung qua lớp máy chủ.

6\. Hệ quản trị lấy dữ liệu từ cơ sở dữ liệu.

7\. Nếu cần ảnh hoặc tài liệu, website lấy đường dẫn tệp từ kho lưu trữ riêng.

8\. Website ghép tất cả thành trang hoàn chỉnh và trả về cho khách.

### 6.3.2 Luồng khách gửi liên hệ hoặc báo giá

1\. Khách mở biểu mẫu liên hệ hoặc báo giá.

2\. Khách nhập dữ liệu.

3\. Website kiểm tra trường bắt buộc.

4\. Website áp dụng lớp chống gửi tự động và giới hạn số lần gửi.

5\. Nếu hợp lệ, yêu cầu được chuyển qua lớp xử lý phía máy chủ.

6\. Hệ thống ghi dữ liệu vào cơ sở dữ liệu thông qua hệ quản trị nội dung.

7\. Nếu đã cấu hình thông báo nội bộ, hệ thống gửi thông báo cho công ty.

8\. Website trả về thông báo thành công hoặc thất bại.

### 6.3.3 Luồng người quản trị truy cập hệ thống

1\. Người dùng nội bộ truy cập tên miền quản trị.

2\. Lớp bảo vệ bên ngoài kiểm tra người đó có được phép vào hay không.

3\. Nếu được phép, màn hình đăng nhập mới hiển thị.

4\. Người dùng nhập tài khoản và mật khẩu.

5\. Hệ thống kiểm tra thông tin đăng nhập, trạng thái tài khoản và quyền hạn.

6\. Nếu hợp lệ, người dùng vào khu quản trị phù hợp.

7\. Mọi thao tác quan trọng đều được ghi vào nhật ký thay đổi.

### 6.3.4 Luồng lưu nội dung trong quản trị

1\. Người dùng mở màn hình chỉnh sửa.

2\. Nhập hoặc sửa dữ liệu.

3\. Hệ thống kiểm tra dữ liệu bắt buộc.

4\. Hệ thống kiểm tra trùng hoặc vi phạm quy tắc nếu có.

5\. Nếu hợp lệ, dữ liệu được lưu vào cơ sở dữ liệu.

6\. Hệ thống cập nhật trạng thái duyệt hoặc trạng thái xuất bản tùy quyền.

7\. Hệ thống ghi nhật ký thay đổi.

### 6.3.5 Luồng tải hình ảnh và tài liệu

1\. Người dùng mở khu tải tệp.

2\. Hệ thống kiểm tra định dạng và dung lượng.

3\. Tệp hợp lệ được đưa lên kho lưu trữ riêng.

4\. Hệ thống lưu thông tin tệp và gắn với đối tượng liên quan.

5\. Website công khai chỉ hiển thị tệp đã được lưu chính thức.

### 6.3.6 Luồng nhập dữ liệu từ nguồn ngoài

1\. Người quản lý nhập dữ liệu tạo lô nhập.

2\. Tải file nguồn lên.

3\. Hệ thống lưu file gốc và đọc từng dòng vào khu dữ liệu gốc.

4\. Hệ thống chuẩn hóa, gom nhóm, phát hiện lỗi và xung đột.

5\. Dữ liệu được chia sang khu nhóm sản phẩm chờ duyệt và khu biến thể chờ duyệt.

6\. Người có trách nhiệm rà soát, sửa và xử lý xung đột.

7\. Người có quyền cuối cùng đưa dữ liệu đã duyệt lên dữ liệu chính thức.

8\. Toàn bộ quá trình được ghi lại để truy nguyên.

## 6.4 Nguyên tắc kiến trúc chi tiết

### 6.4.1 Tách biệt rõ phần công khai và phần nội bộ

Khách ngoài không được nhìn thấy giao diện quản trị. Trang quản trị không được đặt cùng đường dẫn với website công khai. Mỗi phần có cách truy cập và mức bảo vệ riêng.

### 6.4.2 Dữ liệu phải đi qua lớp kiểm soát

Không cho khách ngoài ghi thẳng dữ liệu vào cơ sở dữ liệu hoặc gọi trực tiếp các thao tác nội bộ quan trọng. Mọi dữ liệu công khai hoặc dữ liệu do khách gửi vào đều phải đi qua lớp xử lý phía máy chủ.

### 6.4.3 Tệp phải tách khỏi ứng dụng

Ảnh và tài liệu bản chính thức không được lưu trong thư mục cục bộ của ứng dụng. Tách tệp khỏi ứng dụng giúp tránh mất dữ liệu khi cập nhật hệ thống hoặc khởi động lại máy chủ.

### 6.4.4 Dữ liệu phải truy nguyên được

Mọi dữ liệu nhập từ nguồn ngoài phải truy được về file và dòng gốc. Mọi chỉnh sửa nội bộ phải biết ai sửa, sửa lúc nào và đã sửa gì.

### 6.4.5 Đường dẫn sản phẩm phải ổn định

Đường dẫn sản phẩm không được phụ thuộc đường dẫn danh mục. Điều này giúp dù đổi danh mục hay đổi cấu trúc menu thì đường dẫn sản phẩm vẫn ổn định và không làm gãy liên kết cũ.

### 6.4.6 Thao tác nguy hiểm phải có xác nhận

Các thao tác như xuất bản, xóa, đổi đường dẫn, thay đổi tài khoản, đưa dữ liệu chờ duyệt lên chính thức đều phải có xác nhận rõ. Mục tiêu là giảm tối đa rủi ro bấm nhầm.

### 6.4.7 Thiết kế phải nghĩ cho công ty nhỏ

Toàn bộ hệ thống phải ưu tiên ít bước bấm, tên gọi dễ hiểu, bố cục sáng sủa và có cảnh báo đúng chỗ. Đây không phải hệ thống dành cho đội IT chuyên nghiệp mà là cho doanh nghiệp nhỏ dùng hằng ngày.

# 7. DỮ LIỆU SẢN PHẨM VÀ QUY TRÌNH NHẬP DỮ LIỆU

Phần này được viết theo nguyên tắc không phụ thuộc riêng vào file Excel hiện tại. File Excel mà công ty đang có chỉ là một nguồn đầu vào, không phải nền tảng duy nhất để quyết định cấu trúc dữ liệu của hệ thống.

## 7.1 Nguyên tắc chung của dữ liệu sản phẩm

Dữ liệu sản phẩm của Song Thanh về lâu dài có thể tới từ nhiều nguồn khác nhau: file Excel hiện có, file mới trong tương lai, tài liệu từ nhà cung cấp, dữ liệu nhập tay trong quản trị, hình ảnh và tài liệu được bổ sung dần. Vì vậy hệ thống phải có mô hình dữ liệu chuẩn riêng, rồi từ đó ánh xạ các nguồn đầu vào vào mô hình đó.

## 7.2 Các nguồn dữ liệu có thể có

-   File Excel hiện tại.

-   File Excel mới trong tương lai.

-   Tài liệu từ nhà cung cấp.

-   Dữ liệu nhập tay trực tiếp trong quản trị.

-   Hình ảnh và tài liệu được bổ sung về sau.

## 7.3 Mô hình dữ liệu chuẩn của sản phẩm

Hệ thống sản phẩm phải dựa trên các thực thể chuẩn sau: danh mục sản phẩm, thương hiệu, nhóm sản phẩm gốc, biến thể sản phẩm, thông số kỹ thuật chung, thuộc tính riêng theo biến thể, hình ảnh sản phẩm và tài liệu kỹ thuật.

## 7.4 Nhóm sản phẩm gốc là gì

Nhóm sản phẩm gốc là đơn vị chính để hiển thị ra ngoài website và tối ưu hiển thị trên công cụ tìm kiếm. Nó đại diện cho một họ sản phẩm hoặc một dòng sản phẩm có nhiều model / cấu hình bên trong.

Một nhóm sản phẩm gốc bắt buộc phải có tối thiểu: tên sản phẩm, đường dẫn rút gọn, danh mục chính, mô tả ngắn, ảnh đại diện, trạng thái duyệt và trạng thái xuất bản.

## 7.5 Biến thể sản phẩm là gì

Biến thể sản phẩm là các model, cấu hình hoặc phiên bản cụ thể nằm trong cùng một nhóm sản phẩm gốc. Ví dụ khác công suất, khác kích thước, khác điện áp, khác mã hàng nhưng vẫn thuộc cùng một họ sản phẩm.

Mỗi biến thể có thể có: mã ngoài, mã sản phẩm, mã mẫu, tên biến thể, mô tả chi tiết riêng, thuộc tính kỹ thuật riêng, trạng thái hiển thị và thứ tự hiển thị.

## 7.6 Dữ liệu bắt buộc và dữ liệu tùy chọn

### 7.6.1 Để công khai một nhóm sản phẩm

-   Tên sản phẩm.

-   Đường dẫn rút gọn.

-   Danh mục chính.

-   Mô tả ngắn.

-   Ảnh đại diện.

### 7.6.2 Để lưu một biến thể

-   Thuộc nhóm sản phẩm gốc nào.

-   Tên biến thể hoặc mã nhận diện rõ.

-   Mã ngoài nếu là dữ liệu nhập từ nguồn ngoài.

### 7.6.3 Dữ liệu nên có thêm

-   Thương hiệu.

-   Mô tả chi tiết.

-   Bộ ảnh.

-   Tài liệu kỹ thuật.

-   Ứng dụng.

-   Ghi chú kỹ thuật.

## 7.7 Quy trình nhập dữ liệu bắt buộc

1\. Tiếp nhận nguồn dữ liệu.

2\. Lưu file hoặc dữ liệu gốc.

3\. Tách thành từng dòng hoặc từng bản ghi gốc.

4\. Chuẩn hóa cách viết, khoảng trắng, kiểu mã.

5\. Gom thành nhóm sản phẩm gốc.

6\. Tách biến thể.

7\. Phát hiện dữ liệu trùng.

8\. Phát hiện xung đột dữ liệu.

9\. Đưa vào khu chờ duyệt.

10\. Rà soát và xử lý thủ công.

11\. Đưa dữ liệu đã duyệt vào dữ liệu chính thức.

## 7.8 Khu dữ liệu nhập bắt buộc

### 7.8.1 Lô nhập

Lưu thông tin từng lần nhập dữ liệu: tên file, người tải lên, ngày tạo, trạng thái, tổng số dòng, số lỗi và số xung đột.

### 7.8.2 Dữ liệu gốc

Lưu nguyên trạng dữ liệu đầu vào theo từng dòng hoặc từng bản ghi để truy nguyên.

### 7.8.3 Nhóm sản phẩm chờ duyệt

Lưu các nhóm sản phẩm đã được hệ thống gom và chuẩn hóa tạm thời.

### 7.8.4 Biến thể chờ duyệt

Lưu các biến thể được tách ra từ dữ liệu đầu vào và chờ kiểm tra.

### 7.8.5 Xung đột dữ liệu

Lưu các dòng mà hệ thống không thể tự quyết định, ví dụ trùng mã ngoài nhưng khác nội dung cốt lõi hoặc không xác định được thuộc nhóm nào.

## 7.9 Mã ngoài

Mã ngoài là mã bắt buộc cho dữ liệu nhập từ file hoặc từ nguồn ngoài. Mã ngoài dùng để chống trùng, truy về nguồn gốc và hỗ trợ cập nhật đúng bản ghi cũ khi nhập lại.

## 7.10 Nguyên tắc nhập dữ liệu chi tiết

-   Không nhập trực tiếp dữ liệu thô vào dữ liệu chính thức.

-   Không cho dữ liệu lỗi đi tiếp.

-   Không cho dữ liệu chưa duyệt công khai.

-   Không tạo mới vô điều kiện.

-   Mọi lô nhập phải chạy lại được mà không tạo rác.

-   Mọi xung đột phải được ghi nhận và xử lý rõ ràng, không bỏ qua âm thầm.

# 8. VAI TRÒ VÀ QUYỀN HẠN TRONG HỆ THỐNG

Phần này mô tả vai trò và quyền hạn của hệ thống theo hai góc nhìn: góc nhìn logic để hệ thống đủ chặt, và góc nhìn triển khai thực tế để công ty nhỏ vẫn dùng được.

## 8.1 Nguyên tắc phân vai

Hệ thống vẫn cần phân vai để an toàn và rõ trách nhiệm, nhưng việc cấp tài khoản thực tế phải tối giản. Không giả định công ty có đầy đủ phòng ban như doanh nghiệp lớn.

## 8.2 Mô hình dùng thực tế nên áp dụng

### 8.2.1 Trường hợp chỉ có giám đốc dùng

Khi chỉ có giám đốc sử dụng, hệ thống phải cho phép một tài khoản quyền cao nhất làm được toàn bộ công việc cần thiết. Tuy nhiên, để tránh rủi ro bấm nhầm, các thao tác quan trọng vẫn phải có xác nhận và cảnh báo rõ ràng.

### 8.2.2 Trường hợp giám đốc + 1 người hỗ trợ

Đây là mô hình phù hợp nhất. Giám đốc chịu trách nhiệm duyệt và quyết định cuối cùng. Người hỗ trợ nhập nội dung, sản phẩm, tài liệu, chỉnh các phần thường xuyên thay đổi và chuyển trạng thái chờ duyệt.

### 8.2.3 Trường hợp giám đốc + 2 người hỗ trợ

Khi công ty có thêm một người theo dõi khách, có thể tách thêm tài khoản kinh doanh để xử lý liên hệ và báo giá. Tuy nhiên, điều này chỉ là mở rộng trong nội bộ chứ không làm thay đổi kiến trúc chung.

## 8.3 Các vai trò logic của hệ thống

### 8.3.1 Giám đốc / quản trị cao nhất

Đây là vai trò có quyền cao nhất. Vai trò này được dùng cho người ra quyết định cuối cùng và chịu trách nhiệm phê duyệt hoặc xuất bản nội dung.

-   Xem toàn bộ hệ thống.

-   Duyệt và xuất bản nội dung.

-   Duyệt dữ liệu nhập.

-   Thay đổi người dùng.

-   Thay đổi thông tin công ty.

-   Xóa dữ liệu nếu cần.

-   Thay đổi chuyển hướng liên kết.

### 8.3.2 Người hỗ trợ nội dung

Vai trò này dành cho người cập nhật các phần nội dung doanh nghiệp và truyền thông cơ bản.

-   Sửa trang chủ.

-   Sửa giới thiệu công ty.

-   Sửa banner.

-   Sửa dự án.

-   Sửa dịch vụ.

-   Sửa đối tác.

-   Sửa chứng chỉ.

-   Lưu bản nháp.

-   Chuyển chờ duyệt.

Không có quyền tự xuất bản nếu không được cấp thêm, không có quyền đổi quyền người dùng và không có quyền xóa dữ liệu quan trọng.

### 8.3.3 Người hỗ trợ sản phẩm

Vai trò này dành cho người nhập và chỉnh dữ liệu sản phẩm.

-   Sửa danh mục.

-   Sửa thương hiệu.

-   Tạo nhóm sản phẩm.

-   Tạo biến thể.

-   Thêm thông số kỹ thuật.

-   Thêm tài liệu kỹ thuật.

-   Lưu bản nháp.

-   Chuyển chờ duyệt.

### 8.3.4 Bộ phận kinh doanh

Vai trò này dành cho người theo dõi khách hàng gửi vào từ website.

-   Xem liên hệ.

-   Xem yêu cầu báo giá.

-   Thêm ghi chú.

-   Đổi trạng thái xử lý.

-   Sao chép nhanh thông tin để liên hệ khách.

Không có quyền sửa sản phẩm, không có quyền sửa nội dung website và không có quyền đổi cấu hình hệ thống.

### 8.3.5 Người quản lý nhập dữ liệu

Vai trò này dành cho người chịu trách nhiệm thao tác với file dữ liệu và khu chờ duyệt.

-   Tạo lô nhập.

-   Kiểm tra lỗi.

-   Xử lý xung đột.

-   Đưa dữ liệu đã duyệt lên chính thức.

## 8.4 Khuyến nghị triển khai thực tế

Đối với Song Thanh, mô hình nên dùng là: 1 tài khoản giám đốc, 1 tài khoản hỗ trợ nội dung và sản phẩm, và 1 tài khoản kinh doanh nếu công ty có nhu cầu tách riêng việc xử lý khách. Nếu chưa đủ người, hệ thống vẫn phải chạy được chỉ với tài khoản giám đốc.

# 9. TRẠNG THÁI DUYỆT NỘI DUNG

Phần này phải đủ chặt để người dùng nội bộ ít hiểu công nghệ vẫn không làm dữ liệu ra ngoài một cách bừa bãi. Trạng thái duyệt không được xem là phần phụ, mà là lớp bảo vệ bắt buộc của hệ thống.

## 9.1 Mục tiêu của trạng thái duyệt

-   Ngăn dữ liệu chưa kiểm tra xuất hiện ra ngoài.

-   Cho phép sửa dần nội dung một cách an toàn.

-   Buộc nội dung quan trọng phải được người có quyền kiểm trước khi công khai.

## 9.2 Các trạng thái chính thức

### 9.2.1 Bản nháp

Là trạng thái của nội dung mới tạo hoặc đang sửa. Nội dung ở trạng thái này chỉ dùng trong quản trị, chưa được coi là sẵn sàng cho công khai.

### 9.2.2 Chờ duyệt

Là trạng thái của nội dung đã được nhập hoặc sửa xong bước đầu và đang chờ người có trách nhiệm kiểm tra. Nội dung này vẫn chưa được phép công khai.

### 9.2.3 Đã duyệt

Là trạng thái của nội dung đã được xác nhận là đủ chất lượng để công khai. Tuy nhiên, đã duyệt chưa đồng nghĩa với đang hiển thị ra ngoài nếu công ty muốn chọn thời điểm xuất bản riêng.

### 9.2.4 Đã xuất bản

Là trạng thái của nội dung đang hiển thị công khai trên website.

### 9.2.5 Lưu trữ

Là trạng thái của nội dung không còn công khai nhưng vẫn giữ lại để tra cứu, không xóa khỏi hệ thống.

## 9.3 Ai được đổi trạng thái nào

-   Người hỗ trợ chỉ được đưa từ bản nháp sang chờ duyệt.

-   Chỉ giám đốc hoặc người được ủy quyền mới được chuyển sang đã duyệt hoặc đã xuất bản.

-   Nội dung đã xuất bản nếu sửa lớn phải quay lại chờ duyệt.

## 9.4 Quy tắc thắt chặt bắt buộc

-   Không bỏ qua bước chờ duyệt ở dữ liệu quan trọng.

-   Không xuất bản nếu thiếu dữ liệu bắt buộc.

-   Không đưa dữ liệu nhập từ file ra ngoài nếu chưa duyệt thủ công.

-   Không xóa dữ liệu đã xuất bản mà không có xác nhận lần hai.

## 9.5 Dữ liệu nào bắt buộc phải áp dụng quy trình duyệt

-   Trang chủ và các khối chính của trang chủ.

-   Trang giới thiệu công ty.

-   Nhóm sản phẩm gốc.

-   Dự án.

-   Dịch vụ / giải pháp.

-   Banner công khai.

-   Thông tin công ty nếu có ảnh hưởng trực tiếp tới khách như hotline, email, địa chỉ.

# 10. NHẬT KÝ THEO DÕI THAY ĐỔI

## 10.1 Mục tiêu

Hệ thống phải biết được:

-   ai sửa

-   sửa cái gì

-   sửa từ giá trị nào

-   sửa thành giá trị nào

-   sửa lúc nào

## 10.2 Áp dụng cho

-   sản phẩm

-   biến thể

-   danh mục

-   trang nội dung

-   dự án

-   dịch vụ

-   tài liệu kỹ thuật

-   chuyển hướng liên kết

-   thông tin công ty nếu cần

## 10.3 Dữ liệu cần lưu

-   loại dữ liệu

-   mã dữ liệu

-   người thay đổi

-   hành động

-   dữ liệu trước

-   dữ liệu sau

-   trường thay đổi

-   thời gian thay đổi

# 11. QUẢN LÝ HÌNH ẢNH VÀ TÀI LIỆU

## 11.1 Nguyên tắc

-   không lưu bản chính thức trong thư mục cục bộ của chương trình

-   mọi tệp phải ở kho riêng

-   mọi tệp phải gắn với dữ liệu liên quan

-   tệp công khai phải đi qua lớp tăng tốc

## 11.2 Loại tệp quản lý

-   ảnh sản phẩm

-   bộ ảnh sản phẩm

-   tài liệu kỹ thuật

-   catalogue

-   chứng chỉ

-   hồ sơ năng lực

-   logo đối tác

-   banner

## 11.3 Tệp mồ côi

Hệ thống phải có quy trình định kỳ:

-   quét kho tệp

-   đối chiếu với dữ liệu hệ thống

-   đánh dấu tệp mồ côi

-   chỉ xóa sau thời gian chờ an toàn

# 12. ĐẶC TẢ MÀN HÌNH BÊN NGOÀI CHO KHÁCH XEM

Phần này đặc tả chi tiết các màn hình công khai theo hướng đủ để thiết kế giao diện và lập trình. Mỗi màn hình phải được hiểu theo cả hai góc nhìn: khách nhìn thấy gì và khách sẽ thao tác ra sao.

## 12.1 Quy tắc chung cho toàn bộ khu công khai

-   Đầu trang luôn có logo, menu, hotline, ô tìm kiếm và nút liên hệ nhanh.

-   Chân trang luôn có thông tin công ty, liên kết quan trọng và cách liên hệ.

-   Biểu mẫu phải ngắn gọn, rõ nghĩa, dễ điền.

-   Trên điện thoại phải ưu tiên nút gọi điện và Zalo trong vùng dễ bấm.

## 12.2 Trang chủ

### 12.2.1 Mục tiêu của trang chủ

Trang chủ là nơi tạo ấn tượng đầu tiên. Mục tiêu là giúp khách hiểu công ty làm gì, có nhóm sản phẩm nào, có năng lực ra sao và biết cách liên hệ chỉ trong vài giây đầu.

### 12.2.2 Bố cục tổng thể của trang chủ

-   Khối 1: đầu trang cố định.

-   Khối 2: khối giới thiệu đầu trang.

-   Khối 3: khối nhóm sản phẩm chính.

-   Khối 4: khối giới thiệu công ty.

-   Khối 5: khối sản phẩm nổi bật.

-   Khối 6: khối dự án hoặc năng lực.

-   Khối 7: khối đối tác / thương hiệu.

-   Khối 8: khối lời kêu gọi liên hệ.

-   Khối 9: chân trang.

### 12.2.3 Thành phần chi tiết của từng khối

Đầu trang phải có logo, menu chính, hotline, ô tìm kiếm nhỏ và nút yêu cầu báo giá. Khối giới thiệu đầu trang phải có tiêu đề lớn, mô tả ngắn, nút xem sản phẩm, nút liên hệ và một hình ảnh đủ mạnh để tạo cảm giác doanh nghiệp thật.

Khối nhóm sản phẩm chính phải dùng các thẻ rõ ràng, mỗi thẻ gồm ảnh hoặc biểu tượng, tên nhóm, mô tả ngắn và nút xem thêm. Khối giới thiệu công ty phải tóm tắt doanh nghiệp, điểm mạnh chính và có hình ảnh thật. Khối sản phẩm nổi bật phải dẫn khách đi tiếp sang trang sản phẩm. Khối dự án hoặc năng lực phải cho khách cảm giác công ty đã làm việc thật, không chỉ đăng sản phẩm suông.

### 12.2.4 Luồng thao tác trên trang chủ

-   Từ trang chủ đi sang danh mục sản phẩm.

-   Từ trang chủ đi sang chi tiết sản phẩm nổi bật.

-   Từ trang chủ đi sang giới thiệu công ty.

-   Từ trang chủ đi sang dự án, dịch vụ hoặc đối tác.

-   Từ trang chủ mở cửa sổ yêu cầu báo giá nhanh.

### 12.2.5 Cửa sổ bật lên của trang chủ

Cửa sổ chính là cửa sổ yêu cầu báo giá nhanh. Cửa sổ này phải có các trường: họ tên, số điện thoại, email, tên công ty, nội dung và nút gửi. Cửa sổ phải có thông báo thành công / thất bại rõ ràng.

## 12.3 Trang giới thiệu công ty

### 12.3.1 Mục tiêu

Giúp khách xác nhận đây là doanh nghiệp thật, có năng lực thật, có định hướng và có hình ảnh hoạt động thật.

### 12.3.2 Bố cục

-   Tiêu đề và dẫn đường.

-   Khối giới thiệu công ty.

-   Khối lĩnh vực hoạt động.

-   Khối năng lực hoặc điểm mạnh.

-   Khối hình ảnh thực tế.

-   Khối chứng chỉ.

-   Khối đối tác.

-   Khối kêu gọi liên hệ.

### 12.3.3 Hành vi và popup

Nếu có bộ ảnh chứng chỉ hoặc hình ảnh lớn, khi bấm vào phải mở được cửa sổ xem ảnh lớn. Cuối trang phải có nút liên hệ hoặc yêu cầu báo giá để kéo khách sang hành động tiếp theo.

## 12.4 Trang danh mục sản phẩm

### 12.4.1 Mục tiêu

Giúp khách nhìn tổng quan tất cả nhóm sản phẩm mà công ty đang kinh doanh, không cần đi sâu ngay vào từng sản phẩm.

### 12.4.2 Bố cục

-   Tiêu đề trang và mô tả ngắn.

-   Dẫn đường.

-   Lưới danh mục cấp 1.

-   Trong mỗi danh mục có thể hiển thị gợi ý danh mục cấp 2.

### 12.4.3 Hành vi

Khi bấm vào một danh mục, khách được đưa sang trang danh sách sản phẩm của danh mục đó. Trên điện thoại, danh mục phải hiển thị gọn, dễ bấm và không bị quá dày chữ.

## 12.5 Trang danh sách sản phẩm

### 12.5.1 Mục tiêu

Giúp khách duyệt nhanh, lọc nhanh và tìm được nhóm sản phẩm cụ thể mà không bị lạc trong quá nhiều mục.

### 12.5.2 Bố cục

-   Đầu trang phụ có tên danh mục và mô tả ngắn.

-   Breadcrumb.

-   Thanh tìm kiếm trong phạm vi nhóm hiện tại.

-   Khu bộ lọc.

-   Danh sách sản phẩm dạng lưới.

-   Phân trang.

### 12.5.3 Bộ lọc

Bộ lọc nên ưu tiên những thứ khách hay dùng thật: thương hiệu, nhóm con nếu có, một số trạng thái nổi bật nếu phù hợp dữ liệu. Không nên nhồi quá nhiều bộ lọc hình thức nếu dữ liệu thực tế chưa đủ sạch.

### 12.5.4 Thẻ sản phẩm

Mỗi thẻ sản phẩm phải có ảnh rõ, tên sản phẩm, thương hiệu, mô tả ngắn tối đa khoảng 2 dòng, nút xem chi tiết và nút yêu cầu báo giá.

### 12.5.5 Luồng và popup

Từ trang này khách có thể mở chi tiết sản phẩm hoặc mở cửa sổ báo giá nhanh theo sản phẩm đang xem. Bộ lọc và từ khóa nên được giữ lại khi khách quay lại trang danh sách để họ không phải chọn lại từ đầu.

## 12.6 Trang chi tiết sản phẩm

### 12.6.1 Mục tiêu

Làm khách tin sản phẩm có thật, hiểu sản phẩm có phù hợp hay không và bấm liên hệ nếu quan tâm.

### 12.6.2 Bố cục tổng thể

-   Khối thông tin đầu: breadcrumb, tên sản phẩm, thương hiệu, danh mục, mô tả ngắn, nút báo giá, nút gọi ngay.

-   Khối bộ ảnh.

-   Khối mô tả chi tiết và ứng dụng.

-   Khối biến thể.

-   Khối thông số kỹ thuật theo nhóm.

-   Khối tài liệu tải xuống.

-   Khối sản phẩm liên quan.

-   Khối liên hệ nhanh.

### 12.6.3 Quy định chi tiết cho khối biến thể

Khối biến thể là phần rất quan trọng. Trên máy tính, nên hiển thị dạng bảng với các cột đủ ngắn gọn để dễ đọc. Trên máy tính bảng có thể cuộn ngang nếu nhiều cột. Trên điện thoại, ưu tiên hiển thị dạng thẻ hoặc khối mở rộng, tránh ép thành bảng dày đặc khó xem.

### 12.6.4 Quy định chi tiết cho thông số kỹ thuật

Thông số kỹ thuật phải chia nhóm, không được đổ một khối chữ dài. Mỗi nhóm nên có tiêu đề rõ ràng. Nếu quá nhiều thông số thì chia theo cụm hợp lý như kích thước, điện áp, công suất, vật liệu, ứng dụng, tiêu chuẩn.

### 12.6.5 Popup và hành vi

Trang chi tiết sản phẩm phải có ít nhất 2 loại popup: xem ảnh lớn và báo giá theo sản phẩm. Nếu công ty muốn nhắc trước khi tải tài liệu thì có thể thêm popup xác nhận tải tài liệu.

## 12.7 Trang dịch vụ / giải pháp

Trang này phải có tiêu đề, nội dung mô tả, hình minh họa, các điểm nổi bật và nút liên hệ. Mục tiêu là cho khách thấy công ty không chỉ bán hàng mà còn hiểu cách ứng dụng hoặc triển khai trong thực tế.

## 12.8 Trang dự án

Trang dự án phải có cả danh sách dự án và trang chi tiết dự án. Danh sách dự án phải cho thấy tên dự án, địa điểm, năm và ảnh đại diện. Trang chi tiết phải có mô tả, bộ ảnh, sản phẩm liên quan nếu có và nút liên hệ.

## 12.9 Trang đối tác / chứng chỉ

Đây là khu tăng niềm tin. Đối tác có thể hiển thị dạng logo. Chứng chỉ có thể hiển thị dạng danh sách hoặc thư viện ảnh có thể bấm xem lớn.

## 12.10 Trang liên hệ

Trang liên hệ phải đặt biểu mẫu ở vị trí dễ thấy, đồng thời hiển thị rõ địa chỉ, hotline, email, giờ làm việc và bản đồ. Trên điện thoại, biểu mẫu nên nằm trước để khách không phải cuộn quá nhiều.

## 12.11 Trang kết quả tìm kiếm

Phải hiển thị rõ từ khóa, số lượng kết quả, danh sách kết quả và nếu có thể thì nhóm kết quả theo sản phẩm, nội dung hoặc dự án. Khi không có kết quả, phải có gợi ý tìm kiếm khác hoặc dẫn về danh mục.

## 12.12 Trang lỗi không tìm thấy

Trang này không được là trang trắng với một dòng báo lỗi. Nó phải có thông báo rõ, nút về trang chủ, ô tìm kiếm và gợi ý một số nhóm sản phẩm phổ biến.

# 13. QUY ĐỊNH HIỂN THỊ THÍCH ỨNG

## 13.1 Mốc chiều rộng màn hình

-   điện thoại nhỏ: 360 đến 479

-   điện thoại lớn: 480 đến 767

-   máy tính bảng: 768 đến 1023

-   máy tính: từ 1024 trở lên

## 13.2 Quy tắc bố cục

-   điện thoại: 1 cột

-   máy tính bảng: 2 cột nếu phù hợp

-   máy tính: nhiều cột theo lưới

## 13.3 Bảng biến thể

-   máy tính: bảng đầy đủ

-   máy tính bảng: bảng cuộn ngang nếu nhiều cột

-   điện thoại: dạng thẻ hoặc cuộn ngang có chỉ dẫn

# 14. ĐẶC TẢ MÀN HÌNH TRANG QUẢN TRỊ

Phần này mô tả chi tiết hơn các màn quản trị để đủ cho việc thiết kế và lập trình. Khu quản trị không được chỉ dừng ở mức liệt kê tên màn hình, mà phải rõ người dùng nhìn thấy gì, thao tác gì và dữ liệu được kiểm tra ra sao.

## 14.1 Quy tắc chung cho toàn bộ khu quản trị

-   Cột trái là menu chức năng.

-   Thanh trên có tiêu đề màn hình, người dùng hiện tại, nút đăng xuất.

-   Khu nội dung chính phải rõ ràng, không để dính quá nhiều khối vào nhau.

-   Các màn hình dài phải chia khu, chia tab hoặc chia bước rõ ràng.

-   Mọi thao tác nguy hiểm phải có xác nhận.

## 14.2 Màn đăng nhập

Màn đăng nhập chỉ nên có những thành phần cần thiết: tên hệ thống, tài khoản, mật khẩu, nút đăng nhập, thông báo lỗi. Không cần phô trương nhiều nội dung vì đây là màn nội bộ.

## 14.3 Bảng điều khiển

Bảng điều khiển phải cho người dùng nội bộ thấy nhanh: số liên hệ mới, số báo giá mới, số sản phẩm đã xuất bản, số dữ liệu đang chờ duyệt, số lô nhập đang xử lý và các hoạt động gần đây. Mục tiêu của màn này là giúp người dùng không bị lạc khi vừa đăng nhập.

## 14.4 Màn quản lý thông tin website

Đây phải là một biểu mẫu tổng, gom các thông tin hay sửa như tên công ty, tên pháp lý, hotline, điện thoại, email, địa chỉ, bản đồ, giờ làm việc, logo, biểu tượng website và mạng xã hội. Khi sửa xong phải có nút lưu rõ ràng và có cảnh báo nếu rời đi khi chưa lưu.

## 14.5 Màn quản lý menu

Màn này phải có danh sách menu và màn sửa menu. Màn sửa menu nên cho kéo thả thứ tự, tạo mục con, đổi loại liên kết và bật tắt hiển thị. Việc thêm mục menu nên dùng popup riêng để người dùng không bị rối.

## 14.6 Màn quản lý trang nội dung

Màn danh sách phải có các cột cơ bản như tiêu đề, đường dẫn, trạng thái duyệt, trạng thái xuất bản, ngày cập nhật, người sửa gần nhất. Màn tạo / sửa phải có tiêu đề, mô tả ngắn, nội dung chính, ảnh đại diện, tối ưu hiển thị và trạng thái.

## 14.7 Màn quản lý danh mục

Màn danh sách phải có tên danh mục, danh mục cha, cấp, trạng thái, số sản phẩm, thứ tự và hành động. Màn tạo / sửa phải chặn xóa nếu danh mục còn sản phẩm hoặc còn danh mục con.

## 14.8 Màn quản lý thương hiệu

Màn này phải có logo, tên thương hiệu, đường dẫn, trạng thái và số sản phẩm đang dùng thương hiệu đó. Nếu thương hiệu đang được dùng thì khi xóa phải có cảnh báo mạnh.

## 14.9 Màn quản lý nhóm sản phẩm

Đây là một trong những màn quan trọng nhất của toàn bộ hệ thống. Màn này không được làm theo kiểu một biểu mẫu rất dài cuộn vô tận. Màn này phải dùng dạng tab hoặc chia khối rõ ràng.

### 14.9.1 Cấu trúc tab bắt buộc

-   Tab 1: thông tin cơ bản.

-   Tab 2: nội dung giới thiệu.

-   Tab 3: hình ảnh.

-   Tab 4: biến thể.

-   Tab 5: thông số chung.

-   Tab 6: tài liệu.

-   Tab 7: tối ưu hiển thị.

### 14.9.2 Luồng thêm biến thể

1\. Người dùng mở tab Biến thể.

2\. Bấm nút Thêm biến thể.

3\. Hệ thống mở popup thêm biến thể.

4\. Người dùng nhập tên biến thể, mô tả chi tiết riêng nếu có, mã ngoài, mã sản phẩm, mã mẫu, trạng thái, thứ tự và các thuộc tính riêng.

5\. Bấm Lưu.

6\. Hệ thống kiểm tra dữ liệu bắt buộc và dữ liệu trùng.

7\. Nếu hợp lệ, biến thể xuất hiện trong danh sách của sản phẩm.

### 14.9.3 Luồng thêm thông số

1\. Người dùng mở tab Thông số chung.

2\. Tạo nhóm thông số nếu chưa có.

3\. Thêm từng dòng thông số vào nhóm.

4\. Lưu lại.

5\. Hệ thống ghi nhận thứ tự hiển thị và trạng thái.

### 14.9.4 Luồng thêm tài liệu

1\. Người dùng mở tab Tài liệu.

2\. Bấm Thêm tài liệu.

3\. Chọn hoặc tải tệp.

4\. Nhập tên tài liệu, loại tài liệu, phiên bản, trạng thái công khai.

5\. Lưu.

## 14.10 Màn quản lý biến thể riêng

Ngoài việc sửa biến thể trong màn nhóm sản phẩm, hệ thống phải có màn danh sách biến thể riêng để rà soát toàn cục. Màn này đặc biệt hữu ích khi cần tìm lỗi mã ngoài, trùng mã sản phẩm hoặc rà một dòng sản phẩm theo thương hiệu.

## 14.11 Màn quản lý tài liệu kỹ thuật

Màn này phải hiển thị tên tài liệu, loại, sản phẩm liên quan, phiên bản, ngày cập nhật, trạng thái công khai và hành động. Việc chọn tệp phải dùng popup chọn tệp hoặc tải mới.

## 14.12 Màn quản lý dịch vụ, dự án, đối tác, chứng chỉ, bài viết

Các màn này có cấu trúc gần giống nhau: danh sách, tạo / sửa, trạng thái duyệt, trạng thái xuất bản, chọn ảnh hoặc tệp, và các nút xuất bản / lưu trữ / xóa có xác nhận.

## 14.13 Màn quản lý liên hệ và báo giá

Mỗi màn phải có danh sách, màn chi tiết, khu ghi chú nội bộ, khu đổi trạng thái xử lý và nút sao chép nhanh thông tin. Mục tiêu là giúp người theo dõi khách xử lý nhanh mà không phải mở quá nhiều màn hình khác.

## 14.14 Màn quản lý tệp

Màn này phải cho phép xem trước tệp, biết tệp đang được dùng ở đâu, lọc theo loại tệp và chặn xóa khi tệp còn đang được sử dụng.

## 14.15 Màn nhập dữ liệu

Đây là màn rất quan trọng vì dữ liệu đầu vào của công ty không sạch tuyệt đối. Màn này phải có rõ: danh sách lô nhập, dữ liệu gốc, nhóm sản phẩm chờ duyệt, biến thể chờ duyệt, xung đột dữ liệu và các nút xử lý / đưa lên chính thức.

## 14.16 Màn chuyển hướng liên kết

Màn này phải hiển thị đường dẫn cũ, đường dẫn mới, trạng thái và cho phép tạo / sửa / xóa. Khi tạo vòng lặp chuyển hướng, hệ thống phải chặn và báo lỗi rõ.

## 14.17 Màn người dùng và quyền hạn

Màn này phải có danh sách người dùng, vai trò, trạng thái, lần đăng nhập gần nhất, và các thao tác đặt lại mật khẩu, khóa tài khoản, chỉnh vai trò. Đây là màn chỉ người có quyền rất cao mới được dùng.

## 14.18 Màn nhật ký hệ thống

Màn này phải cho xem được danh sách thay đổi, biết ai đã sửa gì, vào lúc nào, và có thể mở chi tiết để xem dữ liệu trước và sau khi thay đổi.

# 15. LUỒNG MÀN HÌNH THEO TỪNG VAI TRÒ

Phần này mô tả luồng màn hình thực tế theo từng vai trò để người thiết kế, người lập trình và người kiểm thử cùng hình dung đúng. Đây là phần không được viết quá ngắn, vì nếu ngắn thì sẽ rất khó lập trình đúng flow người dùng.

## 15.1 Luồng của khách ngoài

### 15.1.1 Luồng tìm sản phẩm

1\. Vào trang chủ.

2\. Chọn nhóm sản phẩm hoặc nhập từ khóa tìm kiếm.

3\. Tới trang danh sách sản phẩm.

4\. Lọc theo thương hiệu hoặc nhóm con nếu cần.

5\. Mở chi tiết sản phẩm.

6\. Xem biến thể, thông số, tài liệu.

7\. Bấm yêu cầu báo giá hoặc liên hệ nếu phù hợp.

### 15.1.2 Luồng tìm hiểu công ty

1\. Vào trang chủ.

2\. Chuyển sang trang giới thiệu công ty.

3\. Xem thêm dự án, chứng chỉ, đối tác.

4\. Chuyển sang trang liên hệ khi có nhu cầu.

### 15.1.3 Luồng gửi liên hệ

1\. Mở trang liên hệ hoặc popup liên hệ nhanh.

2\. Điền thông tin.

3\. Gửi.

4\. Nhận thông báo thành công hoặc thất bại.

### 15.1.4 Luồng gửi báo giá từ sản phẩm

1\. Mở chi tiết sản phẩm.

2\. Bấm nút yêu cầu báo giá.

3\. Nhập thông tin.

4\. Gửi.

5\. Hệ thống lưu yêu cầu gắn với sản phẩm đang xem.

## 15.2 Luồng của người hỗ trợ nội dung

1\. Đăng nhập.

2\. Vào bảng điều khiển.

3\. Chọn trang chủ, trang nội dung, banner, dự án hoặc dịch vụ.

4\. Chỉnh sửa nội dung.

5\. Lưu bản nháp.

6\. Chuyển chờ duyệt.

7\. Giám đốc hoặc người được ủy quyền duyệt và xuất bản.

## 15.3 Luồng của người hỗ trợ sản phẩm

1\. Đăng nhập.

2\. Vào quản lý nhóm sản phẩm.

3\. Tạo mới hoặc sửa sản phẩm.

4\. Nhập thông tin cơ bản.

5\. Thêm biến thể.

6\. Thêm thông số.

7\. Thêm tài liệu.

8\. Lưu bản nháp.

9\. Chuyển chờ duyệt.

## 15.4 Luồng của người quản lý nhập dữ liệu

1\. Đăng nhập.

2\. Vào khu nhập dữ liệu.

3\. Tạo lô nhập mới.

4\. Tải file nguồn lên.

5\. Chạy kiểm tra.

6\. Mở khu dữ liệu gốc để xem lỗi nếu cần.

7\. Mở khu nhóm sản phẩm chờ duyệt và biến thể chờ duyệt.

8\. Xử lý xung đột.

9\. Đưa dữ liệu đã duyệt lên chính thức.

## 15.5 Luồng của bộ phận kinh doanh

1\. Đăng nhập.

2\. Mở danh sách liên hệ hoặc yêu cầu báo giá.

3\. Lọc những yêu cầu mới.

4\. Mở chi tiết.

5\. Đọc nội dung và sản phẩm quan tâm.

6\. Thêm ghi chú.

7\. Đổi trạng thái.

8\. Liên hệ khách bằng điện thoại, email hoặc Zalo theo quy trình nội bộ của công ty.

# 16. DANH SÁCH CỬA SỔ BẬT LÊN BẮT BUỘC

Phần này liệt kê toàn bộ các popup hoặc cửa sổ bật lên quan trọng của hệ thống. Đây không phải danh sách trang, mà là danh sách các tình huống người dùng cần một màn tương tác ngắn, tập trung hoặc có xác nhận.

## 16.1 Popup bên ngoài

### 16.1.1 Yêu cầu báo giá nhanh

Mở từ trang chủ, trang danh sách sản phẩm hoặc trang chi tiết sản phẩm. Popup này phải có các trường tối thiểu: họ tên, số điện thoại, email, tên công ty, nội dung và thông tin sản phẩm nếu đang đi từ chi tiết sản phẩm.

### 16.1.2 Xem ảnh lớn

Dùng cho trang sản phẩm, chứng chỉ, dự án hoặc thư viện ảnh. Popup này phải có nút đóng, chuyển ảnh trước / sau nếu có nhiều ảnh và không được làm vỡ bố cục trên điện thoại.

### 16.1.3 Xác nhận tải tài liệu nếu cần

Nếu công ty muốn hiển thị một nhắc nhở ngắn trước khi tải tài liệu thì popup này được dùng. Nếu không cần thì có thể bỏ qua, nhưng tài liệu vẫn phải tải được trực tiếp.

### 16.1.4 Thông báo gửi biểu mẫu

Sau khi gửi liên hệ hoặc báo giá, hệ thống phải có popup hoặc hộp thông báo thành công / thất bại đủ rõ để người dùng biết kết quả.

## 16.2 Popup trong quản trị

### 16.2.1 Thêm mục menu

### 16.2.2 Xóa mục menu

### 16.2.3 Chọn ảnh

### 16.2.4 Chọn tệp

### 16.2.5 Xác nhận xuất bản

### 16.2.6 Xác nhận lưu trữ

### 16.2.7 Xác nhận xóa

### 16.2.8 Cảnh báo rời trang chưa lưu

### 16.2.9 Thêm biến thể

### 16.2.10 Sửa biến thể

### 16.2.11 Xóa biến thể

### 16.2.12 Thêm nhóm thông số

### 16.2.13 Thêm dòng thông số

### 16.2.14 Tạo lô nhập

### 16.2.15 Xác nhận xử lý lô

### 16.2.16 Xác nhận đưa lên chính thức

### 16.2.17 Cảnh báo xung đột dữ liệu

### 16.2.18 Cảnh báo vòng lặp chuyển hướng

### 16.2.19 Đặt lại mật khẩu

### 16.2.20 Khóa tài khoản

### 16.2.21 Xem chi tiết nhật ký thay đổi

### 16.2.22 Thêm ghi chú xử lý liên hệ / báo giá

Mỗi popup trong quản trị phải có tiêu đề rõ, nút hành động chính, nút hủy và nếu là hành động nguy hiểm thì câu xác nhận phải đủ rõ để người dùng biết mình sắp làm gì.

# 17. QUY TRÌNH TRIỂN KHAI DỰ ÁN

Phần này mô tả chi tiết toàn bộ quy trình triển khai, không chỉ là danh sách các giai đoạn theo tên. Mỗi giai đoạn phải có mục tiêu, việc cần làm và đầu ra rõ ràng. Nếu không mô tả chi tiết, rất dễ dẫn tới tình trạng nhảy bước hoặc tưởng đã xong nhưng thực ra chưa đủ điều kiện chuyển sang bước sau.

## 17.1 Giai đoạn 1: Khởi động và thu thập đầu vào

### 17.1.1 Mục tiêu

Chốt người quyết định cuối cùng, chốt phạm vi hiện tại và thu thập đầy đủ các đầu vào quan trọng từ công ty.

### 17.1.2 Việc cần làm

-   Xác định người chịu trách nhiệm cuối cùng phía công ty.

-   Lấy logo chuẩn.

-   Lấy tên pháp lý, địa chỉ, hotline, email chính xác.

-   Lấy hồ sơ năng lực và ảnh thật của công ty.

-   Lấy các nguồn dữ liệu sản phẩm hiện có.

-   Lấy tài liệu kỹ thuật hiện có.

### 17.1.3 Đầu ra

Có một bộ đầu vào gốc đầy đủ, có thể dùng để bắt đầu dự án mà không phải vừa làm vừa đi hỏi lại các dữ liệu cơ bản.

## 17.2 Giai đoạn 2: Chốt cấu trúc dữ liệu và nội dung

### 17.2.1 Mục tiêu

Xác định dữ liệu nào là chuẩn của hệ thống và chốt sơ đồ nội dung website.

### 17.2.2 Việc cần làm

-   Chốt danh mục cấp 1 và cấp 2.

-   Chốt nhóm sản phẩm gốc và biến thể.

-   Chốt dữ liệu nào là bắt buộc để công khai.

-   Chốt danh sách màn hình cần có.

-   Chốt sơ đồ website và điều hướng chính.

### 17.2.3 Đầu ra

Có khung dữ liệu chuẩn và sơ đồ nội dung rõ ràng để không lập trình mù.

## 17.3 Giai đoạn 3: Dựng hệ quản trị và khung dữ liệu

### 17.3.1 Mục tiêu

Tạo ra khung hệ thống quản trị đủ để bắt đầu nhập dữ liệu và kiểm tra luồng nội bộ.

### 17.3.2 Việc cần làm

-   Tạo cấu trúc dữ liệu.

-   Tạo phân quyền.

-   Tạo trạng thái duyệt.

-   Tạo nhật ký thay đổi.

-   Tạo quy trình nhập dữ liệu.

-   Tạo các màn quản trị cơ bản.

### 17.3.3 Đầu ra

Có một khung quản trị hoạt động được, sẵn sàng cho giai đoạn nhập thử dữ liệu.

## 17.4 Giai đoạn 4: Làm sạch dữ liệu và nhập thử

### 17.4.1 Mục tiêu

Biến dữ liệu đầu vào thô thành dữ liệu có thể dùng được trong hệ thống.

### 17.4.2 Việc cần làm

-   Đóng băng file gốc.

-   Đưa dữ liệu vào khu dữ liệu gốc.

-   Gom nhóm sản phẩm gốc.

-   Tách biến thể.

-   Xử lý trùng.

-   Xử lý xung đột.

-   Rà dữ liệu với công ty.

### 17.4.3 Đầu ra

Có bộ dữ liệu chờ duyệt đủ sạch để tiến tới công khai.

## 17.5 Giai đoạn 5: Thiết kế giao diện

### 17.5.1 Mục tiêu

Có thiết kế giao diện đủ chi tiết cho website công khai và các màn quản trị quan trọng.

### 17.5.2 Việc cần làm

-   Thiết kế trang chủ.

-   Thiết kế danh sách sản phẩm.

-   Thiết kế chi tiết sản phẩm.

-   Thiết kế trang liên hệ.

-   Thiết kế màn quản trị trọng yếu.

-   Thiết kế popup.

-   Thiết kế bản điện thoại và máy tính.

### 17.5.3 Đầu ra

Có bộ thiết kế giao diện hoàn chỉnh, không lập trình theo kiểu vừa làm vừa đoán.

## 17.6 Giai đoạn 6: Lập trình và nối dữ liệu

### 17.6.1 Mục tiêu

Hoàn thiện website công khai, hoàn thiện trang quản trị và nối tất cả dữ liệu, tệp và luồng xử lý cần thiết.

### 17.6.2 Việc cần làm

-   Lập trình website công khai.

-   Hoàn thiện quản trị nội dung.

-   Nối dữ liệu với cơ sở dữ liệu.

-   Nối kho tệp.

-   Làm liên hệ, báo giá, tìm kiếm, chuyển hướng.

### 17.6.3 Đầu ra

Có hệ thống chạy được từ đầu tới cuối trên dữ liệu thử.

## 17.7 Giai đoạn 7: Kiểm thử và sửa lỗi

### 17.7.1 Mục tiêu

Bảo đảm hệ thống đủ ổn định để công ty dùng thử và phát hiện các lỗi còn lại trước khi ra bản chính thức.

### 17.7.2 Việc cần làm

-   Kiểm thử chức năng.

-   Kiểm thử dữ liệu.

-   Kiểm thử điện thoại.

-   Kiểm thử quyền hạn.

-   Kiểm thử nhập dữ liệu.

-   Sửa lỗi.

### 17.7.3 Đầu ra

Có một bản đủ ổn định để chạy thử nội bộ.

## 17.8 Giai đoạn 8: Chạy thử nội bộ

### 17.8.1 Mục tiêu

Cho công ty rà soát trên dữ liệu gần thật hoặc dữ liệu thật đã duyệt.

### 17.8.2 Việc cần làm

-   Đưa bản thử nghiệm lên môi trường chạy thử.

-   Cho giám đốc hoặc người được ủy quyền rà soát.

-   Ghi nhận góp ý.

-   Chỉnh sửa vòng cuối.

### 17.8.3 Đầu ra

Có một bản được công ty xác nhận là đủ đúng và đủ sạch để chuẩn bị công khai.

## 17.9 Giai đoạn 9: Ra bản chính thức

### 17.9.1 Mục tiêu

Đưa website lên tên miền thật và chuẩn bị cho vận hành thực tế.

### 17.9.2 Việc cần làm

-   Cấu hình tên miền.

-   Bật lớp bảo vệ.

-   Bật sao lưu.

-   Bật theo dõi lỗi.

-   Kiểm tra lần cuối.

-   Công khai website.

### 17.9.3 Đầu ra

Website chạy trên tên miền thật, sẵn sàng cho khách truy cập.

## 17.10 Giai đoạn 10: Bàn giao và hướng dẫn sử dụng

### 17.10.1 Mục tiêu

Bảo đảm công ty tự dùng được các phần cơ bản sau khi bàn giao.

### 17.10.2 Việc cần làm

-   Bàn giao tài khoản.

-   Hướng dẫn sửa thông tin công ty.

-   Hướng dẫn sửa sản phẩm.

-   Hướng dẫn xem và xử lý liên hệ, báo giá.

-   Hướng dẫn nhập dữ liệu nếu cần.

### 17.10.3 Đầu ra

Công ty có thể tự vận hành các thao tác cơ bản mà không phụ thuộc hoàn toàn vào người làm dự án.

# 18. GIẢI THÍCH LÝ DO CHỌN CÔNG NGHỆ

# 19. HẠ TẦNG TRIỂN KHAI VÀ GIẢI THÍCH CHO NGƯỜI KHÔNG BIẾT KỸ THUẬT

## 19.1 Cấu hình máy chủ đề xuất chính thức

Máy chủ nên có tối thiểu:

-   4 bộ xử lý ảo

-   8GB RAM

-   160GB SSD

## 19.2 Giải thích dễ hiểu

Có thể hình dung:

-   website công khai là mặt tiền

-   trang quản trị là khu làm việc bên trong

-   cơ sở dữ liệu là kho hồ sơ

-   kho tệp là kho chứa ảnh và tài liệu

-   bộ điều hướng là người phân luồng

-   lớp bảo vệ ngoài là bảo vệ đứng trước cổng

## 19.3 Nếu công ty không đáp ứng được cấu hình này

Phương án thay thế duy nhất nên dùng là:

**thuê dịch vụ máy chủ quản lý sẵn cho toàn bộ hệ thống nhưng vẫn giữ nguyên kiến trúc ứng dụng.**

Điều đó có nghĩa:

-   không đổi công nghệ

-   không đổi logic hệ thống

-   chỉ đổi cách thuê và cách quản hạ tầng

## 19.4 Vì sao chọn đúng phương án thay thế này

-   không phải viết lại hệ thống

-   không phải viết lại tài liệu

-   vẫn đi đúng hướng đã chốt

-   dễ hỗ trợ về sau hơn so với đổi sang giải pháp yếu hơn hoặc lệch kiến trúc

# 20. ERD CUỐI CÙNG Ở GÓC NHÌN NGHIỆP VỤ

## 20.1 Lớp thông tin doanh nghiệp và nội dung

Bao gồm:

-   thông tin công ty

-   menu

-   mục menu

-   trang nội dung

-   banner

-   dịch vụ / giải pháp

-   dự án

-   đối tác

-   chứng chỉ

-   bài viết

-   chuyển hướng liên kết

Vì sao cần nhóm này: Đây là lớp tạo nên bộ mặt doanh nghiệp. Thiếu nhóm này thì website chỉ còn phần sản phẩm và rất thiếu chiều sâu thương hiệu.

## 20.2 Lớp danh mục và sản phẩm

Bao gồm:

-   danh mục sản phẩm

-   thương hiệu

-   nhóm sản phẩm gốc

-   biến thể sản phẩm

-   nhóm thông số kỹ thuật

-   thông số kỹ thuật

-   tài liệu kỹ thuật

-   hình ảnh sản phẩm nếu tách riêng

Vì sao cần nhóm này: Đây là lõi của website. Không có nhóm này thì không thể quản lý sản phẩm đúng nghĩa.

## 20.3 Lớp dữ liệu khách hàng gửi vào

Bao gồm:

-   liên hệ

-   yêu cầu báo giá

-   sản phẩm quan tâm trong yêu cầu báo giá

Vì sao cần nhóm này: Website phải hỗ trợ kinh doanh, không chỉ trưng bày.

## 20.4 Lớp quản trị và kiểm soát nội bộ

Bao gồm:

-   người dùng nội bộ

-   vai trò

-   nhật ký thay đổi

Vì sao cần nhóm này: Đây là lớp giúp hệ thống vận hành an toàn và có thể truy vết.

## 20.5 Lớp nhập dữ liệu và truy nguyên

Bao gồm:

-   lô nhập

-   dữ liệu gốc

-   nhóm sản phẩm chờ duyệt

-   biến thể chờ duyệt

-   xung đột dữ liệu

Vì sao cần nhóm này: Dự án có dữ liệu đầu vào thô. Nếu không có lớp này thì dữ liệu sẽ bị đổ thẳng vào hệ thống và rất dễ rác hóa.

# 21. ĐẶC TẢ CẤU TRÚC DỮ LIỆU CỦA TỪNG LOẠI NỘI DUNG

## 21.1 Thông tin công ty

-   tên công ty

-   tên pháp lý

-   hotline

-   email

-   địa chỉ

-   bản đồ

-   giờ làm việc

-   logo

-   biểu tượng website

-   mạng xã hội nếu có

## 21.2 Menu

-   tên menu

-   vị trí hiển thị

-   trạng thái

## 21.3 Mục menu

-   menu cha

-   tiêu đề

-   loại liên kết

-   liên kết nội bộ hoặc ngoài

-   mục cha

-   thứ tự

-   trạng thái

## 21.4 Trang nội dung

-   tiêu đề

-   đường dẫn rút gọn

-   mô tả ngắn

-   nội dung chính

-   ảnh đại diện

-   trạng thái duyệt

-   trạng thái xuất bản

-   thông tin tối ưu hiển thị

## 21.5 Danh mục sản phẩm

-   tên danh mục

-   đường dẫn rút gọn

-   danh mục cha

-   cấp

-   mô tả

-   ảnh hoặc biểu tượng

-   thứ tự

-   trạng thái

## 21.6 Thương hiệu

-   tên thương hiệu

-   đường dẫn rút gọn

-   logo

-   mô tả

-   liên kết ngoài nếu có

-   trạng thái

## 21.7 Nhóm sản phẩm gốc

-   tên sản phẩm

-   đường dẫn rút gọn

-   danh mục chính

-   thương hiệu

-   mô tả ngắn

-   mô tả chi tiết

-   ảnh đại diện

-   trạng thái duyệt

-   trạng thái xuất bản

-   thứ tự hiển thị

## 21.8 Biến thể sản phẩm

-   nhóm sản phẩm gốc

-   mã ngoài

-   mã sản phẩm

-   mã mẫu

-   tên biến thể

-   thuộc tính kỹ thuật riêng

-   trạng thái

-   thứ tự

## 21.9 Nhóm thông số kỹ thuật

-   nhóm sản phẩm gốc

-   tên nhóm thông số

-   thứ tự

## 21.10 Thông số kỹ thuật

-   nhóm sản phẩm gốc

-   nhóm thông số

-   tên thông số

-   giá trị

-   thứ tự

## 21.11 Tài liệu kỹ thuật

-   nhóm sản phẩm gốc

-   tên tài liệu

-   loại tài liệu

-   tệp

-   phiên bản

-   ngày phát hành nếu có

-   công khai hay không

-   thứ tự

## 21.12 Liên hệ

-   họ tên

-   số điện thoại

-   email

-   công ty nếu có

-   nội dung

-   trạng thái xử lý

-   ghi chú nội bộ

## 21.13 Yêu cầu báo giá

-   họ tên

-   công ty

-   số điện thoại

-   email

-   địa chỉ nếu có

-   nội dung

-   trạng thái xử lý

-   ghi chú nội bộ

## 21.14 Sản phẩm quan tâm trong báo giá

-   yêu cầu báo giá

-   nhóm sản phẩm

-   biến thể nếu có

-   số lượng nếu có

-   ghi chú

## 21.15 Người dùng nội bộ

-   họ tên

-   email

-   mật khẩu

-   vai trò

-   trạng thái

## 21.16 Vai trò

-   tên vai trò

-   mô tả quyền

## 21.17 Nhật ký thay đổi

-   loại dữ liệu

-   mã dữ liệu

-   người thay đổi

-   dữ liệu trước

-   dữ liệu sau

-   trường thay đổi

-   thời gian thay đổi

## 21.18 Lô nhập

-   mã lô

-   tên file

-   người tải lên

-   ngày tạo

-   trạng thái

-   tổng số dòng

-   số lỗi

-   số xung đột

## 21.19 Dữ liệu gốc

-   lô nhập

-   số dòng

-   mã ngoài

-   nội dung gốc

-   trạng thái xử lý

## 21.20 Nhóm sản phẩm chờ duyệt

-   lô nhập

-   dữ liệu nhóm sản phẩm đã chuẩn hóa

-   trạng thái duyệt

-   ghi chú xử lý

## 21.21 Biến thể chờ duyệt

-   lô nhập

-   dữ liệu biến thể đã chuẩn hóa

-   trạng thái duyệt

-   ghi chú xử lý

## 21.22 Xung đột dữ liệu

-   lô nhập

-   loại xung đột

-   mô tả xung đột

-   hướng xử lý

-   trạng thái xử lý

# 22. BẢNG CÔNG VIỆC TRIỂN KHAI THEO TUẦN

## Tuần 1

-   chốt thông tin công ty

-   chốt phạm vi triển khai

-   thu thập logo, ảnh, hồ sơ năng lực, dữ liệu sản phẩm

-   chốt danh sách màn hình chính

## Tuần 2

-   chốt cấu trúc dữ liệu

-   chốt ERD

-   dựng khung quản trị nội dung

-   dựng phân quyền cơ bản

## Tuần 3

-   dựng quy trình nhập dữ liệu

-   nhập thử dữ liệu nguồn đầu tiên

-   phát hiện trùng, lỗi, xung đột

-   chốt cấu trúc nhóm sản phẩm gốc và biến thể

## Tuần 4

-   thiết kế giao diện website công khai

-   thiết kế giao diện quản trị các màn quan trọng

-   chốt bản điện thoại và máy tính

## Tuần 5

-   lập trình trang chủ, danh mục, danh sách sản phẩm, chi tiết sản phẩm

-   lập trình các màn quản trị cơ bản

## Tuần 6

-   lập trình nhập dữ liệu

-   lập trình biểu mẫu liên hệ và báo giá

-   lập trình chuyển hướng liên kết

-   lập trình nhật ký thay đổi

## Tuần 7

-   kiểm thử chức năng

-   kiểm thử dữ liệu

-   kiểm thử điện thoại

-   sửa lỗi chính

## Tuần 8

-   công ty rà nội dung thật

-   chỉnh sửa vòng cuối

-   đưa lên bản chính thức

-   bàn giao và hướng dẫn sử dụng

# 23. KẾ HOẠCH KIỂM THỬ CHI TIẾT

## 23.1 Mục tiêu

-   xác định phạm vi kiểm thử

-   đảm bảo chất lượng trước khi ra bản chính thức

-   làm căn cứ nghiệm thu nội bộ

## 23.2 Phạm vi kiểm thử

-   chức năng

-   giao diện

-   dữ liệu

-   quyền hạn

-   quy trình nhập dữ liệu

-   hiển thị trên nhiều thiết bị

-   hiệu suất cơ bản

-   chuyển hướng liên kết

## 23.3 Mẫu cấu trúc ca kiểm thử

Mỗi ca kiểm thử gồm:

-   mã ca

-   nhóm chức năng

-   tên ca kiểm thử

-   điều kiện ban đầu

-   bước thực hiện

-   kết quả mong đợi

-   kết quả thực tế

-   trạng thái

-   ghi chú

## 23.4 Bảng ca kiểm thử cốt lõi

  **Mã**     **Nhóm**             **Tên ca kiểm thử**                          **Điều kiện ban đầu**        **Bước thực hiện**                **Kết quả mong đợi**                          **Mức ưu tiên**

  TC-01      Trang chủ            Mở trang chủ                                 Website hoạt động            Truy cập tên miền chính           Trang chủ hiển thị đầy đủ, không lỗi bố cục   Cao

  TC-02      Danh sách sản phẩm   Lọc theo thương hiệu                         Có ít nhất 2 thương hiệu     Chọn 1 thương hiệu trong bộ lọc   Danh sách đúng                                Cao

  TC-03      Tìm kiếm             Tìm theo tên sản phẩm                        Có dữ liệu                   Nhập từ khóa                      Có kết quả liên quan                          Cao

  TC-04      Tìm kiếm             Tìm không dấu                                Có dữ liệu tiếng Việt        Nhập từ khóa không dấu            Vẫn tìm được                                  Cao

  TC-05      Chi tiết sản phẩm    Xem bộ ảnh                                   Có nhiều ảnh                 Bấm ảnh nhỏ và ảnh lớn            Ảnh đổi đúng                                  Cao

  TC-06      Chi tiết sản phẩm    Tải tài liệu                                 Có tài liệu                  Bấm tải                           Tải đúng tệp                                  Cao

  TC-07      Liên hệ              Gửi liên hệ hợp lệ                           Biểu mẫu hoạt động           Điền đủ thông tin và gửi          Hiện thành công, dữ liệu lưu đúng             Cao

  TC-08      Báo giá              Gửi báo giá từ sản phẩm                      Có sản phẩm công khai        Mở báo giá và gửi                 Dữ liệu lưu đúng                              Cao

  TC-09      Đăng nhập            Đăng nhập đúng                               Có tài khoản hợp lệ          Nhập đúng thông tin               Vào được quản trị                             Cao

  TC-10      Đăng nhập            Đăng nhập sai                                Có tài khoản                 Nhập sai mật khẩu                 Báo lỗi, không vào được                       Cao

  TC-11      Sản phẩm             Tạo nhóm sản phẩm mới                        Đã đăng nhập quyền phù hợp   Tạo mới và lưu                    Lưu thành công                                Cao

  TC-12      Biến thể             Thêm biến thể                                Có sản phẩm                  Thêm biến thể                     Biến thể xuất hiện đúng                       Cao

  TC-13      Biến thể             Chặn trùng mã ngoài                          Đã có mã trùng               Tạo mới với mã cũ                 Hệ thống chặn                                 Cao

  TC-14      Nhập dữ liệu         Tạo lô nhập mới                              Có file mẫu                  Tạo lô nhập và tải file           Lô nhập được tạo                              Cao

  TC-15      Nhập dữ liệu         Phát hiện xung đột                           Có dữ liệu xung đột          Chạy kiểm tra                     Vào khu xung đột                              Cao

  TC-16      Nhập dữ liệu         Chạy lại lô nhập không tạo trùng             Đã xử lý một lần             Chạy lại cùng file                Không tạo thêm bản ghi trùng                  Cao

  TC-17      Chuyển hướng         Đổi đường dẫn sản phẩm                       Có sản phẩm                  Đổi đường dẫn và lưu              Có chuyển hướng cũ sang mới                   Cao

  TC-18      Chuyển hướng         Chặn vòng lặp                                Có dữ liệu chuyển hướng      Tạo chuyển hướng vòng lặp         Hệ thống chặn                                 Cao

  TC-19      Quyền hạn            Bộ phận kinh doanh không sửa được sản phẩm   Có tài khoản kinh doanh      Truy cập màn sửa sản phẩm         Bị chặn                                       Cao

  TC-20      Nhật ký              Ghi nhật ký khi sửa sản phẩm                 Có tài khoản phù hợp         Sửa sản phẩm và lưu               Nhật ký tạo đúng                              Cao

## 23.5 Điều kiện được ra bản chính thức

-   các chức năng mức nghiêm trọng đều đạt

-   không còn lỗi nghiêm trọng

-   dữ liệu sản phẩm đủ sạch để công khai

-   phân quyền hoạt động đúng

-   sao lưu đã cấu hình

-   công ty đã xác nhận nội dung và dữ liệu

# 24. NHỮNG ĐIỀU TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM

-   không nhập trực tiếp file dữ liệu thô vào dữ liệu chính thức

-   không đưa dữ liệu chưa duyệt lên website

-   không lưu ảnh và tài liệu bản chính thức trong thư mục cục bộ của chương trình

-   không cho trình duyệt công khai gửi thẳng vào quản trị

-   không để đường dẫn sản phẩm phụ thuộc đường dẫn danh mục

-   không để người không có quyền đưa dữ liệu chờ duyệt lên chính thức

-   không triển khai khi chưa có sao lưu

-   không triển khai khi chưa kiểm thử nhập dữ liệu ít nhất hai lần

-   không triển khai khi chưa có cơ chế chuyển hướng liên kết

-   không triển khai khi chưa có hình ảnh thật và thông tin công ty chuẩn

# 25. TIÊU CHÍ NGHIỆM THU

## 25.1 Công ty tự quản được

Công ty phải tự sửa được:

-   menu

-   banner

-   hotline

-   email

-   địa chỉ

-   trang giới thiệu

-   sản phẩm

-   biến thể

-   tài liệu

-   dự án

-   đối tác

-   chứng chỉ

## 25.2 Khách dùng được

Khách phải:

-   tìm được sản phẩm

-   xem được sản phẩm

-   xem được biến thể

-   tải được tài liệu

-   gửi được liên hệ

-   gửi được yêu cầu báo giá

## 25.3 Hệ thống vận hành an toàn

-   trang quản trị được chặn ngoài

-   có phân quyền trong

-   ảnh không mất sau cập nhật

-   nhập lại dữ liệu không tạo rác

-   chuyển hướng không vòng lặp

-   có nhật ký theo dõi thay đổi

## 25.4 Sẵn sàng cho hiển thị trên công cụ tìm kiếm

-   có tiêu đề và mô tả

-   có sơ đồ website

-   có quy tắc máy quét

-   có đường dẫn ổn định

-   có chuyển hướng liên kết

-   có thông tin doanh nghiệp chuẩn

# 26. KẾT LUẬN CUỐI CÙNG

Đây là **bản đặc tả FINAL** của dự án.

Dự án website Song Thanh sẽ được thực hiện theo một hướng duy nhất:

**Xây dựng website giới thiệu doanh nghiệp bằng Next.js, kết nối với trang quản trị nội dung Strapi 5, lưu dữ liệu trong PostgreSQL, dùng Nginx để điều hướng, dùng Cloudflare để bảo vệ và tăng tốc, dùng Cloudflare R2 để lưu hình ảnh và tài liệu, có quy trình nhập dữ liệu an toàn qua khu chờ duyệt, có nhật ký theo dõi thay đổi riêng, có trạng thái duyệt nội dung riêng, có cơ chế chuyển hướng liên kết khi đổi đường dẫn, và chỉ tập trung vào trưng bày sản phẩm, tạo uy tín, nhận liên hệ và nhận yêu cầu báo giá trong phạm vi triển khai hiện tại.**

**Mọi nguồn dữ liệu đầu vào, bao gồm file Excel công ty đang có, chỉ được xem là dữ liệu thô có giá trị, không phải dữ liệu chuẩn cuối cùng. Vì vậy dự án bắt buộc phải có giai đoạn làm sạch, kiểm tra, duyệt và nhập dữ liệu có kiểm soát trước khi đưa lên bản chính thức.**
