'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ProductGrid } from '@/components/machine/product-grid';
import { MachineHeader } from '@/components/machine/machine-header';
import { CartDrawer } from '@/components/machine/cart-drawer';
import { products as allProducts, type Product } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';

export type CartItem = {
  product: Product;
  quantity: number;
};

export default function MachinePage() {
  const params = useParams();
  const machineId = params.machineId as string;
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);

  // Simulate fetching products for the machine
  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, you would fetch this from a database based on machineId
      const machineProducts = allProducts.slice(0, 12);
      setProducts(machineProducts);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const updateCartItemQuantity = (productId: string, newQuantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === productId
      );

      if (newQuantity <= 0) {
        // Remove item if quantity is 0 or less
        return prevCart.filter((item) => item.product.id !== productId);
      }

      if (existingItem) {
        // Update quantity for existing item
        return prevCart.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        );
      } else {
        // Add new item to cart
        const product = allProducts.find((p) => p.id === productId);
        if (product) {
          return [...prevCart, { product, quantity: newQuantity }];
        }
      }
      return prevCart;
    });
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-[#E5E7EB] overflow-x-hidden">
      <MachineHeader
        machineId={machineId}
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="container mx-auto flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1200px]">
        <div className="mb-4 text-left animate-in fade-in slide-in-from-bottom-4 duration-500 sm:mb-6">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Choose Your Snacks
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Fresh snacks and beverages available 24/7
          </p>
        </div>
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : products.length > 0 ? (
          <ProductGrid products={products} cartItems={cart} onQuantityChange={updateCartItemQuantity} />
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No products available for this machine.</p>
          </div>
        )}
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        updateCartItemQuantity={updateCartItemQuantity}
        cartTotal={cartTotal}
      />
    </div>
  );
}
