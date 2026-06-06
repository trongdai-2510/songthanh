'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { HtmlContent } from '@/components/content/HtmlContent';
import { Container } from '@/components/ui/Container';
import { HomeHeroBannerCarousel } from '@/features/home/HomeHeroBannerCarousel';
import { ExtraBlocksRenderer } from '@/features/page-content/ExtraBlocksRenderer';
import { formatPublicCategoryName } from '@/features/product-categories/format-public-category-name';
import {
  buildProductListingHref,
  parseCategorySlugList,
  PRODUCT_LISTING_PATH
} from '@/features/product-categories/product-category-routing';
import {
  createProductCategoryNodeMap,
  createProductCategorySlugMap,
  findProductCategoryRoot,
  getProductCategoryNodeBySlugOrNull,
  getProductCategoryNodeOrNull,
  getProductCategoryPath,
  getPublicProductCategorySlug,
  isProductCategoryDescendant,
  type ProductCategoryTreeNode
} from '@/features/product-categories/product-category-tree';
import { getPublicProductGroups } from '@/lib/api/public-product-groups';
import type {
  PublicProductGroupSort,
  PublicProductGroupsResponse
} from '@/types/contracts/public-product-groups';
import type { PublicBannerListItem } from '@/types/contracts/public-banners';
import type { PublicPageContentDetailResponse } from '@/types/contracts/public-page-contents';
import type { PublicCompanyInfo } from '@/types/contracts/public-site-shell';

import { ProductGroupFilters } from './ProductGroupFilters';
import { ProductGroupList } from './ProductGroupList';
import { ProductListingSidebar } from './ProductListingSidebar';

const PENDING_FEEDBACK_DELAY_MS = 140;
const PENDING_FEEDBACK_MIN_MS = 180;
const DEFAULT_PAGE_SIZE = 12;

type ListingPageHeading = {
  breadcrumbCategories: ProductCategoryTreeNode[];
  description: string;
  title: string;
};

type ListingUrlState = {
  brands: string;
  categorySlugs: string[];
  page: number;
  pageSize: number;
  parentSlug: string;
  q: string;
  sort: PublicProductGroupSort | '';
  specFilters: string;
  status: string;
};

type ProductListingClientProps = {
  catalogBanners: PublicBannerListItem[];
  catalogCompanyInfo: PublicCompanyInfo | null;
  catalogPageContent: PublicPageContentDetailResponse['page_content'] | null;
  categoryTree: ProductCategoryTreeNode[];
  initialAvailableChildCategoryCounts: Record<string, number>;
  initialBrandSlug: string;
  initialCategorySlugs: string;
  initialPage: number;
  initialPageSize: number;
  initialParentSlug: string;
  initialProductGroupsResponse: PublicProductGroupsResponse;
  initialQ: string;
  initialSort: PublicProductGroupSort | '';
  initialSpecFilters: string;
  initialStatus: string;
};

