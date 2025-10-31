import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { ShoppingCart, CircleUser } from 'lucide-react';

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
      <div className="container flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2 sm:gap-3">
          <div className="h-12 w-12 sm:h-14 sm:w-14">
            <Logo />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold uppercase tracking-wider text-primary sm:text-3xl">
              Black Box
            </span>
            <span className="font-body text-xs text-muted-foreground">
              Think Out of Box
            </span>
          </div>
        </a>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground md:text-base">
            ID: <span className="font-semibold text-white">{machineId}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9"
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
          <Button
            variant="ghost"
            size="icon"
            className="relative h-16 w-16"
          >
            <CircleUser className="h-12 w-12" />
            <span className="sr-only">User profile</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
