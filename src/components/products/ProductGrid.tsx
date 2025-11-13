import ProductCard from './ProductCard';
import type { Product } from '@/lib/types';

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
        <div className="text-center py-16 text-muted-foreground">
            <p className="font-headline text-2xl">No products found.</p>
            <p>The collection is being woven into existence. Check back soon.</p>
        </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
