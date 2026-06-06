import type { Metadata } from 'next';

import { SearchResultsPage } from '@/features/search-results/SearchResultsPage';

type SearchRoutePageProps = {
  searchParams?: Promise<{
    q?: string;
    page?: string;
    page_size?: string;
  }>;
};

function parsePositiveNumber(value: string | undefined, fallback: number) {
  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
    return fallback;
  }

  return parsedValue;
}

export const metadata: Metadata = {
  title: 'Tìm kiếm | Song Thanh',
  description: 'Tìm kiếm nhóm sản phẩm đang được Song Thanh giới thiệu.'
};

export default async function SearchRoutePage({ searchParams }: SearchRoutePageProps) {
  const params = (await searchParams) ?? {};
  const query = typeof params.q === 'string' ? params.q : '';
  const page = parsePositiveNumber(params.page, 1);
  const pageSize = parsePositiveNumber(params.page_size, 9);

  return <SearchResultsPage page={page} pageSize={pageSize} query={query} />;
}
