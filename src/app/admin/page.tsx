
import Link from 'next/link';
import {
  Bell,
  Home,
  Users,
  Package,
  Heart,
  Settings,
  Shield,
  BarChart3,
  List,
  PlusCircle,
  MoreHorizontal,
  Eye,
  EyeOff,
  Edit,
  Trash2,
} from 'lucide-react';

import AdminSidebar from '@/components/admin/admin-sidebar';
import StatCard from '@/components/admin/stat-card';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CATEGORIES } from '@/lib/data';

export default function AdminPage() {
  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AdminSidebar />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 w-full">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
           <div className="flex items-center gap-2">
                <Shield className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-headline font-bold text-foreground">
                Super Admin Console
                </h1>
           </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <StatCard 
              title="Total Bookings" 
              value="1,250" 
              icon={Package} 
              change="+12.5%" 
              changeType="increase"
              description="since last month"
            />
             <StatCard 
              title="Total Donations" 
              value="₹85,340" 
              icon={Heart} 
              change="+20.1%" 
              changeType="increase"
              description="since last month"
            />
             <StatCard 
              title="New Users" 
              value="345" 
              icon={Users} 
              change="+5.2%" 
              changeType="increase"
              description="since last month"
            />
             <StatCard 
              title="Pending Approvals" 
              value="12" 
              icon={Bell} 
              change="-2" 
              changeType="decrease"
              description="since yesterday"
            />
          </div>

          {/* Manage Categories */}
          <Card>
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle className="font-headline">Manage Categories</CardTitle>
                <CardDescription>
                  Add, edit, or reorder service categories on the homepage.
                </CardDescription>
              </div>
              <Button asChild size="sm" className="ml-auto gap-1">
                <Link href="#">
                  <PlusCircle className="h-4 w-4" />
                  Add Category
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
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
                  {CATEGORIES.slice(0, 7).map((category) => ( // Show first 7 for brevity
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
                            <Button variant="outline" size="icon" aria-label="Edit">
                                <Edit className="h-4 w-4" />
                            </Button>
                             <Button variant="outline" size="icon" aria-label="Toggle Visibility">
                                <Eye className="h-4 w-4" />
                            </Button>
                             <Button variant="destructive" size="icon" aria-label="Delete">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
