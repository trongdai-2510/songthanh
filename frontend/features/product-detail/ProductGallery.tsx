'use client';

import { useEffect, useMemo, useState } from 'react';

import { resolvePublicFileSource } from '@/lib/public-file';
import type { PublicProductImage } from '@/types/contracts/public-product-groups';

type ProductGalleryProps = {
  images: PublicProductImage[];
  fallbackLabel: string;
};

function ThumbnailFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-sm border border-white/80 bg-white/80">
      <div className="grid h-12 w-12 grid-cols-2 gap-1.5">
        <span className="rounded-[6px] bg-primary/15" />
        <span className="rounded-[6px] bg-primary/10" />
        <span className="rounded-[6px] bg-primary/10" />
        <span className="rounded-[6px] bg-primary/15" />
      </div>
    </div>
  );
}

export function ProductGallery({ images, fallbackLabel }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  const selectedImage = useMemo(() => images[selectedIndex] ?? null, [images, selectedIndex]);
  const selectedImageSource = resolvePublicFileSource(selectedImage?.file);
  const thumbnailImages = useMemo(() => images.slice(0, 2), [images]);
  const thumbnailGridClass =
    thumbnailImages.length > 1 || thumbnailImages.length === 0 ? 'grid-cols-2' : 'grid-cols-1';

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-borderSoft/20 bg-white p-12 shadow-soft">
        <div className="relative flex h-[342px] items-center justify-center overflow-hidden rounded-sm bg-panel">
          {selectedImageSource ? (
            <img
              alt={selectedImage?.alt_text || fallbackLabel}
              className="h-full w-full object-contain p-6"
              decoding="async"
              src={selectedImageSource}
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(239,244,255,0.72),rgba(255,255,255,0)),radial-gradient(circle_at_20%_18%,rgba(0,96,230,0.12),transparent_34%),radial-gradient(circle_at_88%_74%,rgba(211,228,254,0.82),transparent_32%)]" />
              <div className="absolute inset-0 opacity-45">
                <span className="absolute left-[10%] top-[22%] h-px w-[58%] bg-primary/10" />
                <span className="absolute bottom-[24%] right-[10%] h-px w-[48%] bg-primary/10" />
                <span className="absolute left-[30%] top-0 h-full w-px bg-primary/10" />
                <span className="absolute right-[22%] top-0 h-full w-px bg-primary/10" />
              </div>
              <div className="relative flex h-[262px] w-[262px] items-center justify-center rounded-sm border border-white/80 bg-white/80 px-8 text-center">
                <span className="type-caption inline-flex rounded-xs bg-white px-3 py-1 font-bold text-primary">
                  Hình ảnh đang cập nhật
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={`grid ${thumbnailGridClass} gap-4`}>
        {(thumbnailImages.length > 0 ? thumbnailImages : [null, null]).map((image, index) => {
          const thumbnailSource = resolvePublicFileSource(image?.file);
          const isSelected = index === selectedIndex;

          return (
            <button
              className={[
                'relative flex h-[134px] overflow-hidden rounded-sm border bg-white p-2 shadow-soft transition',
                isSelected ? 'border-primary' : 'border-borderSoft'
              ].join(' ')}
              key={image?.id ?? `fallback-${index}`}
              onClick={() => {
                if (image) {
                  setSelectedIndex(index);
                }
              }}
              type="button"
            >
              <div className="absolute inset-2 rounded-sm bg-panel" />
              {thumbnailSource ? (
                <img
                  alt={image?.alt_text || fallbackLabel}
                  className="relative h-full w-full rounded-sm object-contain p-4"
                  decoding="async"
                  src={thumbnailSource}
                />
              ) : (
                <ThumbnailFallback />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
