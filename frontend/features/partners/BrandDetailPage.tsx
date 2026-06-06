import Link from 'next/link';

import { Container } from '@/components/ui/Container';
import { buildProductListingHref } from '@/features/product-categories/product-category-routing';
import { resolvePublicFileSource } from '@/lib/public-file';
import type { PublicBrandDetailResponse } from '@/types/contracts/public-brands';
import type { PublicFileSummary } from '@/types/contracts/public-site-shell';

type BrandDetailPageProps = {
  brandDetail: PublicBrandDetailResponse;
};

type PinnedProduct = PublicBrandDetailResponse['pinned_products'][number];
type BrandSource = PublicBrandDetailResponse['sources'][number];

function hasText(value: string | null | undefined): value is string {
  return Boolean(value?.trim());
}

function resolvePublicImageSource(file: PublicFileSummary | null | undefined) {
  if (!file?.mime_type?.startsWith('image/')) return null;
  return resolvePublicFileSource(file);
}

function safeHeroColor(value: string | null | undefined, fallback: string) {
  return value && /^#[0-9A-Fa-f]{6}$/.test(value) ? value : fallback;
}

function heroTitleClass(size: PublicBrandDetailResponse['brand_page']['hero_title_size']) {
  if (size === 'medium') {
    return 'text-[40px] leading-[46px] sm:text-[52px] sm:leading-[58px] lg:text-[60px] lg:leading-[66px]';
  }
  if (size === 'xlarge') {
    return 'text-[48px] leading-[54px] sm:text-[64px] sm:leading-[70px] lg:text-[72px] lg:leading-[78px]';
  }
  return 'type-page-title';
}

function heroExcerptClass(size: PublicBrandDetailResponse['brand_page']['hero_excerpt_size']) {
  return size === 'medium' ? 'type-body mt-5 max-w-3xl' : 'type-body-lg mt-5 max-w-3xl';
}

function sourceTypeLabel(type: BrandSource['source_type']) {
  if (type === 'website') return 'Website hãng';
  if (type === 'catalogue') return 'Catalogue hãng';
  if (type === 'certificate') return 'Chứng nhận';
  return 'Tài liệu tham khảo';
}

function sourceActionLabel(source: BrandSource) {
  if (source.file) return 'Mở tài liệu';
  if (source.source_type === 'website') return 'Mở website hãng';
  if (source.source_type === 'catalogue') return 'Mở catalogue';
  if (source.source_type === 'certificate') return 'Mở chứng nhận';
  return 'Mở nguồn tham khảo';
}

function sourceHref(source: BrandSource) {
  return resolvePublicFileSource(source.file) || source.url;
}

function SourceCard({ source }: { source: BrandSource }) {
  const href = sourceHref(source);

  return (
    <article className="rounded-sm border border-borderBlue bg-white px-5 py-5 transition duration-200 ease-out hover:border-primary/55 hover:shadow-soft motion-reduce:transition-none">
      <div className="flex items-start justify-between gap-4">
        <SourceIcon type={source.source_type} />
        <span className="type-caption font-semibold text-body">{sourceTypeLabel(source.source_type)}</span>
      </div>
      <h3 className="type-card-title mt-4 text-secondary">{source.title}</h3>
      {hasText(source.description) ? <p className="type-body-sm mt-2 text-body">{source.description}</p> : null}
      {href ? (
        <a className="type-button mt-2 inline-flex min-h-8 items-center text-primaryStrong transition hover:text-primary motion-reduce:transition-none" href={href} rel="noreferrer" target="_blank">
          {sourceActionLabel(source)}
          <span aria-hidden className="ml-1">↗</span>
        </a>
      ) : null}
    </article>
  );
}

