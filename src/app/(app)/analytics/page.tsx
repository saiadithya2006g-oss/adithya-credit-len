'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { TestUser, MonthlyBill, ScoreHistory } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, Bot, CheckCircle, Clock, TrendingDown, TrendingUp, Sparkles, MessageSquareWarning, BarChart } from 'lucide-react';
import { getCreditCoachResponse } from '@/app/actions';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type RepaymentStats = {
    onTime: number;
    late: number;
    missed: number;
    total: number;
    onTimePercentage: number;
    latePercentage: number;
    missedPercentage: number;
    consistencyTrend: number;
};

type AlertEvent = {
    id: string;
    date: string;
    title: string;
    description: string;
    severity: 'high' | 'medium' | 'low';
};


const calculateRepaymentStats = (bills: MonthlyBill[] = []): RepaymentStats => {
    if (!bills || bills.length === 0) {
        return { onTime: 0, late: 0, missed: 0, total: 0, onTimePercentage: 0, latePercentage: 0, missedPercentage: 0, consistencyTrend: 0 };
    }

    let onTime = 0;
    let late = 0;
    let missed = 0;

    bills.forEach(bill => {
        ['electricity', 'water', 'mobile'].forEach(type => {
            const payment = bill[type as keyof typeof bill] as { status: string };
            if (payment.status === 'on-time') onTime++;
            else if (payment.status === 'late') late++;
            else if (payment.status === 'missed') missed++;
        });
    });
    
    const total = onTime + late + missed;
    
    const firstHalf = bills.slice(0, Math.floor(bills.length / 2));
    const secondHalf = bills.slice(Math.floor(bills.length / 2));

    const firstHalfOnTime = firstHalf.reduce((acc, bill) => acc + Object.values(bill).filter(p => typeof p === 'object' && p.status === 'on-time').length, 0);
    const secondHalfOnTime = secondHalf.reduce((acc, bill) => acc + Object.values(bill).filter(p => typeof p === 'object' && p.status === 'on-time').length, 0);

    const firstHalfTotal = firstHalf.length * 3;
    const secondHalfTotal = secondHalf.length * 3;
    
    const trend = (firstHalfTotal > 0 && secondHalfTotal > 0)
        ? ((secondHalfOnTime / secondHalfTotal) - (firstHalfOnTime / firstHalfTotal)) * 100
        : 0;

    return {
        onTime,
        late,
        missed,
        total,
        onTimePercentage: total > 0 ? (onTime / total) * 100 : 0,
        latePercentage: total > 0 ? (late / total) * 100 : 0,
        missedPercentage: total > 0 ? (missed / total) * 100 : 0,
        consistencyTrend: trend
    };
};

const generateAlertsFromHistory = (scoreHistory: ScoreHistory[] = [], riskBand: string): AlertEvent[] => {
    const alerts: AlertEvent[] = [];
    if (!scoreHistory || scoreHistory.length < 2) return alerts;

    for (let i = 1; i < scoreHistory.length; i++) {
        const prev = scoreHistory[i - 1];
        const curr = scoreHistory[i];
        const scoreDrop = prev.score - curr.score;

        if (scoreDrop > 10) {
            alerts.push({
                id: `drop-${i}`,
                date: curr.month,
                title: 'Significant Score Drop',
                description: `Your score dropped by ${scoreDrop} points from ${prev.score} to ${curr.score}.`,
                severity: scoreDrop > 20 ? 'high' : 'medium',
            });
        }
    }
    
    if (riskBand.startsWith('high_risk')) {
         alerts.push({
            id: `risk-alert`,
            date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric'}),
            title: 'High Risk Category Alert',
            description: `You are currently in a high-risk credit category. Lenders may be more cautious.`,
            severity: 'high',
        });
    }

    return alerts.reverse(); // Show most recent first
};

function AnalyticsSkeleton() {
     return (
        <div className="container mx-auto animate-pulse">
            <Skeleton className="h-9 w-1/3 mb-2" />
            <Skeleton className="h-5 w-2/3 mb-8" />

            <div className="grid gap-8 lg:grid-cols-3">
                 <div className="lg:col-span-2 space-y-8">
                     <Card>
                        <CardHeader>
                            <Skeleton className="h-7 w-1/3" />
                            <Skeleton className="h-5 w-1/2 mt-2" />
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-24 w-full" />
                        </CardContent>
                    </Card>
                 </div>
                 <div className="lg:col-span-1">
                     <Card>
                        <CardHeader>
                            <Skeleton className="h-7 w-1/3" />
                             <Skeleton className="h-5 w-1/2 mt-2" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                 </div>
            </div>
        </div>
    );
}


