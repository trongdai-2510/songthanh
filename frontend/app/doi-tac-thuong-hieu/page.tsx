import type { Metadata } from 'next';

import { PartnerListingPage } from '@/features/partners/PartnerListingPage';
import { getPublicBrands } from '@/lib/api/public-brands';
import { getPublicPageContentBySlug } from '@/lib/api/public-page-contents';
import { emptyPublicBannersForPlacement, getPublicBannersForPlacement } from '@/lib/public-banner-placement';

export const metadata: Metadata = {
  title: 'Thương hiệu sản phẩm | Song Thanh',
  description: 'Danh sách thương hiệu sản phẩm trong lĩnh vực thiết bị điện, chiếu sáng, dây cáp và vật tư kỹ thuật tại Song Thanh.'
};

export default async function PartnersRoutePage() {
  const [brandsResponse, pageContentResponse, heroBannersResponse] = await Promise.all([
    getPublicBrands({ page: 1, page_size: 40 }).catch(() => ({
      items: [],
      pagination: { page: 1, page_size: 40, total: 0, page_count: 1 },
      filters: { q: null }
    })),
    getPublicPageContentBySlug('doi-tac-thuong-hieu').then((response) => response.page_content).catch(() => null),
    getPublicBannersForPlacement('BRANDS_HERO').catch(() =>
      emptyPublicBannersForPlacement('BRANDS_HERO')
    )
  ]);

  return (
    <PartnerListingPage
      banners={heroBannersResponse.items}
      brands={brandsResponse.items}
      pageContent={pageContentResponse}
    />
  );
}
