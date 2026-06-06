import type { Metadata } from 'next';

import { CompanyAboutPage } from '@/features/company-about/CompanyAboutPage';
import { getPublicBrands } from '@/lib/api/public-brands';
import { getPublicPageContentBySlug } from '@/lib/api/public-page-contents';
import { getPublicSiteShell } from '@/lib/api/public-site-shell';
import { emptyPublicBannersForPlacement, getPublicBannersForPlacement } from '@/lib/public-banner-placement';

const ABOUT_BRAND_PAGE_SIZE = 40;

export const metadata: Metadata = {
  title: 'Giới thiệu | Song Thanh',
  description: 'Thông tin doanh nghiệp, năng lực cung cấp và thương hiệu sản phẩm của Song Thanh.'
};

export default async function AboutRoutePage() {
  const [brandsResponse, pageContentResponse, heroBannersResponse, shell] = await Promise.all([
    getPublicBrands({ page: 1, page_size: ABOUT_BRAND_PAGE_SIZE }).catch(() => ({
      items: [],
      pagination: { page: 1, page_size: ABOUT_BRAND_PAGE_SIZE, total: 0, page_count: 1 },
      filters: { q: null }
    })),
    getPublicPageContentBySlug('gioi-thieu')
      .then((response) => response.page_content)
      .catch(() => null),
    getPublicBannersForPlacement('ABOUT_HERO').catch(() =>
      emptyPublicBannersForPlacement('ABOUT_HERO')
    ),
    getPublicSiteShell().catch(() => ({
      company_info: null,
      social_links: [],
      header_menu: null,
      footer_quick_menu: null,
      footer_support_menu: null,
      footer_legal_menu: null
    }))
  ]);

  return (
    <CompanyAboutPage
      banners={heroBannersResponse.items}
      brands={brandsResponse.items}
      companyInfo={shell.company_info}
      pageContent={pageContentResponse}
    />
  );
}
