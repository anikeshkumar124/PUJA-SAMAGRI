
"use client"

import Link from 'next/link';
import { ArrowLeft, BarChart3, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdminSidebar from '@/components/admin/admin-sidebar';
import StatCard from '@/components/admin/stat-card';
import { AreaChart, BarChart, FileSearch, LineChart, Package, PieChart, Users } from 'lucide-react';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  AreaChart as RechartsAreaChart,
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
  PieChart as RechartsPieChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Area,
  Bar,
  Line,
  Pie,
  Cell
} from "recharts"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const pieData = [
    { name: 'Bookings', value: 400, fill: 'hsl(var(--primary))' },
    { name: 'Donations', value: 300, fill: 'hsl(var(--accent))' },
    { name: 'Orders', value: 300, fill: 'hsl(var(--secondary))' },
]

const topServices = [
    { name: 'Shiv Abhishek', category: 'Pooja', bookings: 120, revenue: '₹2,52,000' },
    { name: 'Diwali Pooja Kit', category: 'Samagri', orders: 250, revenue: '₹3,24,750' },
    { name: 'Vedic Astrology', category: 'Consultation', sessions: 80, revenue: '₹40,080' },
    { name: 'Grih Pravesh', category: 'Pooja', bookings: 30, revenue: '₹2,43,000' },
    { name: 'Annadanam Drive', category: 'Donation', donors: 500, revenue: '₹2,50,500' },
]

export default function AdminAnalyticsPage() {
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
                <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Analytics
                </h1>
           </div>
           <div className="ml-auto flex items-center gap-2">
                <Button size="sm" variant="outline" className="h-7 gap-1">
                  <Download className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Export Report
                  </span>
                </Button>
            </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0 grid gap-4">
            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Revenue" value="₹12,50,000" icon={LineChart} change="+15.2%" changeType="increase" description="this month"/>
                <StatCard title="Donations" value="₹8,53,400" icon={PieChart} change="+20.1%" changeType="increase" description="this month"/>
                <StatCard title="Active Users" value="2,345" icon={Users} change="-2.5%" changeType="decrease" description="this week"/>
                <StatCard title="Bookings" value="1,250" icon={Package} change="+12.5%" changeType="increase" description="this month"/>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle className="font-headline">Overview</CardTitle>
                        <CardDescription>Key metrics over the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={{}} className="h-[250px] w-full">
                            <RechartsAreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                                <YAxis fontSize={12} />
                                <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                                <Legend />
                                <Area type="monotone" dataKey="mobile" stackId="1" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" />
                                <Area type="monotone" dataKey="desktop" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" />
                            </RechartsAreaChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="font-headline">Revenue by Category</CardTitle>
                        <CardDescription>Split of revenue from main sources.</CardDescription>
                    </CardHeader>
                     <CardContent>
                        <ChartContainer config={{}} className="h-[250px] w-full">
                            <RechartsPieChart>
                                 <Tooltip content={<ChartTooltipContent hideLabel />} />
                                 <Legend />
                                 <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                 </Pie>
                            </RechartsPieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Top Performing Services</CardTitle>
                    <CardDescription>Most popular poojas, kits, and consultations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Count</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {topServices.map(service => (
                                    <TableRow key={service.name}>
                                        <TableCell className="font-medium">{service.name}</TableCell>
                                        <TableCell>{service.category}</TableCell>
                                        <TableCell>{service.bookings || service.orders || service.sessions}</TableCell>
                                        <TableCell className="text-right">{service.revenue}</TableCell>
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
