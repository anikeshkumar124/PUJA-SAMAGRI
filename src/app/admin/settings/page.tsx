
"use client";

import Link from 'next/link';
import { ArrowLeft, Settings, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdminSidebar from '@/components/admin/admin-sidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

export default function AdminSettingsPage() {
    const { toast } = useToast();

    const handleSave = (section: string) => {
        toast({
            title: "Settings Saved",
            description: `${section} settings have been updated successfully.`,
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
                <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-xl sm:text-2xl font-headline font-bold text-foreground">
                    Application Settings
                </h1>
           </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="modules">Modules</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">General Settings</CardTitle>
                  <CardDescription>Manage basic application settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="app-name">App Name</Label>
                    <Input id="app-name" defaultValue="PujaConnect" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">Default Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger id="language">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                            <Label htmlFor="app-mode">App Mode</Label>
                            <p className="text-xs text-muted-foreground">Toggle between Live and Test modes.</p>
                        </div>
                        <Switch id="app-mode" defaultChecked />
                    </div>
                  <Button onClick={() => handleSave('General')}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>

             <TabsContent value="appearance" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Appearance & Branding</CardTitle>
                  <CardDescription>Customize the look and feel of your app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color (Saffron)</Label>
                    <Input id="primary-color" type="color" defaultValue="#FF9933" className="w-24" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="accent-color">Accent Color (Gold)</Label>
                    <Input id="accent-color" type="color" defaultValue="#FFD700" className="w-24" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="logo">Upload Logo</Label>
                    <Input id="logo" type="file" />
                  </div>
                  <Button onClick={() => handleSave('Appearance')}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="payments" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Payments & Transactions</CardTitle>
                  <CardDescription>Configure payment gateways and transaction settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="gateway">Payment Gateway</Label>
                    <Select defaultValue="razorpay">
                        <SelectTrigger id="gateway">
                            <SelectValue placeholder="Select gateway" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="razorpay">Razorpay</SelectItem>
                            <SelectItem value="stripe">Stripe</SelectItem>
                            <SelectItem value="paytm">Paytm</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="api-key">API Key</Label>
                    <Input id="api-key" placeholder="Enter API Key" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gst-rate">GST Rate (%)</Label>
                    <Input id="gst-rate" type="number" defaultValue="18" />
                  </div>
                  <Button onClick={() => handleSave('Payments')}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>

             <TabsContent value="security" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">User & Security</CardTitle>
                  <CardDescription>Manage authentication methods and security policies.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                            <Label htmlFor="google-signin">Enable Google Sign-In</Label>
                        </div>
                        <Switch id="google-signin" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                            <Label htmlFor="phone-otp">Enable Phone OTP</Label>
                        </div>
                        <Switch id="phone-otp" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                            <Label htmlFor="admin-2fa">Require 2FA for Admins</Label>
                        </div>
                        <Switch id="admin-2fa" />
                    </div>
                  <Button onClick={() => handleSave('Security')}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="modules" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Feature Flags (Modules)</CardTitle>
                  <CardDescription>Enable or disable major features of the app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between rounded-lg border p-3">
                        <Label htmlFor="matrimony-module">Matrimony Module</Label>
                        <Switch id="matrimony-module" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-3">
                        <Label htmlFor="travel-module">Travel & Darshan Module</Label>
                        <Switch id="travel-module" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-3">
                        <Label htmlFor="yoga-module">Yoga & Meditation Module</Label>
                        <Switch id="yoga-module" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-3">
                        <Label htmlFor="reels-module">Reels Module</Label>
                        <Switch id="reels-module" defaultChecked />
                    </div>
                  <Button onClick={() => handleSave('Modules')}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </main>
      </div>
    </div>
  );
}