function SupportStepIcon({ index }: { index: number }) {
  const iconIndex = index % 3;

  return (
    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xs bg-primarySoft text-primaryStrong">
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        {iconIndex === 0 ? (
          <path
            d="M5.75 18.25v-9.5a3 3 0 0 1 3-3h6.5a3 3 0 0 1 3 3v4.5a3 3 0 0 1-3 3h-5.5l-4 2Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        ) : iconIndex === 1 ? (
          <path
            d="M7 7.75h10M7 12h10M7 16.25h6M4.75 7.75h.01M4.75 12h.01M4.75 16.25h.01"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        ) : (
          <path
            d="M7.25 4.75h7.5l2 2v12.5h-9.5a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2Zm7.5 0v3h3M8.75 12h5.5M8.75 15.5h4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        )}
      </svg>
    </span>
  );
}

function SourceIcon({ type }: { type: BrandSource['source_type'] }) {
  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xs bg-primarySoft text-primaryStrong">
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        {type === 'website' ? (
          <>
            <path d="M4.75 12a7.25 7.25 0 1 0 14.5 0a7.25 7.25 0 0 0-14.5 0Z" stroke="currentColor" strokeWidth="1.7" />
            <path d="M5.25 12h13.5M12 4.75c1.6 1.75 2.4 4.17 2.4 7.25s-.8 5.5-2.4 7.25c-1.6-1.75-2.4-4.17-2.4-7.25s.8-5.5 2.4-7.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
          </>
        ) : type === 'certificate' ? (
          <path
            d="M8 4.75h8a1.5 1.5 0 0 1 1.5 1.5v11.5a1.5 1.5 0 0 1-1.5 1.5H8a1.5 1.5 0 0 1-1.5-1.5V6.25A1.5 1.5 0 0 1 8 4.75Zm2.25 4h3.5M10.25 12h3.5M10.25 15.25h2.25"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        ) : (
          <path
            d="M7.25 4.75h9.5v14.5h-9.5V4.75Zm3 3.5h3.5M10.25 12h3.5M10.25 15.25h2.25"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        )}
      </svg>
    </span>
  );
}

function Breadcrumb({ brand, onDark = false }: { brand: PublicBrandDetailResponse['brand']; onDark?: boolean }) {
  return (
    <nav className={`type-body-sm flex flex-wrap items-center gap-2 ${onDark ? 'text-white/78' : 'text-body'}`}>
      <Link href="/">Trang chủ</Link>
      <span>/</span>
      <Link href="/doi-tac-thuong-hieu">Thương hiệu</Link>
      <span>/</span>
      <span className={`font-semibold ${onDark ? 'text-white' : 'text-secondary'}`}>{brand.name}</span>
    </nav>
  );
}

function BrandHero({ brandDetail }: BrandDetailPageProps) {
  const { brand, brand_page: page, hero_banner: heroBanner } = brandDetail;
  const heroImageSource = resolvePublicImageSource(heroBanner?.image_file);
  const mobileHeroImageSource = resolvePublicImageSource(heroBanner?.image_mobile_file) ?? heroImageSource;
  const eyebrowColor = safeHeroColor(page.hero_eyebrow_color, '#DBEAFE');
  const titleColor = safeHeroColor(page.hero_title_color, '#F8FAFC');
  const excerptColor = safeHeroColor(page.hero_excerpt_color, '#F1F5F9');

  if (!heroImageSource) {
    return (
      <section className="border-b border-borderBlue bg-white">
        <Container className="py-4" size="wide">
          <Breadcrumb brand={brand} />
        </Container>
      </section>
    );
  }

  if (heroBanner?.display_mode === 'image_only') {
    return (
      <>
        <section className="border-b border-borderBlue bg-white">
          <Container className="py-4" size="wide">
            <Breadcrumb brand={brand} />
          </Container>
        </section>
        <section className="bg-white">
          <h1 className="sr-only">{page.title}</h1>
          <picture>
            {mobileHeroImageSource ? <source media="(max-width: 767px)" srcSet={mobileHeroImageSource} /> : null}
            <img alt={heroBanner.title?.trim() || page.title} className="block h-auto w-full" decoding="async" src={heroImageSource} />
          </picture>
        </section>
      </>
    );
  }

  return (
    <section className="relative overflow-hidden bg-secondary text-white">
      <picture>
        {mobileHeroImageSource ? <source media="(max-width: 767px)" srcSet={mobileHeroImageSource} /> : null}
        <img alt={heroBanner?.title?.trim() || page.title} className="absolute inset-0 h-full w-full object-cover" decoding="async" src={heroImageSource} />
      </picture>
      <div className="absolute inset-0 bg-secondary/76" />

      <Container className="relative py-10 sm:py-14 lg:py-20" size="wide">
        <Breadcrumb brand={brand} onDark />
        <div className="mt-12 max-w-4xl">
          <p className="type-eyebrow" style={{ color: eyebrowColor }}>Thương hiệu sản phẩm</p>
          <h1 className={`${heroTitleClass(page.hero_title_size)} mt-4 max-w-4xl font-display font-extrabold tracking-normal`} style={{ color: titleColor }}>{page.title}</h1>
          {hasText(page.excerpt) ? <p className={heroExcerptClass(page.hero_excerpt_size)} style={{ color: excerptColor }}>{page.excerpt}</p> : null}
        </div>
      </Container>
    </section>
  );
}

function ProductMeta({ product }: { product: PinnedProduct }) {
  if (product.variant_count <= 1 && product.document_count <= 0) return null;

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 type-body-sm text-body">
      {product.variant_count > 1 ? <span>{product.variant_count} phiên bản</span> : null}
      {product.document_count > 0 ? <span>{product.document_count} tài liệu</span> : null}
    </div>
  );
}

