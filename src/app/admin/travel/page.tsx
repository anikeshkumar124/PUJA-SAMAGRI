
"use client";

import Link from 'next/link';
import { ArrowLeft, Map, PlusCircle, File, Search, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AdminSidebar from '@/components/admin/admin-sidebar';
import { useToast } from '@/hooks/use-toast';
import { travelPackages } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function AdminTravelPage() {
  const { toast } = useToast();

  const handleAction = (action: string, packageId: string) => {
    toast({
      title: `${action} Clicked`,
      description: `You clicked ${action.toLowerCase()} for package ${packageId}.`,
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
                <Map className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Manage Travel
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="grid gap-2">
                    <CardTitle className="font-headline">Travel Packages</CardTitle>
                    <CardDescription>
                        Manage destinations, packages, operators, and bookings.
                    </CardDescription>
                </div>
                 <div className="w-full sm:w-auto sm:ml-auto flex items-center gap-2">
                    <Button size="sm" variant="outline" className="h-7 gap-1 flex-1 sm:flex-none">
                        <File className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Export
                        </span>
                    </Button>
                    <Button size="sm" className="h-7 gap-1 flex-1 sm:flex-none">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Add Package
                        </span>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
             <div className="relative mb-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search by package name, destination..."
                    className="w-full pl-8 sm:w-full md:w-1/3"
                />
            </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Package Name</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Operator</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {travelPackages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium">{pkg.name}</TableCell>
                        <TableCell className="capitalize">{pkg.destination.replace('-', ' ')}</TableCell>
                        <TableCell>{pkg.durationDays}D / {pkg.durationDays - 1}N</TableCell>
                        <TableCell>₹{pkg.startingFrom.toLocaleString()}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                {pkg.operator.name}
                                {pkg.operator.verified && <Badge>Verified</Badge>}
                            </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button
                                    aria-haspopup="true"
                                    size="icon"
                                    variant="ghost"
                                >
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => handleAction('Edit', pkg.id)}>Edit</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleAction('View Bookings', pkg.id)}>View Bookings</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive" onClick={() => handleAction('Delete', pkg.id)}>
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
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