export function ProductListingClient({
  catalogBanners,
  catalogCompanyInfo,
  catalogPageContent,
  categoryTree,
  initialAvailableChildCategoryCounts,
  initialBrandSlug,
  initialCategorySlugs,
  initialPage,
  initialPageSize,
  initialParentSlug,
  initialProductGroupsResponse,
  initialQ,
  initialSort,
  initialSpecFilters,
  initialStatus
}: ProductListingClientProps) {
  const router = useRouter();
  const categoryNodeMap = useMemo(() => createProductCategoryNodeMap(categoryTree), [categoryTree]);
  const categorySlugMap = useMemo(() => createProductCategorySlugMap(categoryTree), [categoryTree]);
  const initialListingState = useMemo<ListingUrlState>(
    () => ({
      brands: initialBrandSlug,
      categorySlugs: parseCategorySlugList(initialCategorySlugs),
      page: initialPage,
      pageSize: initialPageSize,
      parentSlug: initialParentSlug,
      q: initialQ,
      sort: initialSort,
      specFilters: initialSpecFilters,
      status: initialStatus
    }),
    [
      initialBrandSlug,
      initialCategorySlugs,
      initialPage,
      initialPageSize,
      initialParentSlug,
      initialQ,
      initialSort,
      initialSpecFilters,
      initialStatus
    ]
  );
  const initialListingSignature = useMemo(
    () =>
      buildProductListingHref({
        q: initialListingState.q,
        parentSlug: initialListingState.parentSlug || undefined,
        categorySlugs: initialListingState.categorySlugs,
        brands: initialListingState.brands || undefined,
        status: initialListingState.status || undefined,
        specFilters: initialListingState.specFilters,
        sort: initialListingState.sort,
        page: initialListingState.page,
        pageSize: initialListingState.pageSize
      }),
    [initialListingState]
  );
  const lastInitialListingSignatureRef = useRef(initialListingSignature);
  const [listingState, setListingState] = useState<ListingUrlState>(() => initialListingState);
  const [productGroupsResponse, setProductGroupsResponse] = useState(initialProductGroupsResponse);
  const [availableChildCategoryCounts, setAvailableChildCategoryCounts] = useState(
    initialAvailableChildCategoryCounts
  );
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingHrefRef = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const [showPendingFeedback, setShowPendingFeedback] = useState(false);
  const feedbackShownAtRef = useRef(0);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listingContext = useMemo(
    () =>
      getCanonicalListingContext({
        categoryNodeMap,
        categorySlugMap,
        parentSlug: listingState.parentSlug,
        categorySlugs: listingState.categorySlugs
      }),
    [categoryNodeMap, categorySlugMap, listingState.categorySlugs, listingState.parentSlug]
  );
  const lockedParentCategory = listingContext.lockedParentCategory;
  const lockedParentCategoryId = lockedParentCategory?.id ?? '';
  const lockedParentCategorySlug = lockedParentCategory
    ? getPublicProductCategorySlug(lockedParentCategory)
    : '';
  const selectedCategoryIds = listingContext.normalizedCategoryIds;
  const currentCategorySlugsParam = listingContext.normalizedCategorySlugs.join(',');
  const currentBrandSlug = parseCategorySlugList(listingState.brands)[0] ?? '';
  const currentSpecFiltersParam = parseSpecFilterTokenList(listingState.specFilters).join(',');
  const effectiveCategoryFilterId = lockedParentCategoryId
    ? selectedCategoryIds.length > 0
      ? selectedCategoryIds.join(',')
      : lockedParentCategoryId
    : selectedCategoryIds.join(',');
  const pageHeading = useMemo(
    () =>
      buildListingPageHeading({
        categoryNodeMap,
        lockedParentCategory,
        selectedCategories: sortCategoryNodes(
          selectedCategoryIds
            .map((categoryId) => getProductCategoryNodeOrNull(categoryNodeMap, categoryId))
            .filter((category): category is ProductCategoryTreeNode => Boolean(category))
        )
      }),
    [categoryNodeMap, lockedParentCategory, selectedCategoryIds]
  );
  const currentHref = useMemo(
    () =>
      buildProductListingHref({
        q: listingState.q,
        parentSlug: lockedParentCategorySlug || undefined,
        categorySlugs: currentCategorySlugsParam,
        brands: currentBrandSlug || undefined,
        status: listingState.status || undefined,
        specFilters: currentSpecFiltersParam,
        sort: listingState.sort,
        page: listingState.page,
        pageSize: listingState.pageSize
      }),
    [
      currentBrandSlug,
      currentCategorySlugsParam,
      currentSpecFiltersParam,
      listingState.page,
      listingState.pageSize,
      listingState.q,
      listingState.sort,
      listingState.status,
      lockedParentCategorySlug
    ]
  );
  const showCatalogContent =
    !lockedParentCategory &&
    selectedCategoryIds.length === 0 &&
    !currentBrandSlug &&
    !listingState.q.trim() &&
    !listingState.status &&
    !currentSpecFiltersParam;
  const headingTitle =
    showCatalogContent && catalogPageContent?.title?.trim()
      ? catalogPageContent.title.trim()
      : pageHeading.title;
  const headingDescription =
    showCatalogContent && catalogPageContent?.excerpt?.trim()
      ? catalogPageContent.excerpt.trim()
      : pageHeading.description;
  const showCatalogHero = showCatalogContent && catalogBanners.length > 0;
  const showCatalogExtraBlocks =
    showCatalogContent && (catalogPageContent?.extra_blocks?.blocks ?? []).length > 0;

  useEffect(() => {
    const browserHref = normalizeClientHref(`${window.location.pathname}${window.location.search}`);
    if (browserHref.startsWith(PRODUCT_LISTING_PATH) && browserHref !== currentHref) {
      window.history.replaceState(null, '', currentHref);
    }
  }, [currentHref]);

  const isUpdating = Boolean(pendingHref);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (lastInitialListingSignatureRef.current === initialListingSignature) {
      return;
    }

    lastInitialListingSignatureRef.current = initialListingSignature;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    pendingHrefRef.current = null;
    setPendingHref(null);

    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }

    setShowPendingFeedback(false);
    setListingState(initialListingState);
    setProductGroupsResponse(initialProductGroupsResponse);
    setAvailableChildCategoryCounts(initialAvailableChildCategoryCounts);
  }, [
    initialAvailableChildCategoryCounts,
    initialListingSignature,
    initialListingState,
    initialProductGroupsResponse
  ]);

  useEffect(() => {
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }

    if (isUpdating) {
      if (showPendingFeedback) {
        return undefined;
      }

      feedbackTimerRef.current = setTimeout(() => {
        feedbackShownAtRef.current = Date.now();
        setShowPendingFeedback(true);
      }, PENDING_FEEDBACK_DELAY_MS);

      return () => {
        if (feedbackTimerRef.current) {
          clearTimeout(feedbackTimerRef.current);
          feedbackTimerRef.current = null;
        }
      };
    }

    if (!showPendingFeedback) {
      return undefined;
    }

    const elapsedTime = Date.now() - feedbackShownAtRef.current;
    const remainingTime = Math.max(0, PENDING_FEEDBACK_MIN_MS - elapsedTime);

    feedbackTimerRef.current = setTimeout(() => {
      setShowPendingFeedback(false);
      feedbackTimerRef.current = null;
    }, remainingTime);

    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = null;
      }
    };
  }, [isUpdating, showPendingFeedback]);

  useEffect(() => {
    function handlePopState() {
      void loadListingFromHref(normalizeClientHref(window.location.href), { updateHistory: false });
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  });

  function buildCurrentListingHref({
    q = listingState.q,
    parentSlug = lockedParentCategorySlug,
    categorySlugs = currentCategorySlugsParam,
    brands = currentBrandSlug,
    status = listingState.status,
    specFilters = currentSpecFiltersParam,
    sort = listingState.sort,
    page = listingState.page,
    pageSize = listingState.pageSize
  }: {
    q?: string;
    parentSlug?: string;
    categorySlugs?: string;
    brands?: string;
    status?: string;
    specFilters?: string;
    sort?: PublicProductGroupSort | '';
    page?: number;
    pageSize?: number;
  }) {
    return buildProductListingHref({
      q,
      parentSlug: parentSlug || undefined,
      categorySlugs,
      brands: brands || undefined,
      status: status || undefined,
      specFilters,
      sort,
      page,
      pageSize
    });
  }

  function handleNavigate(href: string, mode: 'push' | 'replace' = 'push') {
    const normalizedHref = normalizeClientHref(href);

    if (!normalizedHref.startsWith(PRODUCT_LISTING_PATH)) {
      router.push(href, { scroll: false });
      return;
    }

    void loadListingFromHref(normalizedHref, { historyMode: mode, updateHistory: true });
  }

  async function loadListingFromHref(
    href: string,
    options: { historyMode?: 'push' | 'replace'; updateHistory: boolean }
  ) {
    const nextState = parseListingUrlState(href);
    const nextContext = getCanonicalListingContext({
      categoryNodeMap,
      categorySlugMap,
      parentSlug: nextState.parentSlug,
      categorySlugs: nextState.categorySlugs
    });
    const nextParentCategoryId = nextContext.lockedParentCategory?.id ?? '';
    const nextParentCategorySlug = nextContext.lockedParentCategory
      ? getPublicProductCategorySlug(nextContext.lockedParentCategory)
      : '';
    const nextCategorySlugsParam = nextContext.normalizedCategorySlugs.join(',');
    const nextBrandSlug = parseCategorySlugList(nextState.brands)[0] ?? '';
    const nextSpecFiltersParam = parseSpecFilterTokenList(nextState.specFilters).join(',');
    const nextEffectiveCategoryFilterId = nextParentCategoryId
      ? nextContext.normalizedCategoryIds.length > 0
        ? nextContext.normalizedCategoryIds.join(',')
        : nextParentCategoryId
      : nextContext.normalizedCategoryIds.join(',');
    const canonicalHref = buildProductListingHref({
      q: nextState.q,
      parentSlug: nextParentCategorySlug || undefined,
      categorySlugs: nextCategorySlugsParam,
      brands: nextBrandSlug || undefined,
      status: nextState.status || undefined,
      specFilters: nextSpecFiltersParam,
      sort: nextState.sort,
      page: nextState.page,
      pageSize: nextState.pageSize
    });

    if (canonicalHref === currentHref && !options.updateHistory) {
      return;
    }

    abortControllerRef.current?.abort();

    const abortController = new AbortController();
    abortControllerRef.current = abortController;
    pendingHrefRef.current = canonicalHref;
    setPendingHref(canonicalHref);

    try {
      const productGroupsPromise = getPublicProductGroups(
        {
          q: nextState.q || undefined,
          category_id: nextEffectiveCategoryFilterId || undefined,
          brands: nextBrandSlug || undefined,
          status: nextState.status || undefined,
          spec_filters: nextSpecFiltersParam || undefined,
          sort: nextState.sort || undefined,
          page: nextState.page,
          page_size: nextState.pageSize
        },
        { signal: abortController.signal }
      );
      const childCategoryFacetPromise = nextParentCategoryId
        ? getPublicProductGroups(
            {
              q: nextState.q || undefined,
              category_id: nextParentCategoryId,
              brands: nextBrandSlug || undefined,
              status: nextState.status || undefined,
              spec_filters: nextSpecFiltersParam || undefined,
              page: 1,
              page_size: 1
            },
            { signal: abortController.signal }
          ).catch(() => null)
        : Promise.resolve(null);
      const [nextProductGroupsResponse, nextChildCategoryFacetResponse] = await Promise.all([
        productGroupsPromise,
        childCategoryFacetPromise
      ]);

      if (abortController.signal.aborted) {
        return;
      }

      const committedState: ListingUrlState = {
        ...nextState,
        brands: nextBrandSlug,
        categorySlugs: nextContext.normalizedCategorySlugs,
        page: nextProductGroupsResponse.pagination.page,
        pageSize: nextProductGroupsResponse.pagination.page_size,
        parentSlug: nextParentCategorySlug,
        specFilters: nextSpecFiltersParam
      };
      const committedHref = buildProductListingHref({
        q: committedState.q,
        parentSlug: committedState.parentSlug || undefined,
        categorySlugs: committedState.categorySlugs,
        brands: committedState.brands || undefined,
        status: committedState.status || undefined,
        specFilters: committedState.specFilters,
        sort: committedState.sort,
        page: committedState.page,
        pageSize: committedState.pageSize
      });

      setListingState(committedState);
      setProductGroupsResponse(nextProductGroupsResponse);
      setAvailableChildCategoryCounts(
        mapChildCategoryFacetCounts(
          nextChildCategoryFacetResponse?.facets.child_categories ??
            nextProductGroupsResponse.facets.child_categories
        )
      );

      if (options.updateHistory && window.location.pathname + window.location.search !== committedHref) {
        if (options.historyMode === 'replace') {
          window.history.replaceState(null, '', committedHref);
        } else {
          window.history.pushState(null, '', committedHref);
        }
      }
    } catch (error) {
      if (!abortController.signal.aborted) {
        console.error('Failed to update product listing filters.', error);
      }
    } finally {
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
        pendingHrefRef.current = null;
        setPendingHref(null);
      }
    }
  }

  return (
    <div className="bg-subtle">
      {showCatalogHero ? (
        <HomeHeroBannerCarousel
          ariaLabel="Banner trang sản phẩm"
          banners={catalogBanners}
          companyInfo={catalogCompanyInfo}
          variant="page"
        />
      ) : null}

      <section className={showCatalogHero ? 'pt-8' : 'pt-10'}>
        <Container className="space-y-8">
          <nav className="type-caption flex flex-wrap items-center gap-2 text-body/60">
            <Link href="/">Trang chủ</Link>
            <span>/</span>
            <button
              className="transition hover:text-primaryStrong"
              onClick={() => handleNavigate(PRODUCT_LISTING_PATH)}
              type="button"
            >
              Sản phẩm
            </button>
            {pageHeading.breadcrumbCategories.map((category, index, categories) => {
              const isCurrent = index === categories.length - 1;
              const rootCategory = findProductCategoryRoot(categoryNodeMap, category.id);
              const href =
                !isCurrent && rootCategory
                  ? buildProductListingHref(
                      category.parent_id
                        ? {
                            parentSlug: getPublicProductCategorySlug(rootCategory),
                            categorySlugs: [getPublicProductCategorySlug(category)]
                          }
                        : { parentSlug: getPublicProductCategorySlug(category) }
                    )
                  : undefined;
              const label = formatPublicCategoryName(category.name) ?? category.name;

              return (
                <div className="contents" key={`${label}:${index}`}>
                  <span>/</span>
                  {href ? (
                    <button
                      className="text-body/75 transition hover:text-primaryStrong"
                      onClick={() => handleNavigate(href)}
                      type="button"
                    >
                      {label}
                    </button>
                  ) : (
                    <span className={isCurrent ? 'font-bold text-primaryStrong' : 'text-body/75'}>
                      {label}
                    </span>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="space-y-3 border-l-4 border-primary pl-5">
            <h1 className="type-page-title-compact text-secondary">{headingTitle}</h1>
            {headingDescription ? (
              <p className="type-body-lg max-w-[920px] text-body">{headingDescription}</p>
            ) : null}
            {showCatalogContent && catalogPageContent?.content_html ? (
              <HtmlContent className="max-w-[920px]" html={catalogPageContent.content_html} />
            ) : null}
          </div>
        </Container>
      </section>

      <section className="pb-20 pt-8">
        <Container className="space-y-10">
          <div className="grid gap-10 lg:grid-cols-[288px_minmax(0,1032px)]">
            <aside className="relative" aria-busy={isUpdating}>
              <ProductListingSidebar
                availableChildCategoryCounts={availableChildCategoryCounts}
                brandOptions={productGroupsResponse.facets.brands}
                categoryTree={categoryTree}
                currentBrandSlug={currentBrandSlug}
                currentPageSize={listingState.pageSize}
                currentQ={listingState.q}
                currentSpecFilters={currentSpecFiltersParam}
                currentStatus={listingState.status}
                currentSort={listingState.sort}
                initialSelectedCategoryIds={selectedCategoryIds}
                isPending={isUpdating}
                lockedParentCategoryId={lockedParentCategoryId}
                lockedParentCategorySlug={lockedParentCategorySlug}
                onNavigate={handleNavigate}
                specFacetGroups={productGroupsResponse.facets.specs}
                statusOptions={productGroupsResponse.facets.status}
              />
              {showPendingFeedback ? <SidebarPendingOverlay /> : null}
            </aside>

            <div className="space-y-8">
              <ProductGroupFilters
                currentBrands={currentBrandSlug}
                currentCategorySlugs={currentCategorySlugsParam}
                currentPageSize={listingState.pageSize}
                currentQ={listingState.q}
                currentSpecFilters={currentSpecFiltersParam}
                currentStatus={listingState.status}
                currentSort={listingState.sort}
                isPending={isUpdating}
                lockedParentCategorySlug={lockedParentCategorySlug}
                onNavigate={handleNavigate}
                resultsLabel={`Hiển thị ${productGroupsResponse.items.length} trên ${productGroupsResponse.pagination.total} sản phẩm`}
              />

              <div className="relative min-h-[400px]" aria-busy={isUpdating}>
                <div
                  className={[
                    'transition-opacity duration-200',
                    showPendingFeedback ? 'pointer-events-none opacity-70' : 'opacity-100'
                  ].join(' ')}
                >
                  <ProductGroupList productGroups={productGroupsResponse.items} columns="three" />
                  {productGroupsResponse.pagination.page_count > 1 ? (
                    <PaginationControls
                      buildHref={buildCurrentListingHref}
                      currentPage={productGroupsResponse.pagination.page}
                      onNavigate={handleNavigate}
                      pageCount={productGroupsResponse.pagination.page_count}
                    />
                  ) : null}
                </div>

                {showPendingFeedback ? <PendingOverlay /> : null}
              </div>
            </div>
          </div>
        </Container>
      </section>
      {showCatalogExtraBlocks ? (
        <ExtraBlocksRenderer blocks={catalogPageContent?.extra_blocks ?? null} containerSize="wide" />
      ) : null}
    </div>
  );
}

function parsePositiveNumber(value: string | null | undefined, fallback: number) {
  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
    return fallback;
  }

  return parsedValue;
}

function normalizeProductGroupSort(value: string | null | undefined): PublicProductGroupSort | '' {
  return value === 'newest' ||
    value === 'popular' ||
    value === 'name_asc' ||
    value === 'name_desc'
    ? value
    : '';
}

function normalizeProductGroupStatus(value: string | null | undefined): string {
  if (!value) {
    return '';
  }

  return parseCategorySlugList(value).includes('contact') ? 'contact' : '';
}

function parseSpecFilterTokenList(value: string | undefined): string[] {
  if (!value) {
    return [];
  }

  return [...new Set(value.split(',').map((item) => item.trim()).filter(Boolean))];
}

function parseListingUrlState(href: string): ListingUrlState {
  const url = new URL(href, 'http://songthanh.local');

  return {
    brands: parseCategorySlugList(url.searchParams.get('brands') ?? undefined)[0] ?? '',
    categorySlugs: parseCategorySlugList(url.searchParams.get('categories') ?? undefined),
    page: parsePositiveNumber(url.searchParams.get('page'), 1),
    pageSize: parsePositiveNumber(url.searchParams.get('page_size'), DEFAULT_PAGE_SIZE),
    parentSlug: url.searchParams.get('parent') ?? '',
    q: url.searchParams.get('q')?.trim() ?? '',
    sort: normalizeProductGroupSort(url.searchParams.get('sort')),
    specFilters: parseSpecFilterTokenList(url.searchParams.get('spec_filters') ?? undefined).join(','),
    status: normalizeProductGroupStatus(url.searchParams.get('status'))
  };
}

function normalizeClientHref(href: string): string {
  try {
    const url = new URL(href, 'http://songthanh.local');
    return `${url.pathname}${url.search}`;
  } catch {
    return href;
  }
}

function getCanonicalListingContext(params: {
  categoryNodeMap: Map<string, ProductCategoryTreeNode>;
  categorySlugMap: Map<string, ProductCategoryTreeNode>;
  parentSlug: string;
  categorySlugs: string[];
}): {
  lockedParentCategory: ProductCategoryTreeNode | null;
  normalizedCategoryIds: string[];
  normalizedCategorySlugs: string[];
} {
  const { categoryNodeMap, categorySlugMap, parentSlug, categorySlugs } = params;
  const explicitParentCandidate = parentSlug
    ? getProductCategoryNodeBySlugOrNull(categorySlugMap, parentSlug)
    : null;
  const explicitParent =
    explicitParentCandidate && !explicitParentCandidate.parent_id ? explicitParentCandidate : null;
  const parsedCategories = categorySlugs
    .map((slug) => getProductCategoryNodeBySlugOrNull(categorySlugMap, slug))
    .filter((category): category is ProductCategoryTreeNode => Boolean(category));

  if (explicitParent) {
    const descendantCategories = sortCategoryNodes(
      parsedCategories.filter(
        (category) =>
          category.id !== explicitParent.id &&
          isProductCategoryDescendant(categoryNodeMap, category.id, explicitParent.id)
      )
    );
    const normalizedCategorySlugs = descendantCategories.map((category) =>
      getPublicProductCategorySlug(category)
    );

    return {
      lockedParentCategory: explicitParent,
      normalizedCategoryIds: descendantCategories.map((category) => category.id),
      normalizedCategorySlugs
    };
  }

  if (parsedCategories.length === 0) {
    return {
      lockedParentCategory: null,
      normalizedCategoryIds: [],
      normalizedCategorySlugs: []
    };
  }

  const roots = parsedCategories
    .map((category) => findProductCategoryRoot(categoryNodeMap, category.id))
    .filter((category): category is ProductCategoryTreeNode => Boolean(category));
  const uniqueRootIds = [...new Set(roots.map((rootCategory) => rootCategory.id))];

  if (uniqueRootIds.length === 1) {
    const lockedParentCategory = roots[0] ?? null;
    const descendantCategories = sortCategoryNodes(
      parsedCategories.filter((category) => category.id !== lockedParentCategory?.id)
    );
    const normalizedCategorySlugs = descendantCategories.map((category) =>
      getPublicProductCategorySlug(category)
    );

    return {
      lockedParentCategory,
      normalizedCategoryIds: descendantCategories.map((category) => category.id),
      normalizedCategorySlugs
    };
  }

  const normalizedCategories = sortCategoryNodes(parsedCategories);
  const normalizedCategorySlugs = normalizedCategories.map((category) =>
    getPublicProductCategorySlug(category)
  );

  return {
    lockedParentCategory: null,
    normalizedCategoryIds: normalizedCategories.map((category) => category.id),
    normalizedCategorySlugs
  };
}

function sortCategoryNodes(nodes: readonly ProductCategoryTreeNode[]): ProductCategoryTreeNode[] {
  return [...nodes].sort((left, right) => {
    if (left.sort_order !== right.sort_order) {
      return left.sort_order - right.sort_order;
    }

    return left.name.localeCompare(right.name, 'vi', { sensitivity: 'base' });
  });
}

function buildListingPageHeading(params: {
  categoryNodeMap: Map<string, ProductCategoryTreeNode>;
  lockedParentCategory: ProductCategoryTreeNode | null;
  selectedCategories: ProductCategoryTreeNode[];
}): ListingPageHeading {
  const { categoryNodeMap, lockedParentCategory, selectedCategories } = params;
  const selectedSingleCategory = selectedCategories.length === 1 ? selectedCategories[0] : null;

  if (lockedParentCategory) {
    if (selectedSingleCategory) {
      return {
        title: `${lockedParentCategory.name} / ${
          formatPublicCategoryName(selectedSingleCategory.name) ?? selectedSingleCategory.name
        }`,
        description:
          selectedSingleCategory.description?.trim() ||
          lockedParentCategory.description?.trim() ||
          '',
        breadcrumbCategories: [lockedParentCategory, selectedSingleCategory]
      };
    }

    return {
      title: lockedParentCategory.name,
      description: lockedParentCategory.description?.trim() || '',
      breadcrumbCategories: [lockedParentCategory]
    };
  }

  if (selectedSingleCategory) {
    const breadcrumbCategories = getProductCategoryPath(categoryNodeMap, selectedSingleCategory.id);
    const rootCategory = breadcrumbCategories[0] ?? null;

    return {
      title: formatPublicCategoryName(selectedSingleCategory.name) ?? selectedSingleCategory.name,
      description:
        selectedSingleCategory.description?.trim() ||
        (rootCategory && rootCategory.id !== selectedSingleCategory.id
          ? rootCategory.description?.trim() || ''
          : ''),
      breadcrumbCategories
    };
  }

  return {
    title: 'Danh mục sản phẩm',
    description: '',
    breadcrumbCategories: []
  };
}

function mapChildCategoryFacetCounts(
  childCategoryFacets: PublicProductGroupsResponse['facets']['child_categories']
): Record<string, number> {
  return childCategoryFacets.reduce<Record<string, number>>((accumulator, item) => {
    accumulator[item.category_id] = item.count;
    return accumulator;
  }, {});
}

function getPaginationPages(currentPage: number, pageCount: number) {
  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4];
  }

  if (currentPage >= pageCount - 2) {
    return [pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
  }

  return [currentPage - 1, currentPage, currentPage + 1];
}

function PaginationControls({
  buildHref,
  currentPage,
  onNavigate,
  pageCount
}: {
  buildHref: (params: { page?: number }) => string;
  currentPage: number;
  onNavigate: (href: string, mode?: 'push' | 'replace') => void;
  pageCount: number;
}) {
  const paginationPages = getPaginationPages(currentPage, pageCount);
  const firstPaginationPage = paginationPages[0] ?? 1;
  const lastPaginationPage = paginationPages[paginationPages.length - 1] ?? 1;
  const showLeadingEllipsis = firstPaginationPage > 1;
  const showTrailingEllipsis = lastPaginationPage < pageCount;

  return (
    <div className="flex justify-center pt-4">
      <div className="inline-flex flex-wrap items-center gap-1">
        <PaginationButton
          disabled={currentPage <= 1}
          href={buildHref({ page: currentPage - 1 })}
          onNavigate={onNavigate}
        >
          <PaginationArrowIcon direction="left" />
        </PaginationButton>

        <PaginationButton
          disabled={currentPage <= 1}
          href={buildHref({ page: currentPage - 1 })}
          onNavigate={onNavigate}
          wide
        >
          Trước
        </PaginationButton>

        {showLeadingEllipsis ? (
          <>
            <PaginationButton href={buildHref({ page: 1 })} onNavigate={onNavigate}>
              1
            </PaginationButton>
            <span className="type-caption flex h-10 min-w-7 items-center justify-center px-1 text-body/55">
              ...
            </span>
          </>
        ) : null}

        {paginationPages.map((pageNumber) => (
          <PaginationButton
            active={pageNumber === currentPage}
            href={buildHref({ page: pageNumber })}
            key={pageNumber}
            onNavigate={onNavigate}
          >
            {pageNumber}
          </PaginationButton>
        ))}

        {showTrailingEllipsis ? (
          <>
            <span className="type-caption flex h-10 min-w-7 items-center justify-center px-1 text-body/55">
              ...
            </span>
            <PaginationButton href={buildHref({ page: pageCount })} onNavigate={onNavigate}>
              {pageCount}
            </PaginationButton>
          </>
        ) : null}

        <PaginationButton
          disabled={currentPage >= pageCount}
          href={buildHref({ page: currentPage + 1 })}
          onNavigate={onNavigate}
          wide
        >
          Sau
        </PaginationButton>

        <PaginationButton
          disabled={currentPage >= pageCount}
          href={buildHref({ page: currentPage + 1 })}
          onNavigate={onNavigate}
        >
          <PaginationArrowIcon direction="right" />
        </PaginationButton>
      </div>
    </div>
  );
}

function PaginationButton({
  active = false,
  children,
  disabled = false,
  href,
  onNavigate,
  wide = false
}: {
  active?: boolean;
  children: React.ReactNode;
  disabled?: boolean;
  href: string;
  onNavigate: (href: string, mode?: 'push' | 'replace') => void;
  wide?: boolean;
}) {
  const className = [
    'type-caption flex h-10 items-center justify-center rounded-xs transition',
    wide ? 'min-w-10 px-3 font-bold' : 'w-10',
    active
      ? 'bg-primaryStrong font-bold text-white'
      : disabled
        ? 'border border-borderSoft/25 bg-white text-body/35'
        : 'border border-borderSoft/35 bg-white font-medium text-body hover:border-primary hover:text-primary'
  ].join(' ');

  if (disabled) {
    return <span className={className}>{children}</span>;
  }

  return (
    <button className={className} onClick={() => onNavigate(href)} type="button">
      {children}
    </button>
  );
}

function PaginationArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={direction === 'left' ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5'}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function SidebarPendingOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-3 top-3 z-10 flex justify-end"
    >
      <div className="inline-flex items-center gap-2 rounded-xs border border-borderSoft/70 bg-white/95 px-3 py-2 text-[12px] font-semibold text-secondary shadow-soft">
        <Spinner />
        <span>Đang lọc...</span>
      </div>
    </div>
  );
}

function PendingOverlay() {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute inset-0 z-10 flex justify-center bg-white/35 pt-12 backdrop-blur-[1px]"
    >
      <div className="inline-flex items-center gap-2.5 rounded-sm border border-borderSoft bg-white px-5 py-3 shadow-action">
        <Spinner />
        <span className="type-body-sm font-semibold text-secondary">
          Đang lọc sản phẩm...
        </span>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 animate-spin text-primary motion-reduce:animate-none"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2.5"
      />
      <path
        d="M21 12a9 9 0 00-9-9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}
