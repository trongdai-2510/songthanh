import type { PublicProductCategory } from '@/types/contracts/public-product-categories';
import { ProductCategoryCard } from './ProductCategoryCard';

type ProductCategoryGridProps = {
  categories: PublicProductCategory[];
  columns?: 'three' | 'four';
};

export function ProductCategoryGrid({ categories, columns = 'three' }: ProductCategoryGridProps) {
  if (categories.length === 0) {
    return (
      <div className="type-body-sm rounded-sm border border-borderSoft bg-surface px-5 py-6 text-body">
        Danh mục sản phẩm đang được cập nhật.
      </div>
    );
  }

  const gridClassName =
    columns === 'four'
      ? 'grid gap-6 md:grid-cols-2 xl:grid-cols-4'
      : 'grid gap-6 md:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={gridClassName}>
      {categories.map((category) => (
        <ProductCategoryCard category={category} key={category.id} />
      ))}
    </div>
  );
}
