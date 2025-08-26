
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Video, PlusCircle, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AdminSidebar from '@/components/admin/admin-sidebar';
import { useToast } from '@/hooks/use-toast';
import { reels as initialReels, reelCategories } from '@/lib/data';
import type { Reel } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AdminReelsPage() {
  const { toast } = useToast();
  const [reels, setReels] = useState<Reel[]>(initialReels);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newReelUrl, setNewReelUrl] = useState('');
  const [newReelCategory, setNewReelCategory] = useState('');

  const handleDelete = (id: string) => {
    setReels(reels.filter(reel => reel.id !== id));
    toast({
      title: "Reel Removed",
      description: "The selected reel has been removed from the curated list.",
    });
  };

  const handleAddReel = () => {
    if (!newReelUrl.trim() || !newReelCategory) {
        toast({
            variant: 'destructive',
            title: "Validation Error",
            description: "Please enter a valid Instagram Reel URL and select a category.",
        });
        return;
    }
    const newReel: Reel = {
        id: `reel_${Date.now()}`,
        permalink: newReelUrl,
        category: newReelCategory as Reel['category'],
    };
    setReels([newReel, ...reels]);
    toast({
        title: "Reel Added",
        description: "The new reel has been added to the curated list.",
    });
    setNewReelUrl('');
    setNewReelCategory('');
    setIsDialogOpen(false);
  }

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AdminSidebar />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 w-full">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/admin">
                    <ArrowLeft className="h-5 w-5" />
                    <span className="sr-only">Back to Dashboard</span>
                </Link>
            </Button>
           <div className="flex items-center gap-2">
                <Video className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Manage Reels
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="grid gap-2">
                    <CardTitle className="font-headline">Curated Spiritual Reels</CardTitle>
                    <CardDescription>
                        Add or remove Instagram Reel permalinks to display in the app.
                    </CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button size="sm" className="w-full sm:w-auto sm:ml-auto gap-1">
                            <PlusCircle className="h-4 w-4" />
                            Add Reel
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                        <DialogTitle>Add New Reel</DialogTitle>
                        <DialogDescription>
                            Paste the full Instagram Reel URL and assign a category.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="url" className="text-right">
                            URL
                            </Label>
                            <Input id="url" value={newReelUrl} onChange={(e) => setNewReelUrl(e.target.value)} placeholder="https://www.instagram.com/reel/..." className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="category" className="text-right">
                            Category
                            </Label>
                             <Select onValueChange={setNewReelCategory} value={newReelCategory}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {reelCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        </div>
                        <DialogFooter>
                        <Button type="submit" onClick={handleAddReel}>Add Reel</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Permalink</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reels.map((reel) => (
                      <TableRow key={reel.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <a href={reel.permalink} target="_blank" rel="noopener noreferrer" className="truncate text-sm text-blue-600 hover:underline max-w-[200px] sm:max-w-xs md:max-w-md">
                                {reel.permalink}
                            </a>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{reel.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-end">
                               <Button variant="destructive" size="icon" aria-label="Delete" onClick={() => handleDelete(reel.id)}>
                                  <Trash2 className="h-4 w-4" />
                              </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
