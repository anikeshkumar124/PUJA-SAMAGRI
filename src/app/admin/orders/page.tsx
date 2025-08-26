
"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Package,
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

type Order = {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  type: 'Pooja Booking' | 'E-commerce' | 'Consultation' | 'Trip';
  service: string;
  date: string;
  amount: number;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  orderStatus: 'Confirmed' | 'Completed' | 'Shipped' | 'Cancelled' | 'Pending';
};

const mockOrders: Order[] = [
    { id: 'ORD001', customer: { name: 'Rohan Sharma', email: 'rohan@example.com' }, type: 'Pooja Booking', service: 'Shiv Abhishek', date: '2024-09-02', amount: 2100, paymentStatus: 'Paid', orderStatus: 'Confirmed' },
    { id: 'ORD002', customer: { name: 'Priya Patel', email: 'priya@example.com' }, type: 'E-commerce', service: 'Diwali Pooja Kit', date: '2024-09-01', amount: 1299, paymentStatus: 'Paid', orderStatus: 'Shipped' },
    { id: 'ORD003', customer: { name: 'Amit Singh', email: 'amit@example.com' }, type: 'Consultation', service: 'Vedic Astrology', date: '2024-09-05', amount: 501, paymentStatus: 'Paid', orderStatus: 'Confirmed' },
    { id: 'ORD004', customer: { name: 'Sunita Rao', email: 'sunita@example.com' }, type: 'Pooja Booking', service: 'Grih Pravesh', date: '2024-08-30', amount: 8100, paymentStatus: 'Paid', orderStatus: 'Completed' },
    { id: 'ORD005', customer: { name: 'Vikram Mehta', email: 'vikram@example.com' }, type: 'E-commerce', service: 'Rudraksha Mala', date: '2024-09-02', amount: 799, paymentStatus: 'Pending', orderStatus: 'Pending' },
    { id: 'ORD006', customer: { name: 'Anjali Desai', email: 'anjali@example.com' }, type: 'Pooja Booking', service: 'Satyanarayan Pooja', date: '2024-08-28', amount: 3100, paymentStatus: 'Paid', orderStatus: 'Completed' },
    { id: 'ORD007', customer: { name: 'Karan Verma', email: 'karan@example.com' }, type: 'Consultation', service: 'Vastu Shastra', date: '2024-09-10', amount: 1100, paymentStatus: 'Paid', orderStatus: 'Confirmed' },
    { id: 'ORD008', customer: { name: 'Neha Gupta', email: 'neha@example.com' }, type: 'E-commerce', service: 'Pooja Coconut (x5)', date: '2024-09-01', amount: 250, paymentStatus: 'Paid', orderStatus: 'Shipped' },
    { id: 'ORD009', customer: { name: 'Sanjay Kumar', email: 'sanjay@example.com' }, type: 'Pooja Booking', service: 'Morning Aarti', date: '2024-09-03', amount: 501, paymentStatus: 'Paid', orderStatus: 'Confirmed' },
    { id: 'ORD010', customer: { name: 'Pooja Reddy', email: 'pooja@example.com' }, type: 'E-commerce', service: 'Organic Incense', date: '2024-08-29', amount: 349, paymentStatus: 'Failed', orderStatus: 'Cancelled' },
];


export default function AdminOrdersPage() {
    const { toast } = useToast();

    const handleAction = (action: string, orderId: string) => {
        toast({
            title: `Action: ${action}`,
            description: `Performed ${action.toLowerCase()} on order ${orderId}.`,
        });
    };
    
    const getStatusVariant = (status: Order['orderStatus']) => {
        switch (status) {
            case 'Completed':
            case 'Shipped':
                return 'default';
            case 'Confirmed':
                return 'secondary';
            case 'Pending':
                return 'outline';
            case 'Cancelled':
                return 'destructive';
            default:
                return 'outline';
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
                <Package className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Orders & Bookings
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Tabs defaultValue="all">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full sm:w-auto">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="bookings">Pooja Bookings</TabsTrigger>
                <TabsTrigger value="ecommerce">E-commerce</TabsTrigger>
                <TabsTrigger value="consultations">Consultations</TabsTrigger>
              </TabsList>
              <div className="w-full sm:w-auto sm:ml-auto flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-7 gap-1 flex-1 sm:flex-none">
                      <ListFilter className="h-3.5 w-3.5" />
                      <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Filter
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                    <DropdownMenuItem>Status</DropdownMenuItem>
                    <DropdownMenuItem>Customer</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button size="sm" variant="outline" className="h-7 gap-1 flex-1 sm:flex-none">
                  <File className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Export
                  </span>
                </Button>
                <Button size="sm" className="h-7 gap-1 flex-1 sm:flex-none">
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Create Manual
                  </span>
                </Button>
              </div>
            </div>
             <TabsContent value="all" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">All Orders</CardTitle>
                        <CardDescription>An overview of all recent transactions.</CardDescription>
                         <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search by ID, name, phone, email..."
                                className="w-full pl-8 sm:w-full md:w-1/3"
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Order ID</TableHead>
                                        <TableHead>Customer</TableHead>
                                        <TableHead className="hidden sm:table-cell">Type</TableHead>
                                        <TableHead className="hidden md:table-cell">Service/Item</TableHead>
                                        <TableHead className="hidden sm:table-cell">Date</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>
                                            <span className="sr-only">Actions</span>
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                 <TableBody>
                                    {mockOrders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{order.customer.name}</div>
                                            <div className="text-sm text-muted-foreground hidden sm:block">{order.customer.email}</div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell">{order.type}</TableCell>
                                        <TableCell className="hidden md:table-cell">{order.service}</TableCell>
                                        <TableCell className="hidden sm:table-cell">{order.date}</TableCell>
                                        <TableCell className="text-right">₹{order.amount.toLocaleString()}</TableCell>
                                        <TableCell>
                                             <Badge variant={getStatusVariant(order.orderStatus)}>
                                                {order.orderStatus}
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
                                                <DropdownMenuItem onClick={() => handleAction('View Details', order.id)}>View Details</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction('Edit Order', order.id)}>Edit</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction('Refund', order.id)}>Refund</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleAction('Reschedule', order.id)}>Reschedule</DropdownMenuItem>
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

    
