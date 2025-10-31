'use client';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/app/machine/[machineId]/page';
import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  updateCartItemQuantity: (productId: string, newQuantity: number) => void;
  cartTotal: number;
};

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  updateCartItemQuantity,
  cartTotal,
}: CartDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col bg-[#0B1120] text-white sm:max-w-md">
        <SheetHeader className="pr-6">
          <SheetTitle className="text-white">My Cart</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-muted-foreground">Your cart is empty.</p>
            </div>
          ) : (
            <ScrollArea className="h-[calc(100svh-180px)] pr-4">
              <div className="flex flex-col gap-4">
                {cartItems.map((item) => {
                  const image = PlaceHolderImages.find(
                    (p) => p.id === item.product.imageId
                  );
                  return (
                    <div
                      key={item.product.id}
                      className="flex items-start gap-3"
                    >
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                        <Image
                          src={
                            image?.imageUrl ??
                            'https://picsum.photos/seed/1/200/200'
                          }
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          data-ai-hint={image?.imageHint}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold sm:text-base">{item.product.name}</h4>
                        <p className="text-xs text-muted-foreground sm:text-sm">
                          ₹{item.product.price}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updateCartItemQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-6 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updateCartItemQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-right">
                        <p className="font-semibold text-sm sm:text-base">
                          ₹{(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-muted-foreground"
                          onClick={() =>
                            updateCartItemQuantity(item.product.id, 0)
                          }
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          )}
        </div>
        {cartItems.length > 0 && (
          <SheetFooter className="mt-auto flex-col gap-4 border-t border-border pt-4">
            <div className="flex justify-between text-base font-semibold sm:text-lg">
              <span>Total</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <Button size="lg" className="w-full">
              Proceed to Pay
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
