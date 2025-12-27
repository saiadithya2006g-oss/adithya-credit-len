import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, ShieldQuestion } from "lucide-react";
import type { ReactNode } from "react";

type RiskBand = "low_risk_high_need" | "low_risk_low_need" | "high_risk_high_need" | "high_risk_low_need";

const riskBandsConfig: Record<RiskBand, { title: string; score: string; recommendation: string; icon: ReactNode, color: string; highlightColor: string }> = {
    "low_risk_high_need": {
        title: "Low Risk - High Need",
        score: "720-850",
        recommendation: "Perfect for approval",
        icon: <CheckCircle2 className="h-6 w-6" />,
        color: "text-green-600 dark:text-green-400",
        highlightColor: "ring-green-500 bg-green-50 dark:bg-green-900/30"
    },
    "low_risk_low_need": {
        title: "Low Risk - Low Need",
        score: "650-719",
        recommendation: "Likely approval",
        icon: <ShieldQuestion className="h-6 w-6" />,
        color: "text-blue-600 dark:text-blue-400",
        highlightColor: "ring-blue-500 bg-blue-50 dark:bg-blue-900/30"
    },
    "high_risk_high_need": {
        title: "High Risk - High Need",
        score: "550-649",
        recommendation: "Requires review",
        icon: <AlertTriangle className="h-6 w-6" />,
        color: "text-amber-600 dark:text-amber-400",
        highlightColor: "ring-amber-500 bg-amber-50 dark:bg-amber-900/30"
    },
    "high_risk_low_need": {
        title: "High Risk - Low Need",
        score: "Below 550",
        recommendation: "Not recommended",
        icon: <XCircle className="h-6 w-6" />,
        color: "text-red-600 dark:text-red-400",
        highlightColor: "ring-red-500 bg-red-50 dark:bg-red-900/30"
    }
}

export function RiskClassificationCard({ currentRiskBand }: { currentRiskBand: RiskBand }) {
    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:300ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Risk Classification</CardTitle>
                <CardDescription>Beneficiary's risk category based on credit score.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(Object.keys(riskBandsConfig) as RiskBand[]).map((band) => {
                        const config = riskBandsConfig[band];
                        const isCurrent = band === currentRiskBand;
                        return (
                            <div key={band} className={cn(
                                "rounded-lg p-4 border transition-all",
                                isCurrent ? `${config.highlightColor} ring-2 shadow-lg` : "bg-background/50"
                            )}>
                                <div className={cn("flex items-center space-x-3", config.color)}>
                                    {config.icon}
                                    <h4 className="font-semibold">{config.title}</h4>
                                </div>
                                <p className="text-sm text-muted-foreground mt-2">Score: {config.score}</p>
                                <p className="text-sm font-medium mt-1">{config.recommendation}</p>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
