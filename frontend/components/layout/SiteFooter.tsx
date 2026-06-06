import Link from 'next/link';

import { Container } from '@/components/ui/Container';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcons';
import { filterVisibleMenuItems, resolvePublicMenuHref } from '@/features/site-shell/site-shell.mapper';
import {
  getPublicCompanyLegalName,
  getPublicCompanyName,
  getPublicLogoSource,
  getPublicSocialLinks,
  getPublicValue
} from '@/features/site-shell/site-shell.public';
import { formatWorkingHours } from '@/lib/format/text';
import type { PublicMenuItemNode, PublicSiteShellResponse } from '@/types/contracts/public-site-shell';

import { SiteBrandLogo } from './SiteBrandLogo';

type SiteFooterProps = {
  shell: PublicSiteShellResponse;
  variant?: 'default' | 'simple' | 'dark';
};

function FooterSocialLink({
  isDark,
  item
}: {
  isDark: boolean;
  item: {
    id: string;
    label: string;
    url: string;
    platform: string;
    platform_label: string;
  };
}) {
  return (
    <a
      aria-label={item.platform_label}
      className={[
        'inline-flex h-11 items-center gap-2.5 rounded-lg px-3.5 text-sm font-semibold transition hover:text-primary',
        isDark ? 'text-blue-100 hover:bg-slate-800' : 'text-primary hover:bg-blue-50'
      ].join(' ')}
      href={item.url}
      rel="noreferrer"
      target="_blank"
      title={item.platform_label}
    >
      <SocialBrandIcon className="h-7 w-7" platform={item.platform} />
      <span>{item.platform_label}</span>
    </a>
  );
}

const fallbackFooterItems: PublicMenuItemNode[] = [
  {
    id: 'home',
    title: 'Trang chủ',
    link_type: 'internal',
    link_target: '/',
    parent_id: null,
    sort_order: 1,
    children: []
  },
  {
    id: 'about',
    title: 'Giới thiệu',
    link_type: 'internal',
    link_target: '/gioi-thieu',
    parent_id: null,
    sort_order: 2,
    children: []
  },
  {
    id: 'products',
    title: 'Danh mục sản phẩm',
    link_type: 'internal',
    link_target: '/san-pham',
    parent_id: null,
    sort_order: 3,
    children: []
  },
  {
    id: 'projects',
    title: 'Dự án tiêu biểu',
    link_type: 'internal',
    link_target: '/du-an',
    parent_id: null,
    sort_order: 4,
    children: []
  }
];

const fallbackSupportItems: PublicMenuItemNode[] = [
  {
    id: 'technical-services',
    title: 'Dịch vụ kỹ thuật',
    link_type: 'internal',
    link_target: '/dich-vu',
    parent_id: null,
    sort_order: 1,
    children: []
  },
  {
    id: 'capability-profile',
    title: 'Hồ sơ năng lực',
    link_type: 'internal',
    link_target: '/ho-so-nang-luc',
    parent_id: null,
    sort_order: 2,
    children: []
  },
  {
    id: 'support-contact',
    title: 'Liên hệ hỗ trợ',
    link_type: 'internal',
    link_target: '/lien-he',
    parent_id: null,
    sort_order: 3,
    children: []
  }
];

function getMenuItems(menu: PublicSiteShellResponse['footer_quick_menu']): PublicMenuItemNode[] {
  return filterVisibleMenuItems(menu?.items ?? []);
}

