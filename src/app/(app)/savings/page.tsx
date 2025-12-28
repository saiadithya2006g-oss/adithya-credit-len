'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getSavingsCalculation } from '@/app/actions';
import type { SavingsCalculatorOutput } from '@/ai/flows/savings-calculator-flow';
import {
  Bot,
  Loader2,
  PiggyBank,
  TrendingUp,
  Landmark,
  BarChart,
  ShieldCheck,
  Zap,
  Leaf
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import {
    AreaChart,
    Area,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from 'recharts';

const savingsSchema = z.object({
  monthlyIncome: z.coerce.number().min(1000, 'Income must be at least 1,000'),
  monthlyExpenses: z.coerce.number().optional(),
  riskPreference: z.enum(['Low', 'Medium', 'High']),
  investmentHorizon: z.enum(['Short-term', 'Long-term']),
  savingsGoal: z.enum(['Emergency', 'Stability', 'Growth', 'Mixed']),
});

type SavingsFormValues = z.infer<typeof savingsSchema>;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// Simulate a savings trend based on income
const generateSavingsTrend = (income: number, months: number = 6) => {
    const trend = [];
    for (let i = months; i > 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i + 1);
        const randomFactor = 0.15 + Math.random() * 0.1; // Savings rate between 15% and 25%
        const saving = income * randomFactor * (1 + (Math.random() - 0.5) * 0.2); // Add some noise
        trend.push({
            month: date.toLocaleString('default', { month: 'short' }),
            saving: Math.round(saving),
        });
    }
    return trend;
};


export default function SavingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SavingsCalculatorOutput | null>(null);

  const form = useForm<SavingsFormValues>({
    resolver: zodResolver(savingsSchema),
    defaultValues: {
      riskPreference: 'Medium',
      investmentHorizon: 'Long-term',
      savingsGoal: 'Mixed',
    },
  });

  const onSubmit = async (data: SavingsFormValues) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await getSavingsCalculation(data);
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const savingsTrendData = generateSavingsTrend(form.watch('monthlyIncome') || 50000);

  return (
    <div className="container mx-auto animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">AI Savings Calculator</h1>
        <p className="text-muted-foreground">Get a personalized savings breakdown to help you reach your financial goals.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Your Financial Details</CardTitle>
              <CardDescription>Tell us a bit about your finances and goals.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome">Monthly Income (INR)</Label>
                  <Input id="monthlyIncome" type="number" placeholder="e.g., 50000" {...form.register('monthlyIncome')} />
                   {form.formState.errors.monthlyIncome && <p className="text-sm text-destructive">{form.formState.errors.monthlyIncome.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyExpenses">Monthly Expenses (INR)</Label>
                  <Input id="monthlyExpenses" type="number" placeholder="(Optional)" {...form.register('monthlyExpenses')} />
                </div>
                <div className="space-y-2">
                  <Label>Risk Preference</Label>
                  <Controller
                    name="riskPreference"
                    control={form.control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Low">Low (Preserve Capital)</SelectItem>
                          <SelectItem value="Medium">Medium (Balanced Growth)</SelectItem>
                          <SelectItem value="High">High (Maximize Growth)</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                 <div className="space-y-2">
                  <Label>Investment Horizon</Label>
                  <Controller
                    name="investmentHorizon"
                    control={form.control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Short-term">Short-term (&lt; 3 years)</SelectItem>
                          <SelectItem value="Long-term">Long-term (3+ years)</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                 <div className="space-y-2">
                  <Label>Primary Savings Goal</Label>
                  <Controller
                    name="savingsGoal"
                    control={form.control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Emergency">Emergency Fund</SelectItem>
                          <SelectItem value="Stability">Stability (e.g., House)</SelectItem>
                          <SelectItem value="Growth">Growth (e.g., Retirement)</SelectItem>
                          <SelectItem value="Mixed">Mixed / Not Sure</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                 <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : <Bot />}
                    {isLoading ? 'Calculating...' : 'Generate Savings Plan'}
                  </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
            {isLoading && <ResultsSkeleton />}

            {result && !isLoading && (
                 <>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-primary">
                                <Bot /> AI Recommendation
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground prose">{result.recommendationText}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Your Personalized Savings Plan</CardTitle>
                            <CardDescription>Based on your inputs, here is a suggested monthly savings allocation.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <p className="text-sm text-muted-foreground">Recommended Monthly Saving</p>
                                <p className="text-3xl font-bold">{formatCurrency(result.totalMonthlySaving)}</p>
                                <p className="text-sm text-green-600 font-medium">({result.totalSavingPercentage.toFixed(1)}% of income)</p>
                            </div>
                            <div className="h-40">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={savingsTrendData}>
                                         <defs>
                                            <linearGradient id="colorSaving" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${Number(value)/1000}k`} />
                                        <Tooltip contentStyle={{
                                            backgroundColor: "hsl(var(--card))",
                                            borderColor: "hsl(var(--border))",
                                            borderRadius: 'var(--radius)',
                                        }} formatter={(value) => [formatCurrency(Number(value)), "Saving"]}/>
                                        <Area type="monotone" dataKey="saving" stroke="hsl(var(--primary))" fill="url(#colorSaving)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-8">
                        <Card className="bg-green-50/50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                             <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <ShieldCheck className="text-green-600" /> Fixed Deposit (FD)
                                </CardTitle>
                                <CardDescription>Low Risk, Stable Growth</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-3xl font-bold text-green-700 dark:text-green-300">{formatCurrency(result.fixedDeposit.amount)} <span className="text-lg text-muted-foreground">({result.fixedDeposit.percentage}%)</span></p>
                                <div className="text-sm space-y-1">
                                     <p><span className="text-muted-foreground">Suggested Tenure:</span> {result.fixedDeposit.tenure} months</p>
                                     <p><span className="text-muted-foreground">Est. Maturity Value:</span> <span className="font-medium">{formatCurrency(result.fixedDeposit.estimatedReturns)}</span></p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-blue-50/50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                             <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="text-blue-600" /> Stock Market-linked
                                </CardTitle>
                                <CardDescription>Higher Risk, Growth Potential</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                 <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{formatCurrency(result.stockMarket.amount)} <span className="text-lg text-muted-foreground">({result.stockMarket.percentage}%)</span></p>
                                <div className="text-sm space-y-1">
                                     <p><span className="text-muted-foreground">Best For:</span> {result.stockMarket.timeHorizon}+ years</p>
                                     <p><span className="text-muted-foreground">Est. Long-term Value:</span> <span className="font-medium">{formatCurrency(result.stockMarket.estimatedReturns)}</span></p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                 </>
            )}

            {!result && !isLoading && (
                <Card className="flex flex-col items-center justify-center text-center p-12">
                     <PiggyBank className="h-16 w-16 text-muted-foreground mb-4"/>
                    <h3 className="text-xl font-semibold">Ready to build your savings?</h3>
                    <p className="text-muted-foreground mt-2">Fill out the form to get a personalized savings plan generated by our AI assistant.</p>
                </Card>
            )}

            <Card className="mt-8 bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800">
                <CardContent className="pt-6">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                        <span className="font-bold">Disclaimer:</span> This calculator is for educational purposes only and does not constitute investment advice. All return values are estimates. Market-linked savings involve risk.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

function ResultsSkeleton() {
    return (
        <div className="space-y-8 animate-pulse">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/3" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-5 w-full mb-2" />
                    <Skeleton className="h-5 w-3/4" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-1/2" />
                    <Skeleton className="h-5 w-2/3" />
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-9 w-2/3" />
                        <Skeleton className="h-4 w-1/3" />
                    </div>
                     <Skeleton className="h-40 w-full" />
                </CardContent>
            </Card>
             <div className="grid md:grid-cols-2 gap-8">
                <Card><CardContent className="pt-6"><Skeleton className="h-36 w-full" /></CardContent></Card>
                <Card><CardContent className="pt-6"><Skeleton className="h-36 w-full" /></CardContent></Card>
            </div>
        </div>
    )
}
