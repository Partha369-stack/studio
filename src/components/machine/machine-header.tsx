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
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2 sm:gap-3">
          <div className="h-8 w-8 sm:h-10 sm:w-10">
            <Logo />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-md font-bold uppercase tracking-wider text-primary sm:text-lg">
              Black Box
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">
              Think Out of Box
            </span>
          </div>
        </a>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground sm:px-3 sm:py-1.5 md:text-sm">
            ID: <span className="font-semibold text-white">{machineId}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="relative h-8 w-8"
            onClick={onCartClick}
          >
            <ShoppingCart className="h-5 w-5" />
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
