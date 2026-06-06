'use client';

import { useMemo } from 'react';

import { useSiteShell } from '@/features/site-shell/SiteShellProvider';
import type {
  PublicProductGroupDetailResponse,
  PublicProductImage,
  PublicProductVariant
} from '@/types/contracts/public-product-groups';

import { ProductGallery } from './ProductGallery';
import { ProductQuickSpecs } from './ProductQuickSpecs';
import { ProductVariantSelector } from './ProductVariantSelector';
import {
  buildProductQuoteRequestItem,
  getProductRequestActionLabel
} from './quote-request-context';

type ProductDetailOverviewProps = Pick<
  PublicProductGroupDetailResponse,
  'product_group' | 'images' | 'shared_spec_groups'
> & {
  hotline: string | null;
  onSelectVariant: (variantId: string) => void;
  selectedVariant: PublicProductVariant | null;
  selectedVariantId: string | null;
  variants: PublicProductVariant[];
};

function buildGalleryImages(
  productGroup: PublicProductGroupDetailResponse['product_group'],
  images: PublicProductImage[],
  selectedVariantId: string | null
): PublicProductImage[] {
  const variantImages = selectedVariantId
    ? images.filter((image) => image.product_variant_id === selectedVariantId)
    : [];
  if (variantImages.length > 0) {
    return variantImages;
  }

  const groupImages = images.filter((image) => image.product_variant_id === null);
  if (groupImages.length > 0) {
    return groupImages;
  }

  if (!productGroup.thumbnail_file) {
    return [];
  }

  return [
    {
      id: `thumbnail:${productGroup.thumbnail_file.id}`,
      product_group_id: productGroup.id,
      product_variant_id: null,
      file_id: productGroup.thumbnail_file.id,
      alt_text: productGroup.name,
      sort_order: 0,
      file: productGroup.thumbnail_file
    }
  ];
}

function buildSelectedVariantName(
  productName: string,
  selectedVariant: PublicProductVariant | null
): string | null {
  const variantName = selectedVariant?.variant_name?.trim();

  if (variantName) {
    return variantName;
  }

  const fallbackName = productName.trim();
  return fallbackName.length > 0 ? fallbackName : null;
}

function buildBrandValue(
  productGroup: PublicProductGroupDetailResponse['product_group']
): string {
  const brandName = productGroup.brand_name?.trim();
  return brandName && brandName.length > 0 ? brandName : 'Đang cập nhật';
}

export function ProductDetailOverview({
  product_group,
  images,
  shared_spec_groups,
  selectedVariant,
  selectedVariantId,
  variants,
  onSelectVariant
}: ProductDetailOverviewProps) {
  const { addQuoteRequestItem, openQuoteRequest } = useSiteShell();
  const galleryImages = useMemo(
    () => buildGalleryImages(product_group, images, selectedVariantId),
    [images, product_group, selectedVariantId]
  );
  const selectedModelCode = selectedVariant?.model_code?.trim() || 'Đang cập nhật';
  const selectedVariantName = buildSelectedVariantName(
    product_group.name,
    selectedVariant
  );
  const brandValue = buildBrandValue(product_group);
  const quoteRequestItem = useMemo(
    () => buildProductQuoteRequestItem(product_group, selectedVariant),
    [product_group, selectedVariant]
  );
  const requestActionLabel = getProductRequestActionLabel(selectedVariant);

  return (
    <section className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-start">
      <div className="space-y-6 xl:sticky xl:top-24 xl:self-start">
        <ProductGallery fallbackLabel={product_group.name} images={galleryImages} />
      </div>

      <div className="space-y-7 xl:pt-1">
        <div className="space-y-3">
          <h1 className="font-display text-[36px] font-extrabold leading-[45px] tracking-[-0.02em] text-secondary md:text-[42px] md:leading-[48px]">
            {product_group.name}
          </h1>

          {selectedVariant?.variant_name?.trim() ? (
            <p className="text-[18px] font-semibold leading-7 text-secondary">
              {selectedVariant.variant_name.trim()}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-sm border border-[#D7E3FA] bg-white px-4 py-4">
            <p className="text-[12px] font-bold leading-4 text-body">Mã sản phẩm</p>
            <p className="mt-1 text-[16px] font-bold leading-7 text-secondary md:text-[18px]">
              {selectedModelCode}
            </p>
          </div>

          <div className="rounded-sm border border-[#D7E3FA] bg-white px-4 py-4">
            <p className="text-[12px] font-bold leading-4 text-body">Thương hiệu</p>
            <p className="mt-1 text-[16px] font-bold leading-7 text-secondary md:text-[18px]">
              {brandValue}
            </p>
          </div>
        </div>

        <ProductVariantSelector
          categoryName={product_group.category_name}
          onSelectVariant={onSelectVariant}
          productName={product_group.name}
          selectedVariantId={selectedVariantId}
          variants={variants}
        />

        <ProductQuickSpecs
          maxItems={5}
          sharedSpecGroups={shared_spec_groups}
          tone="hero"
          variantSpecGroups={selectedVariant?.spec_groups ?? []}
        />

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
          <button
            className="inline-flex h-[68px] w-full items-center justify-center rounded-xs bg-primary px-6 text-[18px] font-extrabold leading-7 text-white shadow-action transition hover:bg-primaryStrong"
            onClick={() => openQuoteRequest(quoteRequestItem)}
            type="button"
          >
            {requestActionLabel}
          </button>

          <button
            className="inline-flex h-[68px] w-full items-center justify-center rounded-xs border border-primary/18 bg-white px-5 text-[14px] font-bold text-primaryStrong transition hover:border-primary hover:bg-subtle hover:text-primary"
            onClick={() => addQuoteRequestItem(quoteRequestItem)}
            type="button"
          >
            Thêm vào danh sách
          </button>
        </div>
      </div>
    </section>
  );
}