export function SiteFooter({ shell, variant = 'default' }: SiteFooterProps) {
  const companyInfo = shell.company_info;
  const isDark = variant === 'dark';
  const isSimple = variant === 'simple';
  const quickLinksFromMenu = getMenuItems(shell.footer_quick_menu);
  const quickLinks = quickLinksFromMenu.length > 0 ? quickLinksFromMenu : fallbackFooterItems;
  const supportLinksFromMenu = getMenuItems(shell.footer_support_menu);
  const supportLinks = supportLinksFromMenu.length > 0 ? supportLinksFromMenu : fallbackSupportItems;
  const legalLinks = getMenuItems(shell.footer_legal_menu);
  const workingHours = companyInfo
    ? formatWorkingHours(companyInfo.working_hours_from, companyInfo.working_hours_to)
    : null;
  const companyName = getPublicCompanyName(companyInfo);
  const companyLegalName = getPublicCompanyLegalName(companyInfo);
  const logoSource = getPublicLogoSource(companyInfo);
  const publicEmail = getPublicValue(companyInfo?.email) || 'contact@songthanh.vn';
  const publicAddress =
    getPublicValue(companyInfo?.address) || 'Khu công nghiệp Tân Bình, TP. Hồ Chí Minh';
  const hotline = getPublicValue(companyInfo?.hotline) || '0900 000 000';
  const publicWorkingHours = workingHours || 'Thứ 2 - Thứ 7: 08:00 - 17:30';
  const publicSocialLinks = getPublicSocialLinks(shell.social_links);
  const footerSummary = [companyLegalName, hotline, publicEmail].filter(Boolean).join(' · ');
  const currentYear = new Date().getFullYear();

  const footerClassName = isDark
    ? 'bg-slate-950 text-white'
    : 'bg-footer text-secondary';
  const mutedTextClassName = isDark ? 'text-slate-300' : 'text-body';
  const headingClassName = isDark ? 'text-white' : 'text-secondary';
  const dividerClassName = isDark ? 'border-slate-800' : 'border-slate-300';

  return (
    <footer className={[footerClassName, isSimple ? 'py-12' : 'py-16'].join(' ')}>
      <Container className="space-y-16" size="narrow">
        <div className="grid gap-12 lg:grid-cols-[268px_1fr_1.05fr_1.2fr] lg:gap-14">
          <div className="space-y-5 self-start">
            <SiteBrandLogo
              ariaLabel={`${companyLegalName} - Trang chủ`}
              className="flex h-20 w-full max-w-[280px] items-center"
              companyName={companyName}
              imageClassName="block h-full w-auto max-w-full object-contain object-left"
              logoSource={logoSource}
            />
            <p className={['type-footer-body', isDark ? 'text-blue-100' : 'text-primary'].join(' ')}>
              {footerSummary}
            </p>
            {publicSocialLinks.length > 0 ? (
              <div aria-label="Kênh liên hệ" className="flex flex-wrap gap-2">
                {publicSocialLinks.map((item) => (
                  <FooterSocialLink isDark={isDark} item={item} key={item.id} />
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <h3 className={['type-footer-heading uppercase', headingClassName].join(' ')}>
              Liên kết nhanh
            </h3>
            <div className={['type-footer-body mt-5 grid gap-3', mutedTextClassName].join(' ')}>
              {quickLinks.map((item) => (
                <Link
                  className="transition hover:text-primary"
                  href={resolvePublicMenuHref(item)}
                  key={item.id}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className={['type-footer-heading uppercase', headingClassName].join(' ')}>
              Hỗ trợ khách hàng
            </h3>
            <div className={['type-footer-body mt-5 grid gap-3', mutedTextClassName].join(' ')}>
              {supportLinks.length > 0 ? (
                supportLinks.map((item) => (
                  <Link
                    className="transition hover:text-primary"
                    href={resolvePublicMenuHref(item)}
                    key={item.id}
                  >
                    {item.title}
                  </Link>
                ))
              ) : null}
            </div>
          </div>

          <div>
            <h3 className={['type-footer-heading uppercase', headingClassName].join(' ')}>
              Văn phòng
            </h3>
            <div className={['type-footer-body mt-5 space-y-4', mutedTextClassName].join(' ')}>
              <p>
                <span
                  className={[
                    'type-caption block font-bold uppercase',
                    isDark ? 'text-blue-100' : 'text-primary'
                  ].join(' ')}
                >
                  Địa chỉ
                </span>
                {publicAddress}
              </p>
              <p>
                <span
                  className={[
                    'type-caption block font-bold uppercase',
                    isDark ? 'text-blue-100' : 'text-primary'
                  ].join(' ')}
                >
                  Hotline
                </span>
                {hotline}
              </p>
              <p>
                <span
                  className={[
                    'type-caption block font-bold uppercase',
                    isDark ? 'text-blue-100' : 'text-primary'
                  ].join(' ')}
                >
                  Email
                </span>
                {publicEmail}
              </p>
              <p>
                <span
                  className={[
                    'type-caption block font-bold uppercase',
                    isDark ? 'text-blue-100' : 'text-primary'
                  ].join(' ')}
                >
                  Giờ làm việc
                </span>
                {publicWorkingHours}
              </p>
            </div>
          </div>
        </div>

        <div
          className={[
            'type-footer-small flex flex-col gap-4 border-t pt-8 md:flex-row md:items-center md:justify-between',
            dividerClassName,
            isDark ? 'text-slate-400' : 'text-body'
          ].join(' ')}
        >
          <p>© {currentYear} {companyLegalName}. All rights reserved.</p>
          {legalLinks.length > 0 ? (
            <div className="flex flex-wrap gap-6">
              {legalLinks.map((item) => (
                <Link className="transition hover:text-primary" href={resolvePublicMenuHref(item)} key={item.id}>
                  {item.title}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
