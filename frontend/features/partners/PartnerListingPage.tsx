import Link from 'next/link';

import type { PublicBrandListItem } from '@/types/contracts/public-brands';
import type { PublicPageContentDetailResponse } from '@/types/contracts/public-page-contents';
import type { PublicBannerListItem } from '@/types/contracts/public-banners';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { HomeHeroBannerCarousel } from '@/features/home/HomeHeroBannerCarousel';
import { resolvePublicFileSource } from '@/lib/public-file';

type PartnerListingPageProps = {
  banners?: PublicBannerListItem[];
  brands: PublicBrandListItem[];
  pageContent: PublicPageContentDetailResponse['page_content'] | null;
};

const INTERNATIONAL_BRAND_KEYS = new Set([
  'schneider',
  'panasonic',
  'ls',
  'ls-electric',
  'ls-electric-vietnam',
  'shihlin'
]);

const BRAND_SUBTITLES: Record<string, string> = {
  anfaco: 'Đèn',
  'binh-minh': 'Ống nhựa',
  cadivi: 'Dây cáp',
  daphaco: 'Dây cáp',
  'dat-hoa': 'Tủ điện',
  duhal: 'Đèn LED',
  ls: 'Thiết bị điện',
  'ls-electric': 'Thiết bị điện',
  mpe: 'CB, công tắc, ổ cắm',
  nanoco: 'Thiết bị điện',
  panasonic: 'Công tắc, ổ cắm',
  paragon: 'Đèn',
  schneider: 'Thiết bị điện',
  shihlin: 'MCCB, thiết bị điện',
  sino: 'Công tắc, ổ cắm, phụ kiện',
  'tien-phong': 'Ống nhựa'
};

function normalizeBrandKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isInternationalBrand(brand: PublicBrandListItem) {
  const slugKey = normalizeBrandKey(brand.slug);
  const nameKey = normalizeBrandKey(brand.name);

  return (
    INTERNATIONAL_BRAND_KEYS.has(slugKey) ||
    INTERNATIONAL_BRAND_KEYS.has(nameKey) ||
    nameKey.includes('schneider') ||
    nameKey.includes('panasonic') ||
    nameKey.includes('ls-electric') ||
    nameKey.includes('shihlin')
  );
}

function renderPageContentIntro(pageContent: PublicPageContentDetailResponse['page_content'] | null) {
  const title = pageContent?.title?.trim() || 'Thương hiệu sản phẩm';
  const excerpt = pageContent?.excerpt?.trim();

  return (
    <section className="bg-panel py-12 lg:py-16">
      <Container className="space-y-6" size="narrow">
        <h1 className="type-page-title max-w-[760px] text-secondary">{title}</h1>
        {excerpt ? <p className="type-body max-w-[62ch] text-body">{excerpt}</p> : null}
      </Container>
    </section>
  );
}

function getBrandSubtitle(brand: PublicBrandListItem) {
  const slugKey = normalizeBrandKey(brand.slug);
  const nameKey = normalizeBrandKey(brand.name);

  return (
    BRAND_SUBTITLES[slugKey] ||
    BRAND_SUBTITLES[nameKey] ||
    brand.description?.trim() ||
    'Nhóm sản phẩm đang cập nhật'
  );
}

