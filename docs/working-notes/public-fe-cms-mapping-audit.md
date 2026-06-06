# Public FE CMS Mapping Audit

## 1. Purpose

Tai lieu nay map theo chuoi:

`Figma section / asset slot -> existing admin/CMS data source -> proposed public API contract -> frontend component`

Muc tieu cua audit:

- chot lai public Figma source hien tai la page `cua chanh iu / cleanup-v1`
- doi chieu tung man public voi module du lieu da co trong admin/CMS/schema
- chi ra phan nao da co foundation admin
- chi ra phan nao can public API moi
- chi ra phan nao con mo ho va phai ghi nhan la gap, khong duoc invent

Pham vi cua tai lieu nay la documentation/planning only. Khong xac nhan rang public API da ton tai.

## 2. Source of truth

Thu tu uu tien ap dung cho audit nay:

1. `AGENTS.md`
2. `docs/spec/SONG_THANH_MASTER_SPEC_FINAL_REVISED.md`
3. `database/ddl/song_thanh_physical_schema_v2.sql`
4. `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md`
5. `docs/api-contract.md`
6. current `cms/` source code when available
7. current Figma cleanup notes from page `cua chanh iu / cleanup-v1`

Notes:

- `AGENTS.md` rang buoc day la company website, khong phai e-commerce.
- `docs/api-contract.md` xac nhan hien tai khong co public/content API route registration.
- Local workspace snapshot hien tai khong co thu muc `cms/`. Vi vay audit nay khong re-verify duoc `current cms/ source code` tren may local, va phai dua vao `docs/api-contract.md` nhu bang chung da audit tu `cms/src` truoc do.
- Co xung dot tai lieu can ghi ro:
  - `docs/data-dictionary/Data_Dictionary_Song_Thanh_44Bang.md` co nhac `page_content.published_at`
  - `database/ddl/song_thanh_physical_schema_v2.sql` hien tai khong co cot `published_at` tren `page_content`
  - theo `AGENTS.md`, schema DDL uu tien cao hon data dictionary, nen public/news flow khong duoc gia dinh co `published_at` cho den khi tai lieu duoc dong bo

## 3. Current known constraints

- Public frontend khong duoc goi admin APIs truc tiep.
- Tat ca route `/song-thanh/...` co `auth: authenticated` va `rbac: enforced` trong `docs/api-contract.md` khong phai public FE contract.
- Frontend khong duoc hardcode production content lam contract cuoi.
- Hinh anh/logo/media trong Figma hien tai la placeholder/sample import tu Stitch, khong phai production asset that.
- Cac data source chua co trong schema/contract phai duoc ghi nhan la `Gap` hoac `Needs confirmation`, khong duoc tu invent.
- Public visibility phai ton trong:
  - `deleted_at IS NULL`
  - `status = active` voi cac bang co status
  - `review_status = approved` khi co review workflow
  - `publish_status = published` khi co publish workflow
  - dependency parent con hop le, vi du `product_group` phai co `product_category`/`brand` hop le neu FE can hien cong khai
- `frontend/` hien tai khong co implementation source de xem la public FE contract da duoc ma hoa hay chua.
- `docs/sitemap/` hien tai khong co noi dung huu ich cho viec xac nhan route public.
- Schema hien tai dung `company_info.map_embed_code`, khong phai `map_embed_url`. Moi mapping cho contact map phai bam theo ten field that.

## 4. Figma screen to CMS mapping

