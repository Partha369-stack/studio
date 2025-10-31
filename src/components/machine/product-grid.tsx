'use client';
import { ProductCard } from '@/components/machine/product-card';
import { type Product } from '@/lib/products';

type ProductGridProps = {
  products: Product[];
  addToCart: (product: Product, quantity: number) => void;
};

export function ProductGrid({ products, addToCart }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4 animate-in fade-in duration-500 delay-300">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
}
