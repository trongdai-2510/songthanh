import { publicFetcher } from './public-fetcher';
import type { PublicBrandDetailResponse, PublicBrandsResponse } from '@/types/contracts/public-brands';

type GetPublicBrandsParams = {
  q?: string;
  page?: number;
  page_size?: number;
};

export async function getPublicBrands(
  params?: GetPublicBrandsParams
): Promise<PublicBrandsResponse> {
  const searchParams = new URLSearchParams();

  if (params?.q) searchParams.set('q', params.q);
  if (typeof params?.page === 'number') searchParams.set('page', String(params.page));
  if (typeof params?.page_size === 'number') searchParams.set('page_size', String(params.page_size));

  const queryString = searchParams.toString();
  return publicFetcher<PublicBrandsResponse>(`/public/brands${queryString ? `?${queryString}` : ''}`);
}

export async function getPublicBrandBySlug(slug: string): Promise<PublicBrandDetailResponse> {
  return publicFetcher<PublicBrandDetailResponse>(`/public/brands/${encodeURIComponent(slug)}`);
}