| Figma screen | Main FE route suggestion | CMS/admin modules needed | Existing / Gap / Needs confirmation | Public API needed | Notes |
|---|---|---|---|---|---|
| `[ST] / Public / Home / Desktop` | `/` | `company_info`, `company_social_link`, `menu`, `menu_item`, `banner`, `product_category`, `product_group`, `service`, `project`, `brand`, `partner?`, `certificate?`, `page_content?` | Needs confirmation | `GET /public/site-shell`, `GET /public/product-categories`, `GET /public/product-groups`, `GET /public/services`, `GET /public/projects` | Home gom nhieu domain. Hero source, partner vs brand, certificate/trust asset con mo ho. |
| `[ST] / Public / Company / About / Desktop` | `/gioi-thieu` | `page_content`, `company_info`, `file_metadata`, `certificate?` | Needs confirmation | co the can `GET /public/page/about` hoac gom vao `GET /public/pages/:slug` trong phase sau | `page_content` co the dung cho about text, nhung gallery/capability/certificate media chua co contract ro. |
| `[ST] / Public / Product / Category / Desktop` | `/san-pham` hoac `/danh-muc-san-pham` | `product_category`, `file_metadata` | Gap | `GET /public/product-categories` | Admin foundation co, nhung khong co public route. |
| `[ST] / Public / Product / Listing / Desktop` | `/san-pham` hoac `/danh-muc/[slug]` | `product_group`, `product_category`, `brand`, `file_metadata` | Gap | `GET /public/product-groups` | Day la product discovery screen uu tien cao nhat cho public FE slice dau tien. |
| `[ST] / Public / Product / Detail / Desktop` | `/san-pham/[slug]` | `product_group`, `product_variant`, `product_image`, `spec_group`, `product_spec`, `variant_spec_group`, `variant_spec`, `technical_document`, `brand`, `file_metadata` | Gap | `GET /public/product-groups/:slug` | Admin foundation co, nhung public PDP contract chua co. Product brand logo va technical document UI con can xac nhan them. |
| `[ST] / Public / Product / Detail-Price-Reference / Desktop` | co the dung chung `/san-pham/[slug]` | giong PDP chinh + `product_variant.public_price_mode/public_price_amount` | Needs confirmation | co the van dung `GET /public/product-groups/:slug` | Public price co trong schema variant, nhung co hien cong khai hay khong la quyet dinh contract, khong duoc assume. |
| `[ST] / Public / Service / Listing / Desktop` | `/dich-vu` | `service`, `service_product_group`, `file_metadata` | Gap | `GET /public/services` | Schema co `service.image_file_id`; khong co `service.icon_file_id` trong schema hien tai. |
| `[ST] / Public / Project / Listing / Desktop` | `/du-an` | `project`, `project_product_group`, `file_metadata` | Gap | `GET /public/projects` | Listing co the dung `project.image_file_id`. |
| `[ST] / Public / Project / Detail / Desktop` | `/du-an/[slug]` | `project`, `project_gallery`, `project_product_group`, `product_group`, `file_metadata` | Needs confirmation | `GET /public/projects/:slug` | Schema co `project_gallery`, nhung `docs/api-contract.md` ghi ro current code surface cho `project_gallery` con la decision-required gap. |
| `[ST] / Public / Partner / Listing / Desktop` | `/doi-tac-thuong-hieu` | `brand`, `partner`, `certificate?`, `file_metadata` | Needs confirmation | co the can `GET /public/brands` va/hoac `GET /public/partners` | Schema co bang `partner`, nhung admin/API surface hien tai moi xac nhan `brand`; partner ownership chua ro. |
| `[ST] / Public / News / Listing / Desktop` | `/tin-tuc` | `page_content`, `file_metadata` | Needs confirmation | `GET /public/news` | Chua co bang news rieng, va `page_content` khong co content-type field trong schema hien tai. |
| `[ST] / Public / Contact / Desktop` | `/lien-he` | `company_info`, `company_social_link`, `contact_request` | Gap | `GET /public/site-shell`, `POST /public/contact-requests` | Map field that la `map_embed_code`, khong phai `map_embed_url`. |
| `[ST] / Public / Search / Results / Desktop` | `/tim-kiem` | `product_group`, `project`, `service`, `page_content?` | Gap | `GET /public/search` | Search scope va ranking chua co contract. |
| `[ST] / Popup / QuoteRequest / Desktop` | query-driven modal, khong phai route doc lap | `quote_request`, `quote_item`, `product_group`, `product_variant` | Gap | `POST /public/quote-requests` | Payload public quote chua duoc chot. |
| `[ST] / State / Success / Desktop` | utility state sau submit | none bat buoc | Static frontend | khong can | Dung nhu utility frontend state. |
| `[ST] / State / Error / Desktop` | utility state sau submit | none bat buoc | Static frontend | khong can | Dung nhu utility frontend state. |
| `[ST] / Utility / 404 / Desktop` | `app/not-found` | none bat buoc, co the goi `site-shell` neu van hien header/footer | Static frontend | khong can bat buoc | 404 la utility screen, khong phai CMS page. |

