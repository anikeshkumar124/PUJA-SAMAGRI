
"use client";

import Link from 'next/link';
import { ArrowLeft, List, PlusCircle, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AdminSidebar from '@/components/admin/admin-sidebar';
import { useToast } from '@/hooks/use-toast';
import { CATEGORIES } from '@/lib/data';

export default function AdminCategoriesPage() {
  const { toast } = useToast();

  const handleAction = (action: string, category: string) => {
    toast({
      title: `${action} Clicked`,
      description: `You clicked ${action.toLowerCase()} for the "${category}" category.`,
    });
  };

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
                <List className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Manage Categories
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="grid gap-2">
                    <CardTitle className="font-headline">Service Categories</CardTitle>
                    <CardDescription>
                        Add, edit, or reorder the main service categories.
                    </CardDescription>
                </div>
                <Button onClick={() => handleAction('Add Category', '')} size="sm" className="w-full sm:w-auto sm:ml-auto gap-1">
                    <PlusCircle className="h-4 w-4" />
                    Add Category
                </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden md:table-cell">Sub-categories</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CATEGORIES.map((category) => (
                      <TableRow key={category.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <category.icon className="h-6 w-6 text-muted-foreground" />
                            <div className="font-medium">{category.title}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">Published</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">5</TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-end">
                              <Button variant="outline" size="icon" aria-label="Edit" onClick={() => handleAction('Edit', category.title)}>
                                  <Edit className="h-4 w-4" />
                              </Button>
                               <Button variant="outline" size="icon" aria-label="Toggle Visibility" onClick={() => handleAction('Toggle Visibility', category.title)}>
                                  <Eye className="h-4 w-4" />
                              </Button>
                               <Button variant="destructive" size="icon" aria-label="Delete" onClick={() => handleAction('Delete', category.title)}>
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
