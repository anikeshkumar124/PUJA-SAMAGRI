
"use client";

import Link from 'next/link';
import { ArrowLeft, Repeat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDailyMala } from '@/hooks/useDailyMala';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function JaapHistoryPage() {
  const { 
    todayCount, 
    malasCompleted,
    totalJaaps,
    totalMalas,
    history
  } = useDailyMala();

  const last7Days = history.slice(0, 7);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/jaap">
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back to Jaap</span>
            </Link>
          </Button>
          <div className="flex items-center space-x-2">
            <Repeat className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold text-foreground">
              Jaap History
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4">
        <div className="container py-6 max-w-4xl mx-auto space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Today's Progress</CardTitle>
                <CardDescription>Your chants for today.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold">{todayCount}</p>
                    <p className="text-sm text-muted-foreground">Total Jaaps</p>
                  </div>
                   <div>
                    <p className="text-3xl font-bold">{malasCompleted}</p>
                    <p className="text-sm text-muted-foreground">Malas Completed</p>
                  </div>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="font-headline">All-Time Progress</CardTitle>
                <CardDescription>Your lifetime chanting summary.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold">{totalJaaps.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Total Jaaps</p>
                  </div>
                   <div>
                    <p className="text-3xl font-bold">{totalMalas.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Total Malas</p>
                  </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Activity</CardTitle>
              <CardDescription>Your chanting history for the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Jaaps</TableHead>
                    <TableHead className="text-right">Malas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {last7Days.length > 0 ? (
                    last7Days.map(({ date, count }) => (
                      <TableRow key={date}>
                        <TableCell className="font-medium">{new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</TableCell>
                        <TableCell className="text-right">{count}</TableCell>
                        <TableCell className="text-right">{Math.floor(count / 108)}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center text-muted-foreground">No recent activity found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
