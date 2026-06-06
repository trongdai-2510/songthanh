'use client';

import { Suspense } from 'react';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

import { Container } from '@/components/ui/Container';
import {
  ProductSearchSuggestionPanel,
  usePublicProductSearchAutocomplete
} from '@/features/product-search/public-product-search';
import { filterVisibleMenuItems, resolvePublicMenuHref } from '@/features/site-shell/site-shell.mapper';
import {
  getPublicCompanyLegalName,
  getPublicCompanyName,
  getPublicLogoSource
} from '@/features/site-shell/site-shell.public';
import type {
  PublicMenuItemNode,
  PublicSiteShellResponse
} from '@/types/contracts/public-site-shell';

import { SiteBrandLogo } from './SiteBrandLogo';

type SiteHeaderProps = {
  shell: PublicSiteShellResponse;
};

const fallbackHeaderItems: PublicMenuItemNode[] = [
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
    title: 'Sản phẩm',
    link_type: 'internal',
    link_target: '/san-pham',
    parent_id: null,
    sort_order: 3,
    children: []
  },
  {
    id: 'projects',
    title: 'Dự án',
    link_type: 'internal',
    link_target: '/du-an',
    parent_id: null,
    sort_order: 4,
    children: []
  },
  {
    id: 'partners',
    title: 'Đối tác',
    link_type: 'internal',
    link_target: '/doi-tac-thuong-hieu',
    parent_id: null,
    sort_order: 5,
    children: []
  },
  {
    id: 'contact',
    title: 'Liên hệ',
    link_type: 'internal',
    link_target: '/lien-he',
    parent_id: null,
    sort_order: 6,
    children: []
  },
  {
    id: 'services',
    title: 'Dịch vụ',
    link_type: 'internal',
    link_target: '/dich-vu',
    parent_id: null,
    sort_order: 7,
    children: []
  },
  {
    id: 'news',
    title: 'Tin tức',
    link_type: 'internal',
    link_target: '/tin-tuc',
    parent_id: null,
    sort_order: 8,
    children: []
  }
];

const canonicalHeaderOrder = fallbackHeaderItems.map((item) => item.link_target);

function normalizePathname(value: string) {
  const cleanPath = value.split(/[?#]/)[0]?.replace(/\/+$/, '');
  return cleanPath || '/';
}

function isActiveMenuHref(href: string, pathname: string) {
  const targetPath = normalizePathname(href);
  const currentPath = normalizePathname(pathname);

  if (targetPath === '/') {
    return currentPath === '/';
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

function getCanonicalHeaderItems(items: PublicMenuItemNode[]) {
  return canonicalHeaderOrder.map((href, index) => {
    const matchedItem = items.find(
      (item) => normalizePathname(resolvePublicMenuHref(item)) === href
    );
    return matchedItem ?? fallbackHeaderItems[index];
  });
}

function buildHeaderSearchHref(query: string) {
  const trimmedQuery = query.trim();
  return trimmedQuery ? `/tim-kiem?q=${encodeURIComponent(trimmedQuery)}` : '/tim-kiem';
}

function HeaderSearchForm({ pathname }: { pathname: string }) {
  const searchParams = useSearchParams();
  const isSearchPage = normalizePathname(pathname) === '/tim-kiem';
  const syncedQuery = isSearchPage ? searchParams.get('q') ?? '' : '';
  const {
    containerRef,
    handleFormSubmit,
    handleInputChange,
    handleInputFocus,
    handleSelectSuggestion,
    hasResolvedQuery,
    isLoading,
    isOpen,
    query,
    suggestions
  } = usePublicProductSearchAutocomplete({
    buildFallbackHref: buildHeaderSearchHref,
    initialQuery: syncedQuery
  });

  return (
    <form
      className="relative h-[42px] w-full max-w-[220px] shrink-0"
      onSubmit={handleFormSubmit}
      role="search"
    >
      <div className="relative h-full" ref={containerRef}>
        <input
          aria-label="Tìm kiếm sản phẩm"
          className="type-input h-full w-full rounded-md border border-borderBlue bg-white px-3 pr-10 text-secondary outline-none transition placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/70 focus:border-primary"
          onChange={(event) => handleInputChange(event.target.value)}
          onFocus={handleInputFocus}
          placeholder="Tìm kiếm..."
          type="search"
          value={query}
        />
        <button
          aria-label="Gửi tìm kiếm"
          className="absolute inset-y-1 right-1 flex w-8 items-center justify-center rounded-xs text-primary transition hover:bg-subtle"
          type="submit"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 21L16.65 16.65M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>

        <ProductSearchSuggestionPanel
          align="right"
          hasResolvedQuery={hasResolvedQuery}
          isLoading={isLoading}
          isOpen={isOpen}
          onSelectSuggestion={handleSelectSuggestion}
          query={query}
          suggestions={suggestions}
          widthClassName="w-[340px] max-w-[calc(100vw-2rem)]"
        />
      </div>
    </form>
  );
}

function HeaderSearchFallback() {
  return (
    <div className="type-input flex h-[42px] w-full max-w-[220px] items-center rounded-md border border-borderBlue bg-white px-3 font-normal text-muted/70">
      Tìm kiếm...
    </div>
  );
}

export function SiteHeader({ shell }: SiteHeaderProps) {
  const pathname = usePathname();
  const headerItems = filterVisibleMenuItems(shell.header_menu?.items ?? []);
  const visibleHeaderItems = getCanonicalHeaderItems(headerItems);
  const companyName = getPublicCompanyName(shell.company_info);
  const companyLegalName = getPublicCompanyLegalName(shell.company_info);
  const logoSource = getPublicLogoSource(shell.company_info);

  return (
    <header className="site-header-surface sticky top-0 z-40">
      <Container
        className="flex min-h-[var(--header-height)] items-center lg:grid lg:grid-cols-[208px_minmax(0,1fr)_220px] lg:gap-x-8 xl:grid-cols-[228px_minmax(0,1fr)_240px] xl:gap-x-10"
        size="narrow"
      >
        <SiteBrandLogo
          ariaLabel={`${companyLegalName} - Trang chủ`}
          className="flex h-16 w-full max-w-[208px] shrink-0 items-center xl:max-w-[228px]"
          companyName={companyName}
          imageClassName="block h-full w-auto max-w-full object-contain object-left"
          logoSource={logoSource}
        />

        <nav className="hidden min-w-0 items-center justify-center gap-5 justify-self-center lg:flex xl:gap-6">
          {visibleHeaderItems.map((item) => {
            const href = resolvePublicMenuHref(item);
            const isActive = isActiveMenuHref(href, pathname);

            return (
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'type-nav relative inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap px-1 text-center transition-colors hover:text-primary after:absolute after:bottom-2 after:left-1/2 after:h-0.5 after:w-6 after:-translate-x-1/2 after:rounded-full after:transition-colors',
                  isActive
                    ? 'text-primary after:bg-primary'
                    : 'text-text after:bg-transparent'
                ].join(' ')}
                href={href}
                key={item.id}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="hidden h-12 shrink-0 items-center justify-end justify-self-end lg:flex">
          <Suspense fallback={<HeaderSearchFallback />}>
            <HeaderSearchForm pathname={pathname} />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
