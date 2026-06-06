import Link from 'next/link';

import { Container } from '@/components/ui/Container';
import { ProductCategoryGrid } from '@/features/product-categories/ProductCategoryGrid';
import { ProductGroupList } from '@/features/product-groups/ProductGroupList';
import { getPublicProductCategories } from '@/lib/api/public-product-categories';
import { getPublicProductGroups } from '@/lib/api/public-product-groups';
import type { PublicProductGroupListItem } from '@/types/contracts/public-product-groups';

type SearchResultsPageProps = {
  query: string;
  page: number;
  pageSize: number;
};

function getPaginationPages(currentPage: number, pageCount: number) {
  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const startPage = Math.max(1, Math.min(currentPage - 1, pageCount - 4));
  return Array.from({ length: 5 }, (_, index) => startPage + index);
}

function buildSearchHref({
  q,
  page,
  pageSize
}: {
  q: string;
  page: number;
  pageSize: number;
}) {
  const nextSearchParams = new URLSearchParams();

  if (q) {
    nextSearchParams.set('q', q);
  }

  if (page > 1) {
    nextSearchParams.set('page', String(page));
  }

  if (pageSize !== 9) {
    nextSearchParams.set('page_size', String(pageSize));
  }

  const queryString = nextSearchParams.toString();
  return queryString ? `/tim-kiem?${queryString}` : '/tim-kiem';
}

export async function SearchResultsPage({
  query,
  page,
  pageSize
}: SearchResultsPageProps) {
  const normalizedQuery = query.trim();
  const [categoriesResponse, productResponse] = await Promise.all([
    getPublicProductCategories().catch(() => ({ items: [] })),
    normalizedQuery
      ? getPublicProductGroups({
          q: normalizedQuery,
          page,
          page_size: pageSize
        }).catch(() => null)
      : Promise.resolve(null)
  ]);

  const suggestedCategories = categoriesResponse.items.slice(0, 6);
  const productItems: PublicProductGroupListItem[] = productResponse?.items ?? [];
  const pagination = productResponse?.pagination ?? {
    page: 1,
    page_size: pageSize,
    total: 0,
    page_count: 1
  };
  const paginationPages = getPaginationPages(pagination.page, pagination.page_count);
  const hasQuery = normalizedQuery.length > 0;
  const hasResults = productItems.length > 0;

  return (
    <div className="bg-white">
      <section className="py-12">
        <Container className="space-y-8" size="wide">
          <nav className="type-body-sm flex items-center gap-2 font-medium text-body">
            <Link href="/">Trang chủ</Link>
            <span>/</span>
            <span className="text-primary">Kết quả tìm kiếm</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-6 pb-2">
            <div className="max-w-5xl">
              <h1 className="type-page-title text-secondary">
                {hasQuery ? `Kết quả tìm kiếm cho “${normalizedQuery}”` : 'Tìm kiếm sản phẩm'}
              </h1>
            </div>

            <form
              action="/tim-kiem"
              className="grid w-full max-w-[420px] grid-cols-[minmax(0,1fr)_auto] rounded-xs border border-borderSoft bg-white shadow-soft"
            >
              <input
                className="type-body-sm h-10 min-w-0 rounded-l-xs px-4 text-secondary outline-none"
                defaultValue={normalizedQuery}
                name="q"
                placeholder="Tìm nhóm sản phẩm"
              />
              <button className="type-button h-10 rounded-r-xs bg-primary px-5 text-white" type="submit">
                Tìm
              </button>
            </form>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-16">
        <Container className="space-y-8" size="wide">
          {hasQuery ? (
            hasResults ? (
              <>
                <ProductGroupList productGroups={productItems} columns="three" />

                <div className="type-body-sm flex flex-wrap items-center justify-between gap-3 rounded-sm border border-borderSoft bg-surface px-5 py-4 text-body">
                  <span>
                    Trang {pagination.page} / {pagination.page_count}
                  </span>
                  <span>{pagination.total} kết quả sản phẩm</span>
                </div>

                {pagination.page_count > 1 ? (
                  <div className="flex justify-center gap-2 py-2">
                    {pagination.page > 1 ? (
                      <Link
                        className="type-body flex h-10 min-w-10 items-center justify-center rounded-xs border border-borderSoft px-3 font-semibold text-secondary"
                        href={buildSearchHref({
                          q: normalizedQuery,
                          page: pagination.page - 1,
                          pageSize
                        })}
                      >
                        ‹
                      </Link>
                    ) : (
                      <span className="type-body flex h-10 min-w-10 items-center justify-center rounded-xs border border-borderSoft px-3 font-semibold text-secondary opacity-40">
                        ‹
                      </span>
                    )}

                    {paginationPages.map((pageNumber) => (
                      <Link
                        aria-current={pageNumber === pagination.page ? 'page' : undefined}
                        className={[
                          'type-body flex h-10 min-w-10 items-center justify-center rounded-xs px-3 font-semibold',
                          pageNumber === pagination.page
                            ? 'bg-primary text-white'
                            : 'border border-borderSoft text-secondary'
                        ].join(' ')}
                        href={buildSearchHref({
                          q: normalizedQuery,
                          page: pageNumber,
                          pageSize
                        })}
                        key={pageNumber}
                      >
                        {pageNumber}
                      </Link>
                    ))}

                    {pagination.page < pagination.page_count ? (
                      <Link
                        className="type-body flex h-10 min-w-10 items-center justify-center rounded-xs border border-borderSoft px-3 font-semibold text-secondary"
                        href={buildSearchHref({
                          q: normalizedQuery,
                          page: pagination.page + 1,
                          pageSize
                        })}
                      >
                        ›
                      </Link>
                    ) : (
                      <span className="type-body flex h-10 min-w-10 items-center justify-center rounded-xs border border-borderSoft px-3 font-semibold text-secondary opacity-40">
                        ›
                      </span>
                    )}
                  </div>
                ) : null}
              </>
            ) : (
              <div className="space-y-8">
                <div className="rounded-sm border border-borderSoft bg-surface px-8 py-10">
                  <h2 className="type-card-title text-secondary">Chưa có kết quả phù hợp</h2>
                </div>

                {suggestedCategories.length > 0 ? (
                  <div className="space-y-4">
                    <h2 className="type-section-title text-secondary">Danh mục gợi ý</h2>
                    <ProductCategoryGrid categories={suggestedCategories} columns="three" />
                  </div>
                ) : null}
              </div>
            )
          ) : (
            <div className="space-y-8">
              <div className="rounded-sm border border-borderSoft bg-surface px-8 py-10">
                <h2 className="type-card-title text-secondary">Bắt đầu với tìm kiếm sản phẩm</h2>
              </div>

              {suggestedCategories.length > 0 ? (
                <div className="space-y-4">
                  <h2 className="type-section-title text-secondary">Danh mục phổ biến</h2>
                  <ProductCategoryGrid categories={suggestedCategories} columns="three" />
                </div>
              ) : null}
            </div>
          )}
        </Container>
      </section>

      <section className="bg-white pb-24">
        <Container className="rounded-sm bg-[#213145] p-12 text-white" size="wide">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <h2 className="type-section-title">Không tìm thấy thứ bạn cần?</h2>
            </div>
            <Link
              className="type-button-lg inline-flex h-14 items-center rounded-xs bg-primary px-7 text-white"
              href="/lien-he"
            >
              Liên hệ ngay
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
