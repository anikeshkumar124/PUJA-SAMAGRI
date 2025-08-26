
"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import type { NavItem } from '@/lib/nav';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useJaapCount } from '@/hooks/useJaapCount';

interface MainNavProps {
  items: NavItem[];
}

export default function MainNav({ items }: MainNavProps) {
  const pathname = usePathname();
  const { count, loading } = useJaapCount();

  const isReelsPage = pathname === '/reels';
  const displayCount = count > 999 ? '999+' : count;

  return (
    <nav className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm",
        isReelsPage && "bg-black/80 border-t-white/20"
    )}>
      <div className="container grid h-16 grid-cols-4 items-center justify-items-center gap-1 md:h-20">
        {items.map((item) => {
          const isActive = item.href ? pathname === item.href : false;
          const Comp = item.href ? Link : 'button';
          const compProps = item.href ? { href: item.href } : {};
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                'relative flex h-auto flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors hover:bg-transparent w-full',
                isReelsPage ? "text-gray-400 hover:text-white" : "hover:text-primary",
                isActive && (isReelsPage ? "text-white" : "text-primary")
              )}
              aria-label={item.id === 'profile' ? `Profile (Naam Jaap count: ${count})` : item.label}
              asChild
            >
              <Comp {...compProps}>
                <div className="relative">
                  <item.icon className="h-6 w-6" />
                  {item.id === 'profile' && !loading && count > 0 && (
                     <span
                      className="absolute -top-2 -right-3 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white"
                      aria-live="polite"
                    >
                      {displayCount}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </Comp>
            </Button>
          )
        })}
      </div>
    </nav>
  );
}