## 5. Section / media slot mapping

| Figma section or asset slot | Intended data source | Existing admin/CMS support found | Proposed public API | Status | Notes |
|---|---|---|---|---|---|
| Header logo | `company_info.logo_file_id` + `file_metadata` | Website Settings admin contract co `logo_file_id` | `GET /public/site-shell` | OK | Figma asset la placeholder only. |
| Footer logo | `company_info.logo_file_id` + `file_metadata` | Website Settings admin contract co `logo_file_id` | `GET /public/site-shell` | OK | Dung chung logo cong ty. |
| Header menu | `menu(position='header')`, `menu_item` | Menu Manager code-backed | `GET /public/site-shell` | OK | Public shell can nested item tree da loc active. |
| Footer menu | `menu(position='footer')`, `menu_item` | Menu Manager code-backed | `GET /public/site-shell` | OK | Menu schema hien chi co `title`, `link_type`, `link_target`; khong co page binding rich metadata. |
| Home hero image | `banner.image_file_id` hoac `page_content.featured_image_file_id` | Banner admin contract ready; `page_content` cung ton tai | co the trong `GET /public/site-shell` hoac route home rieng | Needs confirmation | Chua chot hero source cho trang chu la `banner` hay `page_content`. |
| Product category image/icon | `product_category.icon_file_id` + `file_metadata` | Product category admin contract ready | `GET /public/product-categories` | OK | Figma dang the hien placeholder category image/icon. |
| Product thumbnail | `product_group.thumbnail_file_id` hoac `product_image.file_id` + `file_metadata` | Product group admin contract ready; `product_image` co trong schema | `GET /public/product-groups` | OK | Can quyet dinh field uu tien: thumbnail hay first gallery image. |
| Product gallery image | `product_image.file_id` + `file_metadata` | Schema co `product_image`; admin contract co dependency counts `active_images`, nhung child route gallery chua la focus | `GET /public/product-groups/:slug` | Gap | `docs/api-contract.md` ghi chi add child route product gallery khi explicitly in scope. |
| Product specs | `spec_group`, `product_spec`, `variant_spec_group`, `variant_spec` | Schema co day du; admin surface chi thay ro tren `product_variant` attribute routes, spec group child surface chua duoc trich ra trong audit nay | `GET /public/product-groups/:slug` | Gap | Public payload can hop nhat spec chung va spec rieng cua variant. |
| Product variants | `product_variant` | Product Variant admin contract ready | `GET /public/product-groups/:slug` | OK | Can loc variant public theo `deleted_at`, `status`, `review_status`, `publish_status`. |
| Product technical documents | `technical_document`, `file_metadata`, `file_usage` | Technical Document admin contract ready | `GET /public/product-groups/:slug` | Gap | Contract admin co `is_public`, nhung chua co public route va chua co download URL contract. |
| Product brand text/logo | `product_group.brand_id` -> `brand.name`, `brand.logo_file_id` | Brand admin contract ready; schema co `logo_file_id` | `GET /public/product-groups`, `GET /public/product-groups/:slug` | Needs confirmation | Figma PDP hien chi ro brand text/pill; slot logo tren PDP chua ro. |
| Service image/icon | `service.image_file_id` + `file_metadata` | Service admin contract ready, schema co `image_file_id` | `GET /public/services` | Needs confirmation | Khong co `service.icon_file_id` trong schema hien tai; icon tren Figma nhieu kha nang la static frontend. |
| Project cover/gallery | `project.image_file_id`, `project_gallery.file_id`, `file_metadata` | Project admin contract ready; `project_gallery` co trong schema | `GET /public/projects`, `GET /public/projects/:slug` | Needs confirmation | `project_gallery` duoc danh dau la decision-required gap trong `docs/api-contract.md`. |
| Brand logo | `brand.logo_file_id` + `file_metadata` | Brand admin contract ready | co the la `GET /public/brands` hoac nam trong route partner listing | OK | Public surface chua duoc thiet ke, nhung foundation admin/schema co. |
| Partner logo | `partner.logo_file_id` + `file_metadata` | Schema co bang `partner`; khong thay admin route manager cho partner trong `docs/api-contract.md` | co the can `GET /public/partners` | Needs confirmation | Day la gap lon giua schema va code-backed admin surface. |
| Company gallery image | co the `page_content` about gallery, hoac `file_metadata/file_usage` relation rieng | Khong co admin contract rieng cho gallery | co the nam trong future about endpoint | Needs confirmation | Figma da co slot media, nhung schema/contract chua noi ro no song o dau. |
| Company capability image | co the `page_content` capability block hoac file relation rieng | Khong co admin contract rieng | co the nam trong future about endpoint | Needs confirmation | Hien moi xac nhan la Figma slot, chua xac nhan CMS field. |
| Certificate / trust assets | `certificate.file_id` / `certificate.image_file_id` hoac static icons | Schema co bang `certificate`; khong thay admin route manager cho certificate; home/about trust strip hien la icon/static | co the can `GET /public/certificates` neu scope mo rong | Needs confirmation | Can tach ro asset nao la certificate that, asset nao la icon trust static. |
| News thumbnail | `page_content.featured_image_file_id` + `file_metadata` | Page Content admin contract ready | `GET /public/news` | Needs confirmation | Khong co news module rieng; can quyet dinh cach loc `page_content` thanh news listing. |
| Contact map | `company_info.map_embed_code` | Website Settings admin contract ready | `GET /public/site-shell` hoac `GET /public/contact-page` | OK | Ten field that la `map_embed_code`. |
| Contact form | `contact_request` | Contact Workbench doc ready cho admin processing; public submit route chua co | `POST /public/contact-requests` | Gap | Schema da co `source_page`, hop voi public form. |
| Quote form | `quote_request`, `quote_item` | Quote Workbench doc ready cho admin processing; public submit route chua co | `POST /public/quote-requests` | Gap | Payload public quote, so luong item, product mapping van chua duoc chot. |
| Search results | `product_group`, `project`, `service`, `page_content?` | Khong co public search route; khong thay admin search contract cho public FE | `GET /public/search` | Gap | Search scope va response union type chua duoc chot. |
| Success / Error / 404 illustrations | static frontend asset | Khong can CMS | khong can | Static frontend | Khong nen map vao CMS. |

