'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, IndianRupee, Banknote, ShieldCheck, BarChart2, Zap, Landmark } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTestUser } from '@/lib/data';
import { TestUser } from '@/lib/definitions';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const savingsHistory = [
  { month: 'Jan', savings: 4200 },
  { month: 'Feb', savings: 4800 },
  { month: 'Mar', savings: 4500 },
  { month: 'Apr', savings: 5100 },
  { month: 'May', savings: 5500 },
  { month: 'Jun', savings: 5300 },
];

const fdDetails = {
    amount: 50000,
    tenure: 36,
    interestRate: 6.5,
    maturityValue: 60460,
};

const stockDetails = {
    amount: 25000,
    potentialGrowth: 12,
    volatility: 'Medium',
    timeHorizon: '5+ Years'
};

export default function SavingsPage() {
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
    
     const formatCurrency = (amount: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);

    if (loading || !data) {
        return <div className="container mx-auto">Loading...</div>;
    }

    const totalSavings = fdDetails.amount + stockDetails.amount;


    return (
        <div className="container mx-auto animate-fade-in-up">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Savings & Growth</h1>
                <p className="text-muted-foreground">An educational overview of your savings portfolio.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Fixed Deposit Card */}
                     <Card>
                        <CardHeader>
                             <div className="flex items-center gap-3">
                                <Landmark className="h-6 w-6 text-blue-500" />
                                <CardTitle>Fixed Deposit (FD) Savings</CardTitle>
                             </div>
                            <CardDescription>A stable, low-risk way to grow your money over time.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-3 gap-6 text-center">
                                 <div>
                                    <p className="text-muted-foreground text-sm">Invested Amount</p>
                                    <p className="text-2xl font-bold">{formatCurrency(fdDetails.amount)}</p>
                                </div>
                                 <div>
                                    <p className="text-muted-foreground text-sm">Tenure</p>
                                    <p className="text-2xl font-bold">{fdDetails.tenure} <span className="text-base font-normal">months</span></p>
                                </div>
                                 <div>
                                    <p className="text-muted-foreground text-sm">Est. Maturity</p>
                                    <p className="text-2xl font-bold text-green-600">{formatCurrency(fdDetails.maturityValue)}</p>
                                </div>
                            </div>
                            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-start gap-3">
                                <ShieldCheck className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-semibold">Low Risk, Guaranteed Returns</h4>
                                    <p className="text-sm text-muted-foreground">Fixed Deposits are not affected by market fluctuations, making them a safe choice for predictable growth. The interest rate ({fdDetails.interestRate}%) is locked in. (For demo purposes only).</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Stock Market Card */}
                    <Card>
                         <CardHeader>
                             <div className="flex items-center gap-3">
                                <BarChart2 className="h-6 w-6 text-purple-500" />
                                <CardTitle>Stock Market-Linked Savings</CardTitle>
                            </div>
                            <CardDescription>A way to potentially achieve higher growth over the long term, with associated risks.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="grid md:grid-cols-3 gap-6 text-center">
                                 <div>
                                    <p className="text-muted-foreground text-sm">Invested Amount</p>
                                    <p className="text-2xl font-bold">{formatCurrency(stockDetails.amount)}</p>
                                </div>
                                 <div>
                                    <p className="text-muted-foreground text-sm">Time Horizon</p>
                                    <p className="text-2xl font-bold">{stockDetails.timeHorizon}</p>
                                </div>
                                 <div>
                                    <p className="text-muted-foreground text-sm">Volatility</p>
                                     <Badge variant="outline" className="text-base font-bold border-amber-400 text-amber-600">{stockDetails.volatility}</Badge>
                                </div>
                            </div>
                             <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-start gap-3">
                                <Zap className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h4 className="font-semibold">Medium/High Risk, Potential for Higher Returns</h4>
                                    <p className="text-sm text-muted-foreground">Stock-based savings can grow faster than FDs but are subject to market risks. They are best for long-term goals where you can ride out market ups and downs. (For demo purposes only).</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Side Column */}
                <div className="lg:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Total Savings</CardTitle>
                            <CardDescription>Across all your accounts.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold tracking-tight text-primary mb-2">{formatCurrency(totalSavings)}</p>
                            <div className="flex items-center gap-2 text-sm text-green-600">
                                <TrendingUp className="h-4 w-4" />
                                <span>+5.2% from last month</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Monthly Savings Trend</CardTitle>
                            <CardDescription>Your savings contributions over the last 6 months.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[200px] w-full">
                                <ResponsiveContainer>
                                     <BarChart data={savingsHistory} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip 
                                             contentStyle={{
                                                backgroundColor: "hsl(var(--card))",
                                                borderColor: "hsl(var(--border))",
                                                borderRadius: 'var(--radius)',
                                            }}
                                            cursor={{fill: 'hsl(var(--accent) / 0.1)'}}
                                        />
                                        <Bar dataKey="savings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
