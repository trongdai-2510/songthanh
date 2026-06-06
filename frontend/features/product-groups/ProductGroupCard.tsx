'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { useSiteShell } from '@/features/site-shell/SiteShellProvider';
import { resolvePublicFileSource } from '@/lib/public-file';
import type { PublicProductGroupListItem } from '@/types/contracts/public-product-groups';

type ProductGroupCardProps = {
  productGroup: PublicProductGroupListItem;
  variant?: 'default' | 'homeFeatured';
};

function getProductDescription(productGroup: PublicProductGroupListItem) {
  return productGroup.short_description || '';
}

export function ProductGroupCard({
  productGroup,
  variant = 'default'
}: ProductGroupCardProps) {
  const { openQuoteRequest } = useSiteShell();
  const [imageHidden, setImageHidden] = useState(false);
  const description = getProductDescription(productGroup).trim();
  const detailHref =
    (productGroup as PublicProductGroupListItem & { href?: string }).href?.trim() ||
    `/san-pham/${encodeURIComponent(productGroup.slug)}`;
  const thumbnailSource = useMemo(
    () => resolvePublicFileSource(productGroup.thumbnail_file),
    [productGroup.thumbnail_file]
  );
  const hasThumbnail = Boolean(thumbnailSource) && !imageHidden;
  const isHomeFeatured = variant === 'homeFeatured';
  const articleClassName = [
    'flex h-full flex-col overflow-hidden rounded-sm border border-borderSoft/20 bg-white shadow-soft',
    isHomeFeatured ? 'min-h-[568px]' : 'min-h-[584px]'
  ].join(' ');
  const mediaShellClassName = [
    'relative border-b border-borderSoft/20 bg-white',
    isHomeFeatured ? 'p-4' : 'p-5'
  ].join(' ');
  const mediaFrameClassName = [
    'relative flex cursor-pointer items-center justify-center overflow-hidden rounded-sm bg-panel',
    isHomeFeatured
      ? 'h-[238px] px-5 py-5 sm:h-[252px] lg:h-[276px] xl:h-[286px]'
      : 'h-[286px] px-6 py-6'
  ].join(' ');
  const imageClassName = 'object-contain';
  const imageSizes = isHomeFeatured
    ? '(min-width: 1280px) 22vw, (min-width: 1024px) 28vw, (min-width: 640px) 42vw, 88vw'
    : '(min-width: 1280px) 25vw, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw';
  const bodyClassName = [
    'flex flex-1 flex-col',
    isHomeFeatured ? 'px-5 py-5' : 'px-6 py-6'
  ].join(' ');
  const titleClassName = [
    'font-display text-[20px] font-bold leading-7 text-secondary transition hover:text-primary',
    isHomeFeatured ? 'line-clamp-2 min-h-[56px]' : ''
  ].join(' ');
  const brandLabel = productGroup.brand_name?.trim() || 'Đang cập nhật';

  return (
    <article className={articleClassName}>
      <div className={mediaShellClassName}>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(239,244,255,0.22),rgba(239,244,255,0))]" />

        <Link
          aria-label={`Xem chi tiết ${productGroup.name}`}
          className="relative block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryStrong/30"
          href={detailHref}
        >
          <div className={mediaFrameClassName}>
            {hasThumbnail && thumbnailSource ? (
              <Image
                alt={productGroup.name}
                className={imageClassName}
                fill
                onError={() => setImageHidden(true)}
                sizes={imageSizes}
                src={thumbnailSource}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-sm border border-white/80 bg-white/80">
                <span className="type-caption inline-flex rounded-xs bg-white px-3 py-1 font-bold text-primary">
                  Hình ảnh đang cập nhật
                </span>
              </div>
            )}
          </div>
        </Link>
      </div>

      <div className={bodyClassName}>
        <div className="space-y-3">
          <p className="text-[12px] font-medium leading-5 text-body/62">{brandLabel}</p>

          <Link href={detailHref}>
            <h3 className={titleClassName}>
              {productGroup.name}
            </h3>
          </Link>

          {description ? (
            <p className="line-clamp-2 min-h-[48px] text-[14px] leading-6 text-body/80">
              {description}
            </p>
          ) : null}
        </div>

        <div className="mt-auto space-y-4 pt-5">
          <div className="border-t border-borderSoft/20 pt-4">
            <p className="text-[11px] font-semibold leading-4 text-body/58">
              Giá tham khảo
            </p>
            <p className="mt-1 text-[18px] font-bold leading-7 text-secondary">
              Đang cập nhật
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              className="h-10 whitespace-nowrap border-none px-3 text-[11px] font-bold leading-[16.5px] shadow-none"
              onClick={() =>
                openQuoteRequest({
                  product_group_id: productGroup.id,
                  product_name: productGroup.name,
                  request_kind: 'general'
                })
              }
              size="sm"
            >
              Gửi yêu cầu
            </Button>
            <Link
              className="inline-flex h-10 whitespace-nowrap items-center justify-center rounded-xs border border-primary/20 bg-white px-3 text-[11px] font-bold leading-[16.5px] text-primaryStrong transition hover:border-primary hover:text-primary"
              href={detailHref}
            >
              Xem chi tiết
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
