
"use client";

import Link from 'next/link';
import {
  ArrowLeft,
  Users,
  File,
  Search,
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type UserRole = 'Devotee' | 'Priest' | 'Guide' | 'Admin' | 'SuperAdmin';
type UserStatus = 'Active' | 'Pending' | 'Blocked';

type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  joinedAt: string;
  lastActive: string;
};

const mockUsers: User[] = [
  { id: 'USR001', name: 'Rohan Sharma', email: 'rohan@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Devotee', status: 'Active', joinedAt: '2024-08-15', lastActive: '2024-09-10' },
  { id: 'USR002', name: 'Priya Patel', email: 'priya@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Devotee', status: 'Active', joinedAt: '2024-08-12', lastActive: '2024-09-11' },
  { id: 'USR003', name: 'Acharya Suresh', email: 'acharya.suresh@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Priest', status: 'Active', joinedAt: '2024-07-01', lastActive: '2024-09-09' },
  { id: 'USR004', name: 'Admin User', email: 'admin@pujaconnect.com', avatar: 'https://placehold.co/100x100.png', role: 'Admin', status: 'Active', joinedAt: '2024-01-01', lastActive: '2024-09-11' },
  { id: 'USR005', name: 'Vikram Mehta', email: 'vikram@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Devotee', status: 'Blocked', joinedAt: '2024-06-20', lastActive: '2024-08-01' },
  { id: 'USR006', name: 'Meera Iyer', email: 'meera.iyer@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Guide', status: 'Active', joinedAt: '2024-07-15', lastActive: '2024-09-10' },
  { id: 'USR007', name: 'New User', email: 'new@example.com', avatar: 'https://placehold.co/100x100.png', role: 'Devotee', status: 'Pending', joinedAt: '2024-09-11', lastActive: '2024-09-11' },
];

export default function AdminUsersPage() {
    const { toast } = useToast();

    const handleAction = (action: string, userId: string) => {
        toast({
            title: `Action: ${action}`,
            description: `Performed ${action.toLowerCase()} on user ${userId}.`,
        });
    };

    const getStatusVariant = (status: UserStatus) => {
        switch (status) {
            case 'Active':
                return 'default';
            case 'Pending':
                return 'secondary';
            case 'Blocked':
                return 'destructive';
            default:
                return 'outline';
        }
    };
    
    const getRoleVariant = (role: UserRole) => {
        switch (role) {
            case 'SuperAdmin':
            case 'Admin':
                return 'default';
            case 'Priest':
            case 'Guide':
                return 'secondary';
            default:
                return 'outline';
        }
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
                <Users className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Users & Admins
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Tabs defaultValue="all">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full sm:w-auto">
                <TabsTrigger value="all">All Users</TabsTrigger>
                <TabsTrigger value="experts">Priests & Experts</TabsTrigger>
                <TabsTrigger value="admins">Admins</TabsTrigger>
                <TabsTrigger value="blocked">Blocked</TabsTrigger>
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
                    Invite User
                  </span>
                </Button>
              </div>
            </div>
             <TabsContent value="all" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">All Users</CardTitle>
                        <CardDescription>Manage all users, devotees, priests, and admins.</CardDescription>
                         <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search by name, email, or ID..."
                                className="w-full pl-8 sm:w-full md:w-1/3"
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                       <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="hidden md:table-cell">Date Joined</TableHead>
                                    <TableHead className="hidden md:table-cell">Last Active</TableHead>
                                    <TableHead>
                                        <span className="sr-only">Actions</span>
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {mockUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="user avatar" />
                                                <AvatarFallback>{user.name[0]}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{user.name}</div>
                                                <div className="text-sm text-muted-foreground hidden sm:block">{user.email}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getRoleVariant(user.role)}>{user.role}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{user.joinedAt}</TableCell>
                                    <TableCell className="hidden md:table-cell">{user.lastActive}</TableCell>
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
                                            <DropdownMenuItem onClick={() => handleAction('View Profile', user.id)}>View Profile</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleAction('Edit User', user.id)}>Edit</DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleAction('Reset Password', user.id)}>Reset Password</DropdownMenuItem>
                                             <DropdownMenuItem className="text-destructive" onClick={() => handleAction('Block User', user.id)}>
                                                {user.status === 'Blocked' ? 'Unblock User' : 'Block User'}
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
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

    