## 6. Public API gap list

| Proposed public route | Source admin/CMS module | Visibility rules | Required FE fields | Open questions |
|---|---|---|---|---|
| `GET /public/site-shell` | `company_info`, `company_social_link`, `menu`, `menu_item`, co the them hero config neu muon | `company_info.deleted_at IS NULL`; social link active; menu/menu_item active, `deleted_at IS NULL` | logo/favicons, display_name, hotline, email, address, map_embed_code, social links, header menu tree, footer menu tree | Hero home co nen nam o route nay hay route home rieng? |
| `GET /public/product-categories` | `product_category`, `file_metadata` | `deleted_at IS NULL`, `status='active'`, parent chain active | id, slug, name, description, parent_id, sort_order, icon/image file summary | Chi hien category level nao tren public? |
| `GET /public/product-groups` | `product_group`, `product_category`, `brand`, `product_image?`, `file_metadata` | `deleted_at IS NULL`, `status='active'`, `review_status='approved'`, `publish_status='published'`, category/brand parent hop le | id, slug, name, short_description, detailed_description? thumbnail/image summary, category summary, brand summary, variant count, document count | Listing co can first variant price summary khong? |
| `GET /public/product-groups/:slug` | `product_group`, `product_variant`, `product_image`, `spec_group`, `product_spec`, `variant_spec_group`, `variant_spec`, `technical_document`, `brand`, `file_metadata` | giong listing + `technical_document.is_public = true`, `technical_document.status='active'`, file active | PDP overview, gallery, variants, shared specs, variant specs, technical documents, quote CTA context, brand summary | Public price co hien hay chi `contact_for_quote`? Tech docs co can signed download URL khong? |
| `GET /public/services` | `service`, `service_product_group`, `file_metadata` | `deleted_at IS NULL`, `review_status='approved'`, `publish_status='published'` | id, slug, title, description, image summary, related product group summary | Co service icon file khong, hay icon la static frontend? |
| `GET /public/projects` | `project`, `project_product_group`, `file_metadata` | `deleted_at IS NULL`, `review_status='approved'`, `publish_status='published'` | id, slug, title, location, project_year, description, cover image summary | Listing co can preview gallery hay related products khong? |
| `GET /public/projects/:slug` | `project`, `project_gallery`, `project_product_group`, `product_group`, `file_metadata` | giong listing + gallery item active | detail hero, description, cover image, gallery list, related product groups | `project_gallery` da co code-backed surface chua hay con phai port them? |
| `GET /public/news` | `page_content`, `file_metadata` | `deleted_at IS NULL`, `review_status='approved'`, `publish_status='published'` | id, slug, title, excerpt, featured image, SEO fields | Khong co content type/news flag trong schema; loc news bang cach nao? |
| `GET /public/search` | aggregated read model tu `product_group`, `project`, `service`, `page_content?` | chi tra item dat dieu kien public visibility cua tung domain | q, tabs/types, total, pagination, result cards | Search scope chi gom product truoc hay gom ca product/project/service/content? |
| `POST /public/contact-requests` | `contact_request` | public intake only; server-side validate; khong phu thuoc admin permission | `full_name`, `phone`, `email?`, `company_name?`, `message`, `source_page?` | Co can captcha/rate limit/audit meta nao trong contract? |
| `POST /public/quote-requests` | `quote_request`, `quote_item` | public intake only; server-side validate; khong phu thuoc admin permission | toi thieu `full_name`, `phone`, `email`, `company_name?`, `address?`, `message?`; co the them `items[{product_group_id, product_variant_id?, quantity?, notes?}]` | Payload exact cua public quote van chua duoc chot; quantity co bat buoc khong? co can `source_page` khong khi schema quote_request chua co field nay? |

