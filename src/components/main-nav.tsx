
"use client";

import type { Dispatch, SetStateAction } from 'react';
import type { NavItem, NavID } from '@/app/page';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MainNavProps {
  items: NavItem[];
  activeItem: NavID;
  setActiveItem: Dispatch<SetStateAction<NavID>>;
}

export default function MainNav({ items, activeItem, setActiveItem }: MainNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm">
      <div className="container grid h-16 grid-cols-5 items-center justify-items-center gap-1 md:h-20">
        {items.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(
              'flex h-auto flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors hover:bg-transparent hover:text-primary w-full',
              activeItem === item.id && 'text-primary'
            )}
            onClick={() => setActiveItem(item.id)}
            aria-label={item.label}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}
