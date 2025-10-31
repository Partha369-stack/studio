'use client';
import { ProductCard } from '@/components/machine/product-card';
import { type Product } from '@/lib/products';
import { CartItem } from '@/app/machine/[machineId]/page';

type ProductGridProps = {
  products: Product[];
  cartItems: CartItem[];
  onQuantityChange: (productId: string, newQuantity: number) => void;
};

export function ProductGrid({ products, cartItems, onQuantityChange }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 animate-in fade-in duration-500 delay-300">
      {products.map((product) => {
        const cartItem = cartItems.find((item) => item.product.id === product.id);
        const cartQuantity = cartItem ? cartItem.quantity : 0;
        return (
          <ProductCard
            key={product.id}
            product={product}
            cartQuantity={cartQuantity}
            onQuantityChange={onQuantityChange}
          />
        );
      })}
    </div>
  );
}