### Notes on visibility rules

Public API khi duoc mo moi khong duoc map 1:1 tu admin list endpoints. Can enforce it nhat cac dieu kien sau:

- `deleted_at IS NULL`
- `status = 'active'` cho cac bang co `status`
- `review_status = 'approved'` voi `page_content`, `service`, `project`, `product_group`, `product_variant`
- `publish_status = 'published'` voi `page_content`, `service`, `project`, `product_group`, `product_variant`
- parent dependency phai con public hop le
- `technical_document.is_public = true` neu tai lieu duoc tra ra public
- `file_metadata` tham chieu phai ton tai va khong bi soft-delete

## 7. Must-not-use admin API list

Public FE must not call directly:

- `GET/POST/PUT /song-thanh/banners*`
- `GET/POST/PUT /song-thanh/services*`
- `GET/POST/PUT /song-thanh/projects*`
- `GET/POST/PUT /song-thanh/product-categories*`
- `GET/POST/PUT /song-thanh/brands*`
- `GET/POST/PUT /song-thanh/product-groups*`
- `GET/POST/PUT /song-thanh/product-variants*`
- `GET/POST/PUT /song-thanh/technical-documents*`
- `GET/PUT /song-thanh/website-settings*`
- `GET/POST/PUT /song-thanh/menus*`
- `GET/POST/PUT /song-thanh/menu-items*`
- `GET/POST/PUT /song-thanh/page-contents*`
- `GET/POST /song-thanh/contacts*`
- `GET/POST /song-thanh/quotes*`
- `GET/POST /song-thanh/files*`
- `GET/POST /song-thanh/redirects*`
- `GET/POST/DELETE /song-thanh/import-batches*`
- `GET /song-thanh/audit-logs*`

