'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Landmark, IndianRupee, Percent, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

type LoanOffer = {
    bankName: string;
    bankLogo: string;
    loanAmount: number;
    interestRate: { min: number; max: number };
    minScore: number;
};

const loanOffers: LoanOffer[] = [
    {
        bankName: 'TrustBank Finance',
        bankLogo: 'https://placehold.co/40x40/7e57c2/ffffff?text=TB',
        loanAmount: 500000,
        interestRate: { min: 12.5, max: 15 },
        minScore: 720,
    },
    {
        bankName: 'SafeGrow NBFC',
        bankLogo: 'https://placehold.co/40x40/388e3c/ffffff?text=SG',
        loanAmount: 300000,
        interestRate: { min: 14, max: 18 },
        minScore: 680,
    },
    {
        bankName: 'QuickCredit Lenders',
        bankLogo: 'https://placehold.co/40x40/f57c00/ffffff?text=QC',
        loanAmount: 100000,
        interestRate: { min: 18, max: 22 },
        minScore: 600,
    }
];

export default function ActiveLoansPage() {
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

    if (loading) {
        return <LoansSkeleton />;
    }

    if (!data) {
        return (
            <div className="container mx-auto">
                <p>User data not found. Please log in.</p>
                <Button onClick={() => router.push('/')}>Back to Login</Button>
            </div>
        );
    }
    
    const userScore = data.creditScore.compositeScore;

    return (
        <div className="container mx-auto animate-fade-in-up">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Active Loan Offers</h1>
                <p className="text-muted-foreground">Explore loan offers you may be eligible for based on your credit score.</p>
                 <div className="mt-4 flex items-center gap-2 text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <AlertTriangle className="h-4 w-4" />
                    <span>All loan offers and eligibility statuses are for demo purposes only.</span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {loanOffers.map((offer) => {
                    const isEligible = userScore >= offer.minScore;
                    return (
                        <Card key={offer.bankName} className={cn("flex flex-col", !isEligible && "bg-muted/50")}>
                            <CardHeader className="flex flex-row items-center gap-4">
                                <img src={offer.bankLogo} alt={`${offer.bankName} logo`} className="h-10 w-10 rounded-full" />
                                <div>
                                    <CardTitle>{offer.bankName}</CardTitle>
                                    <CardDescription>Personal Business Loan</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div className="flex items-center justify-between text-lg border-t pt-4">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <IndianRupee className="h-5 w-5" />
                                        <span>Loan Amount</span>
                                    </div>
                                    <span className="font-bold text-xl text-primary">{formatCurrency(offer.loanAmount)}</span>
                                </div>
                                 <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Percent className="h-4 w-4" />
                                        <span>Interest Rate</span>
                                    </div>
                                    <span className="font-medium">{offer.interestRate.min}% - {offer.interestRate.max}% p.a.</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Landmark className="h-4 w-4" />
                                        <span>Min. Score</span>
                                    </div>
                                    <span className="font-medium">{offer.minScore}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="flex flex-col gap-4 items-start border-t pt-4">
                                 <Badge variant={isEligible ? "default" : "destructive"} className={cn(isEligible ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800")}>
                                    {isEligible ? <CheckCircle className="mr-2 h-4 w-4" /> : <XCircle className="mr-2 h-4 w-4" />}
                                    {isEligible ? "You are likely eligible" : "Not eligible"}
                                </Badge>
                                <Button className="w-full" disabled={!isEligible}>
                                    Apply Now
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}

function LoansSkeleton() {
     return (
        <div className="container mx-auto animate-pulse">
            <Skeleton className="h-9 w-1/3 mb-2" />
            <Skeleton className="h-5 w-1/2 mb-8" />
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                 {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <Skeleton className="h-10 w-10 rounded-full" />
                             <div>
                                <Skeleton className="h-6 w-32 mb-1" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-5 w-full" />
                            <Skeleton className="h-5 w-full" />
                        </CardContent>
                        <CardFooter className="flex flex-col gap-4 items-start">
                             <Skeleton className="h-6 w-28" />
                             <Skeleton className="h-10 w-full" />
                        </CardFooter>
                    </Card>
                 ))}
            </div>
        </div>
    );
}
