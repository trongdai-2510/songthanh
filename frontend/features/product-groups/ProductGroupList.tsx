import type { PublicProductGroupListItem } from '@/types/contracts/public-product-groups';

import { ProductGroupCard } from './ProductGroupCard';

type ProductGroupListProps = {
  productGroups: PublicProductGroupListItem[];
  columns?: 'three' | 'four';
};

export function ProductGroupList({ productGroups, columns = 'three' }: ProductGroupListProps) {
  const gridClassName =
    columns === 'four'
      ? 'grid gap-6 md:grid-cols-2 xl:grid-cols-4'
      : 'grid gap-6 md:grid-cols-2 xl:grid-cols-3';

  if (productGroups.length === 0) {
    return (
      <div className="rounded-sm border border-borderSoft/30 bg-white px-8 py-12 shadow-soft">
        <h3 className="font-display text-[24px] font-extrabold leading-8 text-secondary">
          Không tìm thấy sản phẩm phù hợp
        </h3>
        <p className="mt-2 max-w-[44ch] text-[15px] leading-6 text-body">
          Thử điều chỉnh từ khóa, thương hiệu hoặc danh mục con để tiếp tục tra cứu.
        </p>
      </div>
    );
  }

  return (
    <div className={gridClassName}>
      {productGroups.map((productGroup) => (
        <ProductGroupCard key={productGroup.id} productGroup={productGroup} />
      ))}
    </div>
  );
}
