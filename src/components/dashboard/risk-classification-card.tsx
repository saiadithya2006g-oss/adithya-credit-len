import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, ShieldQuestion, ShieldAlert, ShieldX } from "lucide-react";
import type { ReactNode } from "react";
import type { CreditScore } from "@/lib/definitions";

type RiskBand = CreditScore['riskBand'];

const riskBandsConfig: Record<RiskBand, { title: string; recommendation: string; icon: ReactNode, color: string; highlightColor: string; scoreRange: string; }> = {
    "low_risk_high_need": {
        title: "Low Risk - High Need",
        recommendation: "Priority candidate for loans.",
        icon: <ShieldCheck className="h-5 w-5" />,
        color: "text-green-600 dark:text-green-400",
        highlightColor: "ring-green-500 bg-green-50 dark:bg-green-900/30",
        scoreRange: "Score >= 650"
    },
    "low_risk_low_need": {
        title: "Low Risk - Low Need",
        recommendation: "Good candidate, lower priority.",
        icon: <ShieldQuestion className="h-5 w-5" />,
        color: "text-blue-600 dark:text-blue-400",
        highlightColor: "ring-blue-500 bg-blue-50 dark:bg-blue-900/30",
        scoreRange: "Score >= 650"
    },
    "high_risk_high_need": {
        title: "High Risk - High Need",
        recommendation: "Requires review & support.",
        icon: <ShieldAlert className="h-5 w-5" />,
        color: "text-yellow-600 dark:text-yellow-400",
        highlightColor: "ring-yellow-500 bg-yellow-50 dark:bg-yellow-900/30",
        scoreRange: "Score < 650"
    },
    "high_risk_low_need": {
        title: "High Risk - Low Need",
        recommendation: "Proceed with caution.",
        icon: <ShieldX className="h-5 w-5" />,
        color: "text-red-600 dark:text-red-400",
        highlightColor: "ring-red-500 bg-red-50 dark:bg-red-900/30",
        scoreRange: "Score < 650"
    },
};
  

export function RiskClassificationCard({ currentRiskBand, score }: { currentRiskBand: RiskBand, score: number }) {
    const riskCategoryKeys = Object.keys(riskBandsConfig) as RiskBand[];
    const currentCategoryKey = currentRiskBand;

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:300ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Credit Risk Category</CardTitle>
                <CardDescription>Beneficiary's risk category based on credit score and need.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {riskCategoryKeys.map((bandKey) => {
                        const config = riskBandsConfig[bandKey];
                        const isCurrent = bandKey === currentCategoryKey;
                        return (
                            <div key={bandKey} className={cn(
                                "rounded-lg p-4 border transition-all flex flex-col justify-between",
                                isCurrent ? `${config.highlightColor} ring-2 shadow-lg scale-105` : "bg-background/50"
                            )}>
                                <div>
                                    <div className={cn("flex items-center justify-between", config.color)}>
                                        <div className="flex items-center space-x-2">
                                            {config.icon}
                                            <h4 className="font-semibold text-base">{config.title}</h4>
                                        </div>
                                        <span className={cn("text-xs font-mono px-2 py-0.5 rounded-full", isCurrent ? 'bg-white/70' : 'bg-muted')}>{config.scoreRange}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-2">{config.recommendation}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
