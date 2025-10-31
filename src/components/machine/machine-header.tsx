import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

type MachineHeaderProps = {
  machineId: string;
  cartItemCount: number;
  onCartClick: () => void;
};

export function MachineHeader({
  machineId,
  cartItemCount,
  onCartClick,
}: MachineHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <a href="/" className="flex items-center space-x-2">
            <Logo />
            <div className='flex flex-col'>
                <span className="font-headline text-lg font-bold uppercase tracking-wider text-primary">
                    Black Box
                </span>
                <span className="text-xs text-muted-foreground">
                    Think Out of Box
                </span>
            </div>
          </a>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
            <div className="text-sm text-muted-foreground">
                Machine ID: <span className="font-semibold text-white">{machineId}</span>
            </div>
          <Button
            variant="ghost"
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingCart className="h-6 w-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {cartItemCount}
              </span>
            )}
            <span className="sr-only">Open cart</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
