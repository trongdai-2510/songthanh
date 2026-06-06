# Frontend image size map

Ngay lap: 2026-05-31

Pham vi: audit cac slot anh tren public frontend hien tai. Tai lieu nay tap trung vao cac anh ngoai 3 nhom da tam xem la on:

- Banner/hero banner tu `HomeHeroBannerCarousel`
- Anh san pham, anh gallery san pham, anh thumbnail san pham
- Logo thuong hieu va logo cong ty

## Quy tac upload chung

- Slot co `object-cover` se bi crop. Anh can giu chu the, may moc, logo phu, text quan trong trong vung giua khoang 70% khung hinh.
- Kich thuoc ben duoi la kich thuoc khuyen nghi upload, khong phai kich thuoc render co dinh tren moi man hinh. Upload lon hon cung duoc neu cung ti le va dung tam crop.
- Anh chup/anh cong trinh nen dung `.webp` hoac `.jpg`, nen toi uu khoang 75-85% quality.
- Anh co nen trong suot hoac icon phang nen dung `.webp`/`.png`, neu la vector that thi dung `.svg`.
- Khong nen dat text quan trong trong anh dang duoc crop nhieu ti le khac nhau, tru khi slot do co ti le co dinh va khong tai su dung o noi khac.

Container public hien tai:

| Token | Max width |
| --- | ---: |
| `max-w-container` | 1360px |
| `max-w-wide` | 1504px |
| `max-w-narrow` | 1280px |

## Bang kich thuoc theo page

