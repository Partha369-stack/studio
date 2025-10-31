'use client';

import Image from 'next/image';
import { type Product } from '@/lib/products';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProductCardProps = {
  product: Product;
  cartQuantity: number;
  onQuantityChange: (productId: string, newQuantity: number) => void;
};

export function ProductCard({ product, cartQuantity, onQuantityChange }: ProductCardProps) {
  const handleQuantityChange = (newQuantity: number) => {
    onQuantityChange(product.id, Math.max(0, Math.min(product.stock, newQuantity)));
  };

  const image = PlaceHolderImages.find(p => p.id === product.imageId);
  
  return (
    <Card className="flex flex-col overflow-hidden border-border bg-card/50 shadow-lg transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-primary/20 rounded-2xl">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={image?.imageUrl ?? 'https://picsum.photos/seed/1/600/600'}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={image?.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-2">
        <CardTitle className="mb-1 text-sm font-semibold text-white truncate">{product.name}</CardTitle>
        <p className="mb-1 text-xs text-muted-foreground truncate">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-sm font-bold text-[#22c55e]">₹{product.price}</p>
          <p className="text-xs text-muted-foreground">Stock: {product.stock}</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-1 p-2">
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => handleQuantityChange(cartQuantity - 1)}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center text-sm font-medium">{cartQuantity}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => handleQuantityChange(cartQuantity + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
