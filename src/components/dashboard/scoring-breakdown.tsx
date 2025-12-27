
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Plus, Minus, Equal, Scale, Zap, Droplets, Smartphone } from "lucide-react";

type ScoringBreakdownProps = {
    electricityOntime: number;
    waterOntime: number;
    mobileConsistency: number;
    latePayments: number;
    baseScore: number;
    finalScore: number;
};

const BreakdownItem = ({ icon, title, value, calculation, positive }: { icon: React.ReactNode, title: string, value: string, calculation: string, positive: boolean }) => (
    <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
            {icon}
            <div>
                <p className="font-medium text-sm">{title}</p>
                <p className="text-xs text-muted-foreground">{value}</p>
            </div>
        </div>
        <div className={`flex items-center gap-1 font-semibold text-sm ${positive ? 'text-green-600' : 'text-red-600'}`}>
            {positive ? <Plus size={14} /> : <Minus size={14} />}
            <span>{calculation}</span>
        </div>
    </div>
);


export function ScoringBreakdown({ 
    electricityOntime, 
    waterOntime, 
    mobileConsistency, 
    latePayments, 
    baseScore,
    finalScore
}: ScoringBreakdownProps) {
    
    const electricityScore = electricityOntime * 2;
    const waterScore = waterOntime * 1.5;
    const mobileScore = mobileConsistency * 100;
    const latePaymentPenalty = latePayments * 15;

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:500ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Scoring Breakdown</CardTitle>
                <CardDescription>How your final credit score is calculated.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-2 bg-muted rounded-md">
                        <div className="flex items-center gap-3">
                            <Scale className="h-5 w-5 text-muted-foreground" />
                             <p className="font-medium text-sm">Base Score</p>
                        </div>
                        <span className="font-semibold text-sm">{baseScore}</span>
                    </div>

                    <BreakdownItem 
                        icon={<Zap className="h-5 w-5 text-yellow-500" />} 
                        title="Electricity On-Time" 
                        value={`${electricityOntime}%`}
                        calculation={electricityScore.toFixed(0)}
                        positive={true}
                    />

                     <BreakdownItem 
                        icon={<Droplets className="h-5 w-5 text-blue-500" />} 
                        title="Water On-Time" 
                        value={`${waterOntime}%`}
                        calculation={waterScore.toFixed(0)}
                        positive={true}
                    />

                    <BreakdownItem 
                        icon={<Smartphone className="h-5 w-5 text-indigo-500" />} 
                        title="Mobile Consistency" 
                        value={`${mobileConsistency.toFixed(2)}`}
                        calculation={mobileScore.toFixed(0)}
                        positive={true}
                    />

                    <BreakdownItem 
                        icon={<TrendingDown className="h-5 w-5 text-red-500" />} 
                        title="Late Payments" 
                        value={`${latePayments} instances`}
                        calculation={latePaymentPenalty.toFixed(0)}
                        positive={false}
                    />

                    <div className="border-t-2 border-dashed my-2"></div>

                     <div className="flex items-center justify-between p-2 bg-primary/10 rounded-md">
                        <div className="flex items-center gap-3">
                            <Equal className="h-5 w-5 text-primary" />
                             <p className="font-bold text-sm text-primary">Final Score</p>
                        </div>
                        <span className="font-bold text-lg text-primary">{finalScore}</span>
                    </div>

                </div>
            </CardContent>
        </Card>
    );
}

