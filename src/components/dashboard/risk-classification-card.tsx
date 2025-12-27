
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, ShieldQuestion, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

type RiskBand = "low_risk_high_need" | "low_risk_low_need" | "high_risk_high_need" | "high_risk_low_need" | "medium_risk" | "very_high_risk";

const riskBandsConfig: Record<string, { title: string; score: string; recommendation: string; icon: ReactNode, color: string; highlightColor: string }> = {
    "very_low_risk": {
        title: "Very Low Risk",
        score: "750-900",
        recommendation: "Excellent candidate",
        icon: <CheckCircle2 className="h-6 w-6" />,
        color: "text-green-600 dark:text-green-400",
        highlightColor: "ring-green-500 bg-green-50 dark:bg-green-900/30"
    },
    "low_risk": {
        title: "Low Risk",
        score: "650-749",
        recommendation: "Good candidate",
        icon: <ShieldQuestion className="h-6 w-6" />,
        color: "text-blue-600 dark:text-blue-400",
        highlightColor: "ring-blue-500 bg-blue-50 dark:bg-blue-900/30"
    },
    "medium_risk": {
        title: "Medium Risk",
        score: "550-649",
        recommendation: "Requires review",
        icon: <ShieldAlert className="h-6 w-6" />,
        color: "text-yellow-600 dark:text-yellow-400",
        highlightColor: "ring-yellow-500 bg-yellow-50 dark:bg-yellow-900/30"
    },
    "high_risk": {
        title: "High Risk",
        score: "450-549",
        recommendation: "Proceed with caution",
        icon: <AlertTriangle className="h-6 w-6" />,
        color: "text-orange-600 dark:text-orange-400",
        highlightColor: "ring-orange-500 bg-orange-50 dark:bg-orange-900/30"
    },
    "very_high_risk": {
        title: "Very High Risk",
        score: "< 450",
        recommendation: "Not recommended",
        icon: <XCircle className="h-6 w-6" />,
        color: "text-red-600 dark:text-red-400",
        highlightColor: "ring-red-500 bg-red-50 dark:bg-red-900/30"
    },
    // Legacy bands for compatibility
    "low_risk_high_need": {
        title: "Low Risk - High Need",
        score: "750-900",
        recommendation: "Perfect for approval",
        icon: <CheckCircle2 className="h-6 w-6" />,
        color: "text-green-600 dark:text-green-400",
        highlightColor: "ring-green-500 bg-green-50 dark:bg-green-900/30"
    },
    "low_risk_low_need": {
        title: "Low Risk - Low Need",
        score: "650-749",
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
        score: "< 550",
        recommendation: "Not recommended",
        icon: <XCircle className="h-6 w-6" />,
        color: "text-red-600 dark:text-red-400",
        highlightColor: "ring-red-500 bg-red-50 dark:bg-red-900/30"
    }
}


const getRiskCategoryFromScore = (score: number): string => {
    if (score >= 750) return "very_low_risk";
    if (score >= 650) return "low_risk";
    if (score >= 550) return "medium_risk";
    if (score >= 450) return "high_risk";
    return "very_high_risk";
}


export function RiskClassificationCard({ currentRiskBand, score }: { currentRiskBand: RiskBand, score: number }) {

    const riskCategoryKeys = ["very_low_risk", "low_risk", "medium_risk", "high_risk", "very_high_risk"];
    const currentCategory = getRiskCategoryFromScore(score);

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:300ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Credit Risk Category</CardTitle>
                <CardDescription>Beneficiary's risk category based on credit score.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {riskCategoryKeys.map((band) => {
                        const config = riskBandsConfig[band];
                        const isCurrent = band === currentCategory;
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