function ProductMedia({ product }: { product: PinnedProduct }) {
  const imageSource = resolvePublicImageSource(product.thumbnail_file);
  if (!imageSource) return null;

  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-subtle p-8 transition duration-300 ease-out group-hover:bg-primarySoft/55 motion-reduce:transition-none">
      <img alt={product.name} className="max-h-full max-w-full object-contain" decoding="async" loading="lazy" src={imageSource} />
    </div>
  );
}

function ProductSelectionSection({ brandDetail }: BrandDetailPageProps) {
  const { brand } = brandDetail;
  const categories = [...brandDetail.derived_categories]
    .sort((left, right) => right.product_count - left.product_count)
    .slice(0, 6);
  const products = brandDetail.pinned_products.filter((product) => resolvePublicImageSource(product.thumbnail_file));

  if (categories.length === 0 && products.length === 0) return null;

  return (
    <section className="bg-white py-14 lg:py-20" id={`san-pham-${brand.slug}`}>
      <Container size="wide">
        <div className="grid gap-6 border-b border-borderBlue pb-9 lg:grid-cols-[minmax(0,680px)_auto] lg:items-end lg:justify-between">
          <div>
            <p className="type-eyebrow text-primaryStrong">Danh mục thiết bị</p>
            <h2 className="type-section-title mt-3 text-secondary">Chọn nhóm thiết bị cần tìm</h2>
            <p className="type-body mt-4 max-w-[62ch] text-body">Tìm nhanh theo nhóm hàng, hoặc xem các sản phẩm {brand.name} đang được giới thiệu bên dưới.</p>
          </div>
          <div className="flex flex-wrap gap-5 lg:justify-end">
            <Link className="type-button inline-flex min-h-12 items-center rounded-xs bg-primaryStrong px-6 text-white transition duration-200 ease-out hover:bg-primary motion-reduce:transition-none" href={buildProductListingHref({ brands: brand.slug })}>
              Xem tất cả sản phẩm
            </Link>
            <Link className="type-button inline-flex min-h-12 items-center text-primaryStrong transition hover:text-primary motion-reduce:transition-none" href="/lien-he">
              Gửi yêu cầu báo giá
            </Link>
          </div>
        </div>

        {categories.length > 0 ? (
          <div className="mt-10">
            <h3 className="type-card-title-lg text-secondary">Danh mục sản phẩm</h3>
            <nav className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" aria-label={`Nhóm sản phẩm ${brand.name}`}>
              {categories.map((category) => (
                <Link
                  className="group flex min-h-[82px] items-center justify-between gap-5 border-t border-borderBlue py-5 text-secondary transition duration-200 ease-out hover:border-primary hover:text-primary motion-reduce:transition-none"
                  href={buildProductListingHref({ brands: brand.slug, categorySlugs: [category.slug] })}
                  key={category.id}
                >
                  <span>
                    <span className="type-card-title block">{category.name}</span>
                    <span className="type-body-sm mt-1 block text-body">{category.product_count} sản phẩm</span>
                  </span>
                  <span aria-hidden className="text-xl text-primaryStrong transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none">&rarr;</span>
                </Link>
              ))}
            </nav>
          </div>
        ) : null}

        {products.length > 0 ? (
          <div className="mt-14 lg:mt-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="type-eyebrow text-primaryStrong">Gợi ý lựa chọn</p>
                <h3 className="type-section-title mt-3 text-secondary">Sản phẩm nổi bật</h3>
              </div>
            </div>
            <div className="grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article className="group flex min-h-[332px] flex-col" key={product.id}>
                  <Link className="block" href={`/san-pham/${encodeURIComponent(product.slug)}`}>
                    <ProductMedia product={product} />
                  </Link>
                  <div className="flex flex-1 flex-col pt-5">
                    <p className="type-caption font-semibold text-primaryStrong">{product.category_name || brand.name}</p>
                    <Link href={`/san-pham/${encodeURIComponent(product.slug)}`}>
                      <h4 className="type-card-title mt-2 line-clamp-2 text-secondary transition group-hover:text-primary">{product.name}</h4>
                    </Link>
                    <div className="mt-4"><ProductMeta product={product} /></div>
                    <Link className="type-button mt-auto pt-5 text-primaryStrong" href={`/san-pham/${encodeURIComponent(product.slug)}`}>
                      Xem chi tiết
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

function StoryAndAdvisorySection({ brandDetail }: BrandDetailPageProps) {
  const { brand, brand_page: page } = brandDetail;
  const supportImageSource = resolvePublicImageSource(page.support_image_file);
  const items = page.support_items.filter((item) => hasText(item.title) || hasText(item.description));
  const hasStory = hasText(page.overview_body);
  const hasSupport = hasText(page.support_intro) || items.length > 0 || Boolean(supportImageSource);
  if (!hasStory && !hasSupport) return null;

  return (
    <section className="bg-white py-14 lg:py-20">
      <Container
        className={[
          'overflow-hidden rounded-sm border border-borderBlue bg-white shadow-soft',
          hasStory && hasSupport ? 'lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.68fr)] lg:items-stretch' : ''
        ].join(' ')}
        size="wide"
      >
        {hasStory ? (
          <div className="px-6 py-8 sm:px-8 lg:px-10 lg:py-11">
            <p className="type-eyebrow text-primaryStrong">Về {brand.name}</p>
            <h2 className="type-section-title mt-4 max-w-[760px] text-secondary">{page.overview_title?.trim() || `Giới thiệu ${brand.name}`}</h2>
            <p className="type-body mt-5 max-w-[68ch] whitespace-pre-line text-body">{page.overview_body}</p>
          </div>
        ) : null}

        {hasSupport ? (
          <div className="border-t border-borderBlue bg-[oklch(0.985_0.012_248)] px-6 py-7 sm:px-8 lg:border-l lg:border-t-0 lg:px-9 lg:py-9">
            {supportImageSource ? (
              <img alt={page.support_title?.trim() || `Tư vấn sản phẩm ${brand.name}`} className="mb-7 aspect-[16/9] w-full rounded-xs object-cover" decoding="async" loading="lazy" src={supportImageSource} />
            ) : null}
            <p className="type-eyebrow text-primaryStrong">Song Thanh hỗ trợ</p>
            <h2 className="type-card-title-lg mt-3 text-secondary">{page.support_title?.trim() || `Cần tư vấn sản phẩm ${brand.name}?`}</h2>
            {hasText(page.support_intro) ? <p className="type-body mt-4 text-body">{page.support_intro}</p> : null}
            {items.length > 0 ? (
              <ol className="mt-6 space-y-5">
                {items.map((item, index) => (
                  <li className="flex gap-4" key={`${item.title}-${index}`}>
                    <SupportStepIcon index={index} />
                    <div>
                      {hasText(item.title) ? <h3 className="type-card-title text-secondary">{item.title}</h3> : null}
                      {hasText(item.description) ? <p className="type-body-sm mt-1 text-body">{item.description}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

function ResourcesAndCtaSection({ brandDetail }: BrandDetailPageProps) {
  const { brand, sources, verified_stats: stats, brand_page: page } = brandDetail;
  const hasProducts = brandDetail.derived_categories.length > 0 || brandDetail.pinned_products.length > 0;
  const sortedSources = [...sources].sort((left, right) => {
    const leftHasFile = left.file ? 0 : 1;
    const rightHasFile = right.file ? 0 : 1;
    return leftHasFile - rightHasFile || left.sort_order - right.sort_order;
  });
  const storedSources = sortedSources.filter((source) => source.file);
  const hasResources = hasProducts || storedSources.length > 0 || stats.length > 0;
  const hasCta = hasText(page.cta_title) || hasText(page.cta_description) || hasText(page.cta_button_label);
  if (!hasResources && !hasCta) return null;

  return (
    <section className="bg-[oklch(0.992_0.006_248)] py-14 lg:py-20">
      <Container className={`grid gap-8 ${hasCta ? 'lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start' : ''}`} size="wide">
        {hasResources ? (
          <div className="rounded-sm border border-borderBlue bg-white/80 px-6 py-7 shadow-soft sm:px-8 lg:px-9 lg:py-9">
            <div>
              <p className="type-eyebrow text-primaryStrong">Tài liệu hỗ trợ chọn hàng</p>
              <h2 className="type-section-title mt-3 text-secondary">Tra cứu {brand.name} tại Song Thanh</h2>
              <p className="type-body mt-4 max-w-[68ch] text-body">
                Xem sản phẩm Song Thanh đang giới thiệu hoặc gửi mã hàng để đội ngũ Song Thanh hỗ trợ kiểm tra.
              </p>
              {stats.length > 0 ? (
                <dl className="mt-5 flex flex-wrap gap-2">
                  {stats.map((stat) => (
                    <div className="rounded-xs border border-borderBlue bg-white px-3 py-2 type-body-sm" key={stat.id}>
                      <dt className="inline text-body">{stat.label}: </dt>
                      <dd className="inline font-semibold text-secondary">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {hasProducts ? (
                <article className="rounded-sm border border-primary/30 bg-primarySoft px-5 py-5 transition duration-200 ease-out hover:border-primary/65 hover:shadow-soft motion-reduce:transition-none">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xs bg-white text-primaryStrong">
                      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <path d="M5 7.25h14M6.5 7.25l1.25 12h8.5l1.25-12M9.25 7.25V5.75a2 2 0 0 1 2-2h1.5a2 2 0 0 1 2 2v1.5M9 11.25h6M9 15h4.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                      </svg>
                    </span>
                    <span className="type-caption font-semibold text-primaryStrong">Song Thanh</span>
                  </div>
                  <h3 className="type-card-title mt-4 text-secondary">Sản phẩm {brand.name} đang có</h3>
                  <p className="type-body-sm mt-2 text-body">Xem nhóm hàng và sản phẩm đang được Song Thanh giới thiệu.</p>
                  <Link className="type-button mt-3 inline-flex min-h-8 items-center text-primaryStrong transition hover:text-primary motion-reduce:transition-none" href={buildProductListingHref({ brands: brand.slug })}>
                    Xem tại Song Thanh
                    <span aria-hidden className="ml-1">→</span>
                  </Link>
                </article>
              ) : null}
              {hasText(page.cta_button_label) || hasText(page.cta_title) ? (
                <article className="rounded-sm border border-borderBlue bg-white px-5 py-5 transition duration-200 ease-out hover:border-primary/55 hover:shadow-soft motion-reduce:transition-none">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xs bg-primarySoft text-primaryStrong">
                      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <path d="M5.75 18.25v-9.5a3 3 0 0 1 3-3h6.5a3 3 0 0 1 3 3v4.5a3 3 0 0 1-3 3h-5.5l-4 2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                      </svg>
                    </span>
                    <span className="type-caption font-semibold text-body">Song Thanh</span>
                  </div>
                  <h3 className="type-card-title mt-4 text-secondary">Cần đối chiếu mã hàng?</h3>
                  <p className="type-body-sm mt-2 text-body">Gửi mã, hình thiết bị hoặc nhu cầu sử dụng để Song Thanh hỗ trợ kiểm tra.</p>
                  <Link className="type-button mt-3 inline-flex min-h-8 items-center text-primaryStrong transition hover:text-primary motion-reduce:transition-none" href={page.cta_button_url?.trim() || '/lien-he'}>
                    Gửi yêu cầu tư vấn
                    <span aria-hidden className="ml-1">→</span>
                  </Link>
                </article>
              ) : null}
            </div>
            {storedSources.length > 0 ? (
              <>
                <div className="mt-9 flex items-center gap-4">
                  <div className="h-px flex-1 bg-borderBlue" />
                  <p className="type-caption font-semibold uppercase text-body">Tài liệu Song Thanh lưu sẵn</p>
                  <div className="h-px flex-1 bg-borderBlue" />
                </div>
                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  {storedSources.map((source) => (
                    <SourceCard key={source.id} source={source} />
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}

        {hasCta ? (
          <aside className="rounded-sm border border-primary/20 bg-primarySoft px-7 py-8 text-primaryStrong shadow-soft sm:px-8 lg:py-9">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xs bg-white text-[26px] font-display font-extrabold text-primaryStrong">
              ”
            </span>
            <p className="type-eyebrow mt-5 text-primaryStrong">{brand.name}</p>
            {hasText(page.cta_title) ? <h2 className="type-card-title-lg mt-3 text-primaryStrong">{page.cta_title}</h2> : null}
            {hasText(page.cta_description) ? <p className="type-body mt-4 text-primaryStrong/78">{page.cta_description}</p> : null}
            {hasText(page.cta_button_label) ? (
              <Link className="type-button-lg mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-xs bg-primaryStrong px-6 text-white transition duration-200 ease-out hover:bg-primary motion-reduce:transition-none" href={page.cta_button_url?.trim() || '/lien-he'}>
                {page.cta_button_label}
              </Link>
            ) : null}
          </aside>
        ) : null}
      </Container>
    </section>
  );
}

export function BrandDetailPage({ brandDetail }: BrandDetailPageProps) {
  const hasProducts = brandDetail.derived_categories.length > 0 || brandDetail.pinned_products.length > 0;

  return (
    <div className="bg-white">
      <BrandHero brandDetail={brandDetail} />
      {hasProducts ? <ProductSelectionSection brandDetail={brandDetail} /> : null}
      <StoryAndAdvisorySection brandDetail={brandDetail} />
      <ResourcesAndCtaSection brandDetail={brandDetail} />
    </div>
  );
}
