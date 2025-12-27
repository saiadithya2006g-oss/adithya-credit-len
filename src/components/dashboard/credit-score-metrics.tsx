import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type CreditScoreMetricsProps = {
    repaymentScore: number;
    incomeScore: number;
    loanUtilization: number;
    overallScore: number;
};

const MetricItem = ({ title, value, max, colorClass }: { title: string, value: number, max: number, colorClass: string }) => (
    <div className="space-y-2">
        <div className="flex justify-between items-baseline">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-lg font-semibold">{value}<span className="text-sm text-muted-foreground">/{max}</span></p>
        </div>
        <Progress value={(value / max) * 100} className="h-2" indicatorClassName={colorClass} />
    </div>
);


export function CreditScoreMetrics({ repaymentScore, incomeScore, loanUtilization, overallScore }: CreditScoreMetricsProps) {
    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:100ms] transition-all duration-500">
            <CardHeader>
                <CardTitle className="text-lg">Score Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <MetricItem title="Repayment Score" value={repaymentScore} max={100} colorClass="bg-green-500" />
                <MetricItem title="Income Score" value={incomeScore} max={100} colorClass="bg-yellow-500" />
                <MetricItem title="Loan Utilization" value={loanUtilization} max={100} colorClass="bg-orange-500" />
                 <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between items-baseline">
                        <p className="text-sm font-semibold text-foreground">Overall Score</p>
                        <p className="text-xl font-bold text-primary">{overallScore}<span className="text-sm font-medium text-muted-foreground">/850</span></p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
