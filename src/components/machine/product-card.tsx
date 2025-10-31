'use client';

import { useState } from 'react';
import Image from 'next/image';
import { type Product } from '@/lib/products';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity);
      setQuantity(0); // Reset after adding
    }
  };

  const image = PlaceHolderImages.find(p => p.id === product.imageId);
  
  return (
    <Card className="flex flex-col overflow-hidden border-border bg-card/50 shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-primary/20">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={image?.imageUrl ?? 'https://picsum.photos/seed/1/600/400'}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={image?.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 text-lg font-semibold text-white sm:text-xl">{product.name}</CardTitle>
        <p className="mb-4 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-[#22c55e] sm:text-2xl">₹{product.price}</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Stock: {product.stock}</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-3 p-3 sm:gap-4 sm:p-4">
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 sm:h-auto sm:w-auto"
            onClick={() => setQuantity(Math.max(0, quantity - 1))}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-10 text-center text-lg font-medium">{quantity}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 sm:h-auto sm:w-auto"
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={handleAddToCart} disabled={quantity === 0} size="sm" className="sm:h-10 sm:px-4 sm:py-2">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
