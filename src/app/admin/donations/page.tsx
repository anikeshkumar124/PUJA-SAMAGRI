
"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Heart,
  File,
  Search,
  ListFilter,
  MoreHorizontal,
  PlusCircle
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AdminSidebar from '@/components/admin/admin-sidebar';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

type Donation = {
  id: string;
  donor: {
    name: string;
    email: string;
  };
  temple: string;
  campaign?: string;
  date: string;
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking';
  status: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
};

const mockDonations: Donation[] = [
  { id: 'TXN001', donor: { name: 'Rohan Sharma', email: 'rohan@example.com' }, temple: 'Kashi Vishwanath', campaign: 'Annadanam Drive', date: '2024-09-02', amount: 501, paymentMethod: 'UPI', status: 'Paid' },
  { id: 'TXN002', donor: { name: 'Priya Patel', email: 'priya@example.com' }, temple: 'Vaishno Devi Temple', date: '2024-09-01', amount: 1100, paymentMethod: 'Card', status: 'Paid' },
  { id: 'TXN003', donor: { name: 'Amit Singh', email: 'amit@example.com' }, temple: 'Tirupati Balaji', campaign: 'Renovation Fund', date: '2024-09-05', amount: 2100, paymentMethod: 'NetBanking', status: 'Paid' },
  { id: 'TXN004', donor: { name: 'Sunita Rao', email: 'sunita@example.com' }, temple: 'Kashi Vishwanath', date: '2024-08-30', amount: 251, paymentMethod: 'UPI', status: 'Paid' },
  { id: 'TXN005', donor: { name: 'Vikram Mehta', email: 'vikram@example.com' }, temple: 'Vaishno Devi Temple', date: '2024-09-02', amount: 5001, paymentMethod: 'Card', status: 'Pending' },
  { id: 'TXN006', donor: { name: 'Anjali Desai', email: 'anjali@example.com' }, temple: 'Tirupati Balaji', campaign: 'Gau Seva', date: '2024-08-28', amount: 1001, paymentMethod: 'NetBanking', status: 'Paid' },
  { id: 'TXN007', donor: { name: 'Karan Verma', email: 'karan@example.com' }, temple: 'Kashi Vishwanath', date: '2024-09-10', amount: 1100, paymentMethod: 'UPI', status: 'Paid' },
  { id: 'TXN008', donor: { name: 'Neha Gupta', email: 'neha@example.com' }, temple: 'Vaishno Devi Temple', date: '2024-09-01', amount: 250, paymentMethod: 'Card', status: 'Failed' },
  { id: 'TXN009', donor: { name: 'Sanjay Kumar', email: 'sanjay@example.com' }, temple: 'Tirupati Balaji', date: '2024-09-03', amount: 501, paymentMethod: 'UPI', status: 'Refunded' },
  { id: 'TXN010', donor: { name: 'Pooja Reddy', email: 'pooja@example.com' }, temple: 'Kashi Vishwanath', campaign: 'Annadanam Drive', date: '2024-08-29', amount: 101, paymentMethod: 'Card', status: 'Paid' },
];

export default function AdminDonationsPage() {
    const { toast } = useToast();

    const handleAction = (action: string, transactionId: string) => {
        toast({
            title: `Action: ${action}`,
            description: `Performed ${action.toLowerCase()} on transaction ${transactionId}.`,
        });
    };
    
    const getStatusVariant = (status: Donation['status']) => {
        switch (status) {
            case 'Paid':
                return 'default';
            case 'Pending':
                return 'outline';
            case 'Failed':
            case 'Refunded':
                return 'destructive';
            default:
                return 'secondary';
        }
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
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Donations & Transactions
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Tabs defaultValue="all">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full sm:w-auto">
                    <TabsTrigger value="all">All Transactions</TabsTrigger>
                    <TabsTrigger value="partners">Temples / Partners</TabsTrigger>
                    <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
                    <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>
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
                    Add Partner
                  </span>
                </Button>
              </div>
            </div>
             <TabsContent value="all" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">All Transactions</CardTitle>
                        <CardDescription>An overview of all recent donations.</CardDescription>
                         <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search by ID, donor name, temple..."
                                className="w-full pl-8 sm:w-full md:w-1/3"
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Transaction ID</TableHead>
                                        <TableHead>Donor</TableHead>
                                        <TableHead>Temple/Partner</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>
                                            <span className="sr-only">Actions</span>
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                 <TableBody>
                                    {mockDonations.map((donation) => (
                                    <TableRow key={donation.id}>
                                        <TableCell className="font-medium">{donation.id}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{donation.donor.name}</div>
                                            <div className="text-sm text-muted-foreground hidden sm:block">{donation.donor.email}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div>{donation.temple}</div>
                                            {donation.campaign && <div className="text-xs text-muted-foreground">Campaign: {donation.campaign}</div>}
                                        </TableCell>
                                        <TableCell>{donation.date}</TableCell>
                                        <TableCell className="text-right">₹{donation.amount.toLocaleString()}</TableCell>
                                        <TableCell>
                                             <Badge variant={getStatusVariant(donation.status)}>
                                                {donation.status}
                                            </Badge>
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
                                                <DropdownMenuItem onClick={() => handleAction('View Details', donation.id)}>View Details</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction('Refund', donation.id)}>Refund</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction('Resend Receipt', donation.id)}>Resend Receipt</DropdownMenuItem>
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
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
