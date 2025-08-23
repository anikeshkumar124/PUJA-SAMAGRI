"use client";

import type { Dispatch, SetStateAction } from 'react';
import type { Tab, TabID } from '@/app/page';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MainNavProps {
  tabs: Tab[];
  activeTab: TabID;
  setActiveTab: Dispatch<SetStateAction<TabID>>;
}

export default function MainNav({ tabs, activeTab, setActiveTab }: MainNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm">
      <div className="container grid h-16 grid-cols-6 items-center justify-items-center gap-1 md:h-20">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            className={cn(
              'flex h-auto flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors hover:bg-transparent hover:text-primary',
              activeTab === tab.id && 'text-primary'
            )}
            onClick={() => setActiveTab(tab.id)}
            aria-label={tab.label}
          >
            <tab.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{tab.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}
