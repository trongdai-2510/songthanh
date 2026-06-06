import Link from 'next/link';

import { resolvePublicFileSource } from '@/lib/public-file';
import type { PublicProductGroupListItem } from '@/types/contracts/public-product-groups';

type RelatedProductsProps = {
  items: PublicProductGroupListItem[];
};

function getCardDescription(item: PublicProductGroupListItem) {
  return item.category_name || item.brand_name || 'Sản phẩm liên quan';
}

export function RelatedProducts({ items }: RelatedProductsProps) {
  const safeItems = items.slice(0, 4);

  if (safeItems.length === 0) {
    return null;
  }

  return (
    <section className="space-y-8">
      <div>
        <h2 className="type-section-title text-secondary">Sản phẩm liên quan</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {safeItems.map((item) => {
          const thumbnailSource = resolvePublicFileSource(item.thumbnail_file);

          return (
            <article
              className="flex min-h-[415px] flex-col rounded-sm border border-borderSoft/20 bg-white p-6 shadow-soft"
              key={item.id}
            >
              <div className="rounded-sm bg-panel p-4">
                {thumbnailSource ? (
                  <img
                    alt={item.name}
                    className="h-[216px] w-full rounded-sm object-contain bg-white"
                    decoding="async"
                    loading="lazy"
                    src={thumbnailSource}
                  />
                ) : (
                  <div className="flex h-[216px] items-center justify-center rounded-sm border border-borderSoft bg-white/80">
                    <span className="text-[12px] font-semibold leading-4 text-secondary">
                      Hình ảnh đang cập nhật
                    </span>
                  </div>
                )}
              </div>
              <p className="type-label mt-5 font-bold uppercase text-body">
                {getCardDescription(item)}
              </p>
              <Link href={`/san-pham/${encodeURIComponent(item.slug)}`}>
                <h3 className="type-product-title mt-2 text-secondary transition hover:text-primary">
                  {item.name}
                </h3>
              </Link>
              <Link
                className="type-button mt-auto inline-flex items-center gap-2 pt-6 text-primary"
                href={`/san-pham/${encodeURIComponent(item.slug)}`}
              >
                Xem chi tiết
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
