import { notFound } from 'next/navigation';

import {
  buildProductCategoryTree,
  createProductCategoryNodeMap,
  findProductCategoryRoot,
  getPublicProductCategorySlug,
  getProductCategoryPath
} from '@/features/product-categories/product-category-tree';
import { buildProductListingHref } from '@/features/product-categories/product-category-routing';
import { ProductDetailContent } from '@/features/product-detail/ProductDetailContent';
import type { PublicApiError } from '@/lib/api/public-fetcher';
import { getPublicProductCategories } from '@/lib/api/public-product-categories';
import { getPublicProductGroupBySlug, getPublicProductGroups } from '@/lib/api/public-product-groups';
import { getPublicSiteShell } from '@/lib/api/public-site-shell';

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: Promise<{
    variant?: string;
  }>;
};

export default async function ProductDetailPage({
  params,
  searchParams
}: ProductDetailPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = (await searchParams) ?? {};
  const initialVariantModelCode =
    typeof resolvedSearchParams.variant === 'string'
      ? resolvedSearchParams.variant
      : null;

  const detail = await getPublicProductGroupBySlug(slug).catch((error: PublicApiError) => {
    if (error?.status === 404) {
      notFound();
    }

    throw error;
  });

  const [relatedResponse, shell, categoriesResponse] = await Promise.all([
    detail.product_group.category_id
      ? getPublicProductGroups({
          category_id: detail.product_group.category_id,
          page: 1,
          page_size: 4
        }).catch(() => ({
          items: [],
          pagination: { page: 1, page_size: 4, total: 0, page_count: 1 },
          filters: {
            q: null,
            category_id: detail.product_group.category_id,
            brand_id: null,
            brands: null,
            status: null,
            sort: null,
            spec_filters: []
          },
          facets: {
            brands: [],
            status: [],
            child_categories: [],
            specs: []
          }
        }))
      : Promise.resolve({
          items: [],
          pagination: { page: 1, page_size: 4, total: 0, page_count: 1 },
          filters: {
            q: null,
            category_id: null,
            brand_id: null,
            brands: null,
            status: null,
            sort: null,
            spec_filters: []
          },
          facets: {
            brands: [],
            status: [],
            child_categories: [],
            specs: []
          }
        }),
    getPublicSiteShell().catch(() => ({
      company_info: null,
      social_links: [],
      header_menu: null,
      footer_quick_menu: null,
      footer_support_menu: null,
      footer_legal_menu: null
    })),
    getPublicProductCategories().catch(() => ({ items: [] }))
  ]);

  const relatedItems = relatedResponse.items.filter((item) => item.id !== detail.product_group.id);
  const categoryTree = buildProductCategoryTree(categoriesResponse.items);
  const categoryNodeMap = createProductCategoryNodeMap(categoryTree);
  const categoryPath = getProductCategoryPath(categoryNodeMap, detail.product_group.category_id);
  const rootCategory =
    categoryPath[0] ??
    findProductCategoryRoot(categoryNodeMap, detail.product_group.category_id);
  const categoryBreadcrumbItems =
    categoryPath.length > 0
        ? categoryPath.map((category, index) => ({
            href: buildProductListingHref(
              category.parent_id && rootCategory
              ? {
                  parentSlug: getPublicProductCategorySlug(rootCategory),
                  categorySlugs: [getPublicProductCategorySlug(category)]
                }
              : { parentSlug: getPublicProductCategorySlug(category) }
          ),
          id: category.id,
          label: category.name,
          isCurrent: index === categoryPath.length - 1
        }))
      : detail.product_group.category_name
        ? [
            {
              href: buildProductListingHref(),
              id: detail.product_group.category_id,
              label: detail.product_group.category_name,
              isCurrent: true
            }
          ]
        : [];

  return (
    <ProductDetailContent
      categoryBreadcrumbItems={categoryBreadcrumbItems}
      detail={detail}
      hotline={shell.company_info?.hotline ?? null}
      initialVariantModelCode={initialVariantModelCode}
      relatedItems={relatedItems}
    />
  );
}