Rule chung:

- Tat ca route `/song-thanh/...` trong `docs/api-contract.md` hien tai la admin surface hoac foundation-admin surface.
- `docs/api-contract.md` xac nhan ro: `No public/content-api route registration was found in the current cms/src code.`
- Vi vay public FE phai di qua mot public facade moi, khong duoc goi thang cac route tren.

## 8. Open questions

1. `partner` co phai module rieng duoc expose hay public partner listing se dung `brand` la chinh?
2. `service` co support image/icon file tach rieng khong, hay hien tai chi co `image_file_id`?
3. Company gallery/capability images se song o `page_content`, `company_info`, hay relation file rieng?
4. Co certificate module public that khong, hay home/about trust strip chi la static icon?
5. `technical_document` se duoc tra ra public theo cach nao: list metadata, direct file URL, hay signed URL?
6. PDP can document list that ngay bay gio, hay docs tab moi la future placeholder?
7. Payload public quote cu the la gi, dac biet quan he voi `quote_item`?
8. Search public scope gom domain nao trong phase 1: product only hay product + project + service + content?
9. Homepage hero source la `banner` hay `page_content`?
10. Product brand logo tren PDP co phai requirement that, hay chi can brand text?
11. `project_gallery` da co code-backed surface that chua, hay can port them tu legacy?
12. News listing se dung `page_content` theo quy uoc nao khi schema khong co content type/news flag?
13. Co xac nhan nao cho public route cua `partner` va `certificate` hay chua?
14. Co can them public shell route cho contact/company info rieng, hay site shell la du?

## 9. Recommended next implementation slice

Slice khuyen nghi:

### Product discovery public API first

Uu tien lam truoc:

1. `GET /public/product-categories`
2. `GET /public/product-groups`
3. `GET /public/product-groups/:slug`
4. `POST /public/contact-requests`
5. `POST /public/quote-requests`
6. `GET /public/site-shell`

Ly do:

- Day la slice co Figma ro nhat tren public FE
- schema/product foundations da ton tai ro nhat
- co the cho frontend build:
  - Home minimal
  - Product Category
  - Product Listing
  - Product Detail
  - Quote/Contact CTA

Phan chua nen mo rong ngay:

- News listing public cho den khi chot duoc phan loai `page_content`
- Partner/certificate public cho den khi chot ownership va admin surface
- Search full-scope cho den khi co contract union result ro rang

## 10. Final summary

### Figma visual handoff readiness

Public Figma design tren page `cua chanh iu / cleanup-v1` da dat muc:

- man hinh public da du `17` screen production
- naming/section/control da du de frontend doc duoc
- asset/media slots quan trong da duoc semantic hoa o muc can thiet
- product discovery flow la phan san sang nhat de handoff cho FE

=> Ket luan: **Figma da dat muc doi soat visual handoff cho FE**, dac biet voi Home/Product/Contact flow.

### CMS/API contract readiness

Nen tang admin/schema hien co da kha day du cho:

- `company_info`
- `menu` / `menu_item`
- `banner`
- `product_category`
- `brand`
- `product_group`
- `product_variant`
- `technical_document`
- `service`
- `project`
- `contact_request`
- `quote_request`

Nhung public contract hien tai van chua san sang:

- khong co public/content API route duoc xac nhan
- partner/certificate ownership va public surface con mo ho
- news listing chua co content typing ro rang
- project gallery la decision-required gap
- technical document public delivery chua duoc dinh nghia
- quote payload public chua duoc chot

=> Ket luan: **CMS/schema foundation da kha tot, nhung public API contract chua ready**. Can chot public facade truoc khi FE code vao data that.