| Page/route | Slot anh | Nguon du lieu/file | Dang render hien tai | Kich thuoc upload khuyen nghi | Ghi chu |
| --- | --- | --- | --- | --- | --- |
| `/` | Anh gioi thieu cong ty tren home | `page_content.featured_image` cua noi dung gioi thieu | `aspect-[4/5]`, `object-cover`, cot trai | `1200 x 1500` | Cung mot anh co the xuat hien o `/gioi-thieu`, nen can center-safe. |
| `/` | Anh dich vu noi bat tren card | `service.image_file` | `h-[180px] w-full object-cover` | `1600 x 1200` | Field nay tai su dung o trang chi tiet dich vu ti le 4:3. Upload 4:3 la an toan nhat. |
| `/` | Anh du an noi bat tren carousel | `project.image_file` | `h-[320px] w-full object-cover` | `2400 x 1600` | Cung field voi danh sach/chi tiet du an, nen uu tien anh ngang rong, chu the nam giua. |
| `/gioi-thieu` | Anh dai dien noi dung gioi thieu | `page_content.featured_image` | `h-[360px]`, desktop `h-[430px]`, `object-cover` | `1600 x 1200` hoac `1200 x 1500` | Neu anh nay dong thoi dung tren home thi chon `1200 x 1500`; neu chi uu tien trang gioi thieu thi `1600 x 1200`. |
| `/[slug]` | Anh dai dien trang noi dung tinh | `page_content.featured_image` | `aspect-[16/6]`, `object-cover` | `1920 x 720` | Ap dung cho cac static content page render bang `StaticPageContentPage`. Anh rat ngang, tranh text sat mep. |
| `/san-pham` | Anh/icon danh muc cap cha | `product_category.icon_file` | Khung `h-[219px]`, `object-contain` | Icon/PNG: `800 x 800`; anh chup: `1200 x 900` | Trang hierarchy dung contain nen icon vuong se dep hon. |
| `/san-pham` | Anh danh muc trong card | `product_category.icon_file` | `h-[152px] w-full object-cover` | `1200 x 900` | Cung field voi hierarchy. Neu file la icon vuong thi can canh giua va co padding noi dung trong file. |
| `/tim-kiem` | Anh danh muc neu co hien category card | `product_category.icon_file` | Theo `ProductCategoryCard` | `1200 x 900` hoac icon `800 x 800` | Ket qua san pham dung thumbnail san pham, da loai tru. |
| `/dich-vu` | Anh noi dung ngoai banner | Khong co slot anh upload rieng hien tai | Khong render `service.image_file` tren listing | Khong can | Trang listing chu yeu dung icon/SVG va banner neu co. |
| `/dich-vu/[slug]` | Anh minh hoa dich vu | `service.image_file` | `aspect-[4/3]`, `object-cover` | `1600 x 1200` | Cung field voi card dich vu tren home, nen 4:3 la chuan chinh. |
| `/du-an` | Anh mosaic dau trang | `project.image_file` | Grid mosaic, `absolute inset-0`, `object-cover`; tile dau cao hon | `2400 x 1600` | Cung mot anh bi crop theo nhieu khung, khong nen dat chu/text tren anh. |
| `/du-an` | Anh card danh sach du an | `project.image_file` | `aspect-[16/10]`, `object-cover` | `2400 x 1600` | Ti le 3:2 phu hop voi card va van du anh cho hero detail. |
| `/du-an/[slug]` | Anh hero du an | `project.image_file` | `aspect-[21/9]`, `object-cover` | `2400 x 1600`; vung quan trong nam giua ngang | Hero detail crop rat ngang, can de du background hai ben. |
| `/du-an/[slug]` | Thu vien anh du an | `project_gallery.file` | `aspect-[4/3]`, `object-cover` | `1600 x 1200` | Moi anh gallery nen co alt text rieng neu co the. |
| `/doi-tac-thuong-hieu` | Anh ngoai logo/banner | Khong co slot anh upload rieng hien tai | Khong co | Khong can | Logo thuong hieu da nam ngoai pham vi audit nay. |
| `/doi-tac-thuong-hieu/[slug]` | Anh ho tro/tu van thuong hieu | `brand_page.support_image_file` | `aspect-[16/9]`, `object-cover` | `1600 x 900` | Khac voi hero/banner va logo. Day la anh noi dung trong section support. |
| `/tin-tuc` | Anh bai viet noi bat | `thumbnail_url` tu bai viet | Mobile `h-56`, desktop `md:min-h-[260px]`, `object-cover` | `1600 x 900` | Cung nguon anh voi thumbnail bai viet. |
| `/tin-tuc` | Anh card bai viet | `thumbnail_url` tu bai viet | `h-[188px] w-full object-cover` | `1600 x 900` | Upload 16:9 de dung tot o card va related. |
| `/tin-tuc` | Anh bai viet moi sidebar | `thumbnail_url` tu bai viet | `72 x 48`, `object-cover` | Dung chung `1600 x 900` | Chi la bien the nho cua thumbnail, khong can upload rieng. |
| `/tin-tuc/[slug]` | Anh cover bai viet detail | `article.featured_image` | `aspect-[16/7]`, `object-cover` | `1920 x 840` neu uu tien detail; `1600 x 900` neu uu tien card | Detail crop rat ngang hon card. Nen giu chu the o giua, tranh text sat tren/duoi. |
| `/tin-tuc/[slug]` | Anh bai viet lien quan | `thumbnail_url` | `aspect-[16/9]`, `object-cover` | Dung chung `1600 x 900` | Khong can anh rieng. |
| `/ho-so-nang-luc` | Anh tung trang ho so nang luc | File local `/assets/ho-so-nang-luc/ho-so-nang-luc-song-thanh-page-XX.webp` | `h-auto w-full`, co `width`/`height` that | Giu dung kich thuoc goc ben duoi | Day la bo anh rieng, khong lay tu CMS. |
| `/lien-he` | Anh ngoai banner/logo/san pham | Khong co | Ban do la iframe, khong phai image upload | Khong can | Neu sau nay them anh van phong/nha may thi nen tao slot rieng. |
| `/san-pham/danh-sach` | Anh ngoai product/category | Khong co slot rieng | Danh sach chu yeu dung thumbnail san pham | Khong can | Anh san pham da loai tru theo yeu cau. |
| `/san-pham/[slug]` | Anh ngoai product/category | Khong co slot rieng | Detail dung gallery/related product image | Khong can | Anh san pham da loai tru theo yeu cau. |