function renderBrandTile(brand: PublicBrandListItem, index: number) {
  const imageSource = resolvePublicFileSource(brand.logo_file);
  const detailHref = `/doi-tac-thuong-hieu/${brand.slug}`;
  const subtitle = getBrandSubtitle(brand);
  const tileHref = brand.has_detail_page ? detailHref : brand.website_url || '#';
  const Tag = brand.has_detail_page || brand.website_url ? Link : 'div';

  return (
    <Tag
      className="brand-tile-enter group/brandTile block h-full rounded-sm border border-borderBlue bg-white p-4 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      href={tileHref}
      key={brand.id}
      style={{ animationDelay: `${Math.min(index, 16) * 60}ms` }}
    >
      <article className="flex h-full flex-col">
      <div className="flex h-[92px] items-center justify-center rounded-xs bg-[oklch(0.975_0.008_95)] px-4 transition group-hover/brandTile:bg-primarySoft">
        {imageSource ? (
          <img
            alt={brand.name}
            className="max-h-14 max-w-[74%] object-contain"
            decoding="async"
            loading="lazy"
            src={imageSource}
          />
        ) : (
          <span className="font-display text-[15px] font-extrabold uppercase tracking-[0.04em] text-secondary/75 transition group-hover/brandTile:text-primaryStrong">
            {brand.name}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="type-card-title-sm font-display text-[18px] font-bold leading-6 text-secondary transition group-hover/brandTile:text-primaryStrong">
          {brand.name}
        </h3>
        <p className="type-body-sm mt-1 line-clamp-2 text-body">{subtitle}</p>

        <span className="type-caption mt-4 inline-flex items-center gap-1 font-bold text-primaryStrong opacity-0 transition group-hover/brandTile:opacity-100 motion-reduce:transition-none">
          {brand.has_detail_page ? 'Xem hồ sơ' : brand.website_url ? 'Mở website' : 'Đang cập nhật'}
          {(brand.has_detail_page || brand.website_url) ? <span aria-hidden>→</span> : null}
        </span>
      </div>
      </article>
    </Tag>
  );
}

function renderBrandSection(title: string, brands: PublicBrandListItem[], startIndex: number) {
  if (brands.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4" key={title}>
      <div className="flex items-center gap-3">
        <h3 className="font-display text-[22px] font-bold leading-7 text-secondary">{title}</h3>
        <span className="rounded-xs bg-[oklch(0.965_0.006_95)] px-2.5 py-1 text-[13px] font-bold leading-5 text-body">
          {brands.length}
        </span>
      </div>

      <div className="group/brandGrid grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {brands.map((brand, index) => (
          <div
            className="transition duration-200 ease-out group-hover/brandGrid:opacity-35 hover:!opacity-100 focus-within:!opacity-100 motion-reduce:transition-none"
            key={brand.id}
          >
            {renderBrandTile(brand, startIndex + index)}
          </div>
        ))}
      </div>
    </section>
  );
}

export function PartnerListingPage({
  banners = [],
  brands,
  pageContent
}: PartnerListingPageProps) {
  const hasHeroBanner = banners.length > 0;
  const internationalBrands = brands.filter(isInternationalBrand);
  const vietnameseBrands = brands.filter((brand) => !isInternationalBrand(brand));

  return (
    <div className="bg-panel">
      {hasHeroBanner ? (
        <>
          <Container className="px-6 pt-6 lg:px-8" size="narrow">
            <nav className="type-body-sm flex flex-wrap items-center gap-2 font-medium text-body">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <span className="text-primary">Thương hiệu</span>
            </nav>
          </Container>
          <HomeHeroBannerCarousel
            ariaLabel="Banner trang thương hiệu"
            banners={banners}
            companyInfo={null}
            variant="page"
          />
        </>
      ) : null}

      <section className={hasHeroBanner ? 'hidden' : 'bg-panel'}>
        <Container className="py-6" size="narrow">
          <nav className="type-body-sm flex items-center gap-2 font-medium text-body">
            <Link href="/">Trang chủ</Link>
            <span>/</span>
            <span className="text-primary">Thương hiệu</span>
          </nav>
        </Container>
        {renderPageContentIntro(pageContent)}
      </section>

      <section className="bg-white py-24">
        <Container className="space-y-10" size="narrow">
          <style>
            {`
              @keyframes brandTileEnter {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
              }

              .brand-tile-enter {
                animation: brandTileEnter 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
              }

              @media (prefers-reduced-motion: reduce) {
                .brand-tile-enter {
                  animation: none;
                }
              }
            `}
          </style>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="type-section-title text-secondary">Thương hiệu sản phẩm</h2>
            <p className="type-body-sm max-w-[52ch] text-body">
              Chọn thương hiệu để xem hồ sơ, nhóm hàng và tài liệu đang được Song Thanh cập nhật.
            </p>
          </div>

          {brands.length > 0 ? (
            <div className="space-y-10">
              {renderBrandSection('Thương hiệu quốc tế', internationalBrands, 0)}
              {renderBrandSection('Thương hiệu Việt Nam', vietnameseBrands, internationalBrands.length)}
            </div>
          ) : (
            <Card className="p-8">
              <h3 className="type-card-title text-secondary">Thương hiệu sản phẩm đang được cập nhật</h3>
            </Card>
          )}
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="max-w-[860px] rounded-md bg-primary px-10 py-12 text-center text-white shadow-[0_24px_60px_rgba(15,23,42,0.22)]" size="narrow">
          <h2 className="type-section-title">Cần thêm thông tin về thương hiệu sản phẩm?</h2>
          <Link className="type-button mt-8 inline-flex h-12 items-center rounded-xs bg-white px-6 text-primary" href="/lien-he">
            Gửi yêu cầu
          </Link>
        </Container>
      </section>
    </div>
  );
}