export default function AnalyticsPage() {
    const router = useRouter();
    const [data, setData] = useState<TestUser | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [aiInsight, setAiInsight] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);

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

    const handleGetAiInsight = async () => {
        if (!data) return;
        setIsAiLoading(true);
        setAiInsight('');
        try {
            const response = await getCreditCoachResponse({
                query: "Analyze my repayment behavior and recent alerts. Tell me what I'm doing well and what I need to improve, in simple terms.",
                creditData: {
                    compositeScore: data.creditScore.compositeScore,
                    riskBand: data.creditScore.riskBand,
                    repaymentScore: data.creditScore.repaymentScore,
                    incomeScore: data.creditScore.incomeScore,
                    loanUtilizationScore: data.creditScore.loanUtilizationScore,
                    loans: data.loans,
                    scoreHistory: data.scoreHistory,
                },
            });
            setAiInsight(response);
        } catch (error) {
            console.error(error);
            setAiInsight("Sorry, I couldn't generate an insight right now. Please try again.");
        } finally {
            setIsAiLoading(false);
        }
    };

    if (loading || !data) {
        return <AnalyticsSkeleton />;
    }

    const repaymentStats = calculateRepaymentStats(data.monthlyBills);
    const alerts = generateAlertsFromHistory(data.scoreHistory, data.creditScore.riskBand);

    const severityMap = {
        high: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
        medium: { icon: MessageSquareWarning, color: 'text-amber-500', bg: 'bg-amber-50' },
        low: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
    };

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Your Financial Analytics</h1>
            <p className="text-muted-foreground mb-8">A detailed look into your repayment behavior and credit events.</p>

            <div className="grid gap-8 lg:grid-cols-3 items-start">
                 <div className="lg:col-span-2 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Repayment Behavior</CardTitle>
                            <CardDescription>How consistently you've paid your bills over time.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div>
                                        <p className="text-2xl font-bold text-green-600">{repaymentStats.onTime}</p>
                                        <p className="text-sm text-muted-foreground">On-Time</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-amber-600">{repaymentStats.late}</p>
                                        <p className="text-sm text-muted-foreground">Late</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-red-600">{repaymentStats.missed}</p>
                                        <p className="text-sm text-muted-foreground">Missed</p>
                                    </div>
                                </div>
                                <Progress value={repaymentStats.onTimePercentage} className="mt-3 h-3" />
                                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                    <span>On-Time: {repaymentStats.onTimePercentage.toFixed(1)}%</span>
                                     <span>Late/Missed: {(repaymentStats.latePercentage + repaymentStats.missedPercentage).toFixed(1)}%</span>
                                </div>
                            </div>
                             <div className={cn("flex items-center gap-4 rounded-lg border p-4", repaymentStats.consistencyTrend >= 0 ? 'bg-green-50/50' : 'bg-red-50/50' )}>
                                {repaymentStats.consistencyTrend >= 0 ? <TrendingUp className="h-8 w-8 text-green-600" /> : <TrendingDown className="h-8 w-8 text-red-600" />}
                                <div>
                                    <h4 className="font-semibold">Consistency Trend</h4>
                                    <p className="text-sm text-muted-foreground">
                                        Your on-time payment consistency has {repaymentStats.consistencyTrend >= 0 ? 'improved' : 'declined'} by {Math.abs(repaymentStats.consistencyTrend).toFixed(1)}% compared to the previous period.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Alerts & Events History</CardTitle>
                            <CardDescription>A log of important events related to your credit score.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="space-y-4">
                                {alerts.length > 0 ? alerts.map(alert => {
                                    const Icon = severityMap[alert.severity].icon;
                                    return (
                                        <div key={alert.id} className={cn("flex items-start gap-4 p-4 rounded-lg border", severityMap[alert.severity].bg)}>
                                            <Icon className={cn("h-6 w-6 mt-1 flex-shrink-0", severityMap[alert.severity].color)} />
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center">
                                                    <p className="font-semibold">{alert.title}</p>
                                                     <Badge variant={alert.severity === 'high' ? 'destructive' : 'secondary'} className="capitalize">{alert.severity}</Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{alert.description}</p>
                                                <p className="text-xs text-muted-foreground mt-1">{alert.date}</p>
                                            </div>
                                        </div>
                                    )
                                }) : (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                                        <p>No critical alerts found. Keep up the great work!</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                 </div>
                 
                 <div className="lg:col-span-1 space-y-8 sticky top-24">
                     <Card>
                        <CardHeader>
                             <div className="flex items-center gap-3">
                                <Bot className="h-6 w-6 text-primary"/>
                                <CardTitle>AI Credit Analyst</CardTitle>
                            </div>
                            <CardDescription>Get a simple summary and suggestions from our AI.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             {isAiLoading && (
                                <div className="flex flex-col items-center justify-center space-y-2 py-8">
                                    <Sparkles className="h-8 w-8 animate-pulse text-primary" />
                                    <p className="text-sm text-muted-foreground">Generating your analysis...</p>
                                </div>
                            )}
                            {aiInsight && !isAiLoading && (
                                <div className="prose prose-sm dark:prose-invert max-w-none rounded-lg bg-secondary/50 p-4">
                                    <p>{aiInsight}</p>
                                </div>
                            )}
                            {!aiInsight && !isAiLoading && (
                                 <div className="text-center py-8 text-muted-foreground">
                                    <BarChart className="h-8 w-8 mx-auto mb-2" />
                                    <p>Click the button to get personalized insights on your financial data.</p>
                                </div>
                            )}
                        </CardContent>
                         <CardFooter>
                              <Button className="w-full" onClick={handleGetAiInsight} disabled={isAiLoading}>
                                {isAiLoading ? 'Analyzing...' : 'Generate AI Insight'}
                            </Button>
                        </CardFooter>
                    </Card>
                 </div>
            </div>
        </div>
    );
}
