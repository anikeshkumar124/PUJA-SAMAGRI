
"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Users,
  Search,
  Filter,
  Grid,
  List,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import VideoGallery from "@/components/kids/video-gallery";

export default function KidsFamilyPage() {
  // Local UI state (non-invasive, doesn't assume VideoGallery props)
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [ageFilter, setAgeFilter] = useState<string>("All ages");
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  const tags = [
    "Stories",
    "Rhymes",
    "Learning",
    "Cartoons",
    "Mindfulness",
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-muted/20">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild className="shrink-0">
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Back to Home</span>
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Users className="h-7 w-7 text-primary" />
              <h1 className="font-headline text-xl font-bold leading-none tracking-tight md:text-2xl">
                Kids & Family
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => { setQuery(""); setTagFilter(null); }}>
              <RefreshCw className="h-4 w-4" /> Reset
            </Button>
            <Button variant="default" size="sm" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Surprise me
            </Button>
          </div>
        </div>
      </header>

      {/* Hero / Intro */}
      <section className="border-b bg-muted/40">
        <div className="container py-8 md:py-10">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-sm text-muted-foreground">Curated, safe, and fun</p>
              <h2 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
                Watch, learn, and unwind together
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore bite-sized videos for every age—from bedtime stories and
                nursery rhymes to brainy activities and calm time.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row md:items-center">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="Search videos (e.g. rhymes, ABC, story)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search videos"
                />
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Filter className="h-4 w-4" /> {ageFilter}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuLabel>Age range</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {["All ages", "0-3", "4-6", "7-9", "10-12"].map((a) => (
                      <DropdownMenuItem key={a} onClick={() => setAgeFilter(a)}>
                        {a}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className="hidden items-center gap-1 rounded-full border bg-background p-1 md:flex">
                  <Button
                    size="icon"
                    variant={layout === "grid" ? "default" : "ghost"}
                    className="h-8 w-8"
                    onClick={() => setLayout("grid")}
                    aria-pressed={layout === "grid"}
                    aria-label="Grid layout"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant={layout === "list" ? "default" : "ghost"}
                    className="h-8 w-8"
                    onClick={() => setLayout("list")}
                    aria-pressed={layout === "list"}
                    aria-label="List layout"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick tags */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <Badge
                key={t}
                variant={tagFilter === t ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setTagFilter(tagFilter === t ? null : t)}
              >
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="container py-6">
          {/* Toolbar helper text */}
          {(query || tagFilter || ageFilter !== "All ages") && (
            <div className="mb-4 text-sm text-muted-foreground">
              Showing results for
              {query && (
                <span>
                  {" "}
                  query: <span className="font-medium text-foreground">“{query}”</span>
                </span>
              )}
              {tagFilter && (
                <span>
                  {" "}
                  tag: <span className="font-medium text-foreground">{tagFilter}</span>
                </span>
              )}
              {ageFilter !== "All ages" && (
                <span>
                  {" "}
                  age: <span className="font-medium text-foreground">{ageFilter}</span>
                </span>
              )}
            </div>
          )}

          {/* Video Gallery region */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border bg-background p-3 shadow-sm md:p-4"
          >
            {/*
              We don't assume specific props for <VideoGallery/>. If it supports
              search or filters, you can pass them like:
              <VideoGallery query={query} layout={layout} ageFilter={ageFilter} tag={tagFilter} />
            */}
            <VideoGallery />
          </motion.div>

          {/* Empty state (conditionally render in your VideoGallery when no results) */}
          {/* Example markup provided here if you need a drop-in: */}
          {/*
          {false && (
            <div className="mt-6 rounded-2xl border bg-background p-10 text-center">
              <Users className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <h3 className="text-lg font-semibold">No videos found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try clearing filters or searching something else.
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <Button onClick={() => { setQuery(""); setTagFilter(null); setAgeFilter("All ages"); }}>Clear filters</Button>
                <Button variant="outline">Explore popular</Button>
              </div>
            </div>
          )}
          */}
        </div>
      </main>

      <Separator />

      {/* Footer */}
      <footer className="bg-background">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Family Space · Crafted with care
          </p>
          <div className="flex items-center gap-3">
            <Button variant="link" asChild size="sm">
              <Link href="#accessibility">Accessibility</Link>
            </Button>
            <Button variant="link" asChild size="sm">
              <Link href="#safety">Safety</Link>
            </Button>
            <Button variant="link" asChild size="sm">
              <Link href="#contact">Contact</Link>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
