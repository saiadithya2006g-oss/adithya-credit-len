
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { Bill, TestUser } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FileText, Calendar, IndianRupee } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const statusVariantMap: Record<Bill['status'], "default" | "secondary" | "destructive" | "outline"> = {
    'paid': 'default',
    'due': 'outline',
    'overdue': 'destructive'
};

const statusColorMap: Record<Bill['status'], string> = {
    'paid': 'bg-green-500',
    'due': 'bg-yellow-500',
    'overdue': 'bg-red-500'
};

export default function BillingPage() {
    const router = useRouter();
    const [data, setData] = useState<TestUser | undefined>(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loggedInUserEmail = localStorage.getItem("loggedInUser");
        if (loggedInUserEmail) {
            const testUserData = getTestUser(loggedInUserEmail);
            if (testUserData) {
                setData(testUserData);
            } else {
                router.push('/');
            }
        } else {
            router.push('/');
        }
        setLoading(false);
    }, [router]);

    if (loading) {
        return <BillingSkeleton />;
    }

    if (!data) {
        return (
            <div className="container mx-auto">
                <p>User data not found. Please log in.</p>
                <Button onClick={() => router.push('/')}>Back to Login</Button>
            </div>
        );
    }

    const { user, bills = [] } = data;
    const totalDue = bills.filter(b => b.status === 'due' || b.status === 'overdue').reduce((acc, bill) => acc + bill.amount, 0);

    const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  
    const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleDateString("en-IN", {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Bills for {user.fullName}</h1>
            <p className="text-muted-foreground mb-8">Review and manage your upcoming and past payments.</p>

            <div className="grid gap-8 md:grid-cols-3">
                <main className="md:col-span-2">
                     <Card>
                        <CardHeader>
                            <CardTitle>Bill Payments</CardTitle>
                            <CardDescription>A summary of your recent bills.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Bill Type</TableHead>
                                            <TableHead>Due Date</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                            <TableHead className="text-center">Status</TableHead>
                                            <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {bills.length > 0 ? bills.map((bill) => (
                                            <TableRow key={bill.billId}>
                                                <TableCell className="font-medium flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                                    {bill.type}
                                                </TableCell>
                                                <TableCell>
                                                     <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        {formatDate(bill.dueDate)}
                                                     </div>
                                                </TableCell>
                                                <TableCell className="text-right font-mono">
                                                    {formatCurrency(bill.amount)}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    <Badge variant={statusVariantMap[bill.status]} className="capitalize">
                                                        <div className={cn("w-2 h-2 rounded-full mr-2", statusColorMap[bill.status])}></div>
                                                        {bill.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="outline" size="sm" disabled={bill.status === 'paid'}>
                                                        {bill.status === 'paid' ? 'Paid' : 'Pay Now'}
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center h-24">No bills found.</TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </main>
                <aside className="md:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Summary</CardTitle>
                             <CardDescription>Total outstanding amount.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                               <div className="flex items-center justify-between text-lg">
                                    <span className="text-muted-foreground">Total Due</span>
                                    <span className="font-bold text-xl text-primary">{formatCurrency(totalDue)}</span>
                               </div>
                               <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Overdue Bills</span>
                                    <span className="font-medium">{bills.filter(b => b.status === 'overdue').length}</span>
                               </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Upcoming Bills</span>
                                    <span className="font-medium">{bills.filter(b => b.status === 'due').length}</span>
                               </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" disabled={totalDue === 0}>
                                <IndianRupee className="mr-2 h-4 w-4" />
                                Pay All Due Bills
                            </Button>
                        </CardFooter>
                    </Card>
                </aside>
            </div>
        </div>
    );
}


function BillingSkeleton() {
    return (
        <div className="container mx-auto animate-pulse">
            <Skeleton className="h-9 w-1/3 mb-2" />
            <Skeleton className="h-5 w-1/2 mb-8" />
             <div className="grid gap-8 md:grid-cols-3">
                <main className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-7 w-1/4" />
                            <Skeleton className="h-5 w-2/5 mt-1" />
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border p-4 space-y-4">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </CardContent>
                    </Card>
                </main>
                <aside className="md:col-span-1">
                     <Card>
                        <CardHeader>
                             <Skeleton className="h-7 w-1/3" />
                             <Skeleton className="h-5 w-3/4 mt-1" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <Skeleton className="h-8 w-full" />
                           <Skeleton className="h-5 w-full" />
                           <Skeleton className="h-5 w-full" />
                        </CardContent>
                        <CardFooter>
                            <Skeleton className="h-10 w-full" />
                        </CardFooter>
                    </Card>
                </aside>
            </div>
        </div>
    )
}
