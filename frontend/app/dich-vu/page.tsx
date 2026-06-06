import type { Metadata } from 'next';

import { ServiceListingPage } from '@/features/services/ServiceListingPage';
import { getPublicPageContentBySlug } from '@/lib/api/public-page-contents';
import { getPublicServices } from '@/lib/api/public-services';
import { getPublicSiteShell } from '@/lib/api/public-site-shell';
import { emptyPublicBannersForPlacement, getPublicBannersForPlacement } from '@/lib/public-banner-placement';

export const metadata: Metadata = {
  title: 'Dịch vụ | Song Thanh',
  description:
    'Bốn nhóm dịch vụ kỹ thuật điện công nghiệp của Song Thanh: tư vấn thiết bị, thiết kế phương án, bảo trì sửa chữa và hướng dẫn vận hành cho công trình và nhà máy.'
};

export default async function ServicesRoutePage() {
  const [servicesResponse, pageContentResponse, heroBannersResponse, shell] = await Promise.all([
    getPublicServices({ page: 1, page_size: 40 }).catch(() => ({
      items: [],
      pagination: { page: 1, page_size: 40, total: 0, page_count: 1 },
      filters: { q: null }
    })),
    getPublicPageContentBySlug('dich-vu').then((response) => response.page_content).catch(() => null),
    getPublicBannersForPlacement('SERVICES_HERO').catch(() =>
      emptyPublicBannersForPlacement('SERVICES_HERO')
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
    <ServiceListingPage
      banners={heroBannersResponse.items}
      companyInfo={shell.company_info}
      pageContent={pageContentResponse}
      services={servicesResponse.items}
    />
  );
}