## Kich thuoc bo anh ho so nang luc

| Trang | File | Kich thuoc hien tai |
| ---: | --- | --- |
| 01 | `ho-so-nang-luc-song-thanh-page-01.webp` | `1055 x 1491` |
| 02 | `ho-so-nang-luc-song-thanh-page-02.webp` | `1055 x 1491` |
| 03 | `ho-so-nang-luc-song-thanh-page-03.webp` | `1024 x 1536` |
| 04 | `ho-so-nang-luc-song-thanh-page-04.webp` | `1086 x 1448` |
| 05 | `ho-so-nang-luc-song-thanh-page-05.webp` | `1024 x 1536` |
| 06 | `ho-so-nang-luc-song-thanh-page-06.webp` | `1024 x 1536` |
| 07 | `ho-so-nang-luc-song-thanh-page-07.webp` | `1086 x 1448` |
| 08 | `ho-so-nang-luc-song-thanh-page-08.webp` | `1024 x 1536` |
| 09 | `ho-so-nang-luc-song-thanh-page-09.webp` | `1024 x 1536` |
| 10 | `ho-so-nang-luc-song-thanh-page-10.webp` | `1024 x 1536` |
| 11 | `ho-so-nang-luc-song-thanh-page-11.webp` | `1024 x 1536` |
| 12 | `ho-so-nang-luc-song-thanh-page-12.webp` | `1024 x 1536` |
| 13 | `ho-so-nang-luc-song-thanh-page-13.webp` | `1024 x 1536` |
| 14 | `ho-so-nang-luc-song-thanh-page-14.webp` | `1024 x 1536` |
| 15 | `ho-so-nang-luc-song-thanh-page-15.webp` | `1024 x 1536` |
| 16 | `ho-so-nang-luc-song-thanh-page-16.webp` | `1024 x 1536` |

## Danh sach upload can quan tam truoc

1. `page_content.featured_image` cho gioi thieu/home: uu tien anh portrait-safe `1200 x 1500`.
2. `service.image_file`: chuan `1600 x 1200`.
3. `project.image_file`: chuan `2400 x 1600`, chu the nam giua.
4. `project_gallery.file`: chuan `1600 x 1200`.
5. `page_content.featured_image` cho static page: chuan `1920 x 720`.
6. Anh tin tuc: chuan chung `1600 x 900`, rieng cover detail co the dung `1920 x 840` neu muon dep hon o detail.
7. `brand_page.support_image_file`: chuan `1600 x 900`.
8. `product_category.icon_file`: icon `800 x 800`, anh chup `1200 x 900`.

## Code tham chieu

| Nhom | File |
| --- | --- |
| Home sections | `frontend/features/home/HomeVisualSections.tsx` |
| Gioi thieu | `frontend/features/company-about/CompanyAboutPage.tsx` |
| Static page | `frontend/features/page-content/StaticPageContentPage.tsx` |
| Category visual | `frontend/features/product-categories/ProductCategoryCard.tsx`, `frontend/features/product-categories/ProductCategoryHierarchy.tsx` |
| Dich vu detail | `frontend/features/services/ServiceDetailPage.tsx` |
| Du an listing/detail | `frontend/features/projects/ProjectListingPage.tsx`, `frontend/features/projects/ProjectDetailPage.tsx` |
| Brand detail | `frontend/features/partners/BrandDetailPage.tsx` |
| Tin tuc listing/detail | `frontend/features/news/NewsListingPage.tsx`, `frontend/app/tin-tuc/[slug]/page.tsx` |
| Ho so nang luc | `frontend/app/ho-so-nang-luc/page.tsx` |

