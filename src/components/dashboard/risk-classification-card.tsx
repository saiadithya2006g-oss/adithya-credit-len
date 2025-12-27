
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, ShieldQuestion, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

type RiskBand = "very_low_risk" | "low_risk_high_need" | "medium_risk" | "high_risk" | "very_high_risk";

const riskBandsConfig: Record<string, { title: string; score: string; recommendation: string; icon: ReactNode, color: string; highlightColor: string }> = {
    "very_low_risk": {
        title: "Very Low Risk",
        score: "750-900",
        recommendation: "Excellent candidate",
        icon: <CheckCircle2 className="h-6 w-6" />,
        color: "text-green-600 dark:text-green-400",
        highlightColor: "ring-green-500 bg-green-50 dark:bg-green-900/30"
    },
    "low_risk_high_need": {
        title: "Low Risk - High Need",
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
        score: "< 550",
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
};


const getRiskCategoryFromBand = (riskBand: RiskBand): string => {
    // This mapping handles both new and legacy risk band keys.
    const bandMap: Record<string, string> = {
      very_low_risk: "very_low_risk",
      low_risk_high_need: "low_risk_high_need",
      medium_risk: "medium_risk",
      high_risk: "high_risk",
      very_high_risk: "very_high_risk",
      // Legacy compatibility
      low_risk_low_need: "low_risk_high_need",
      high_risk_high_need: "medium_risk",
      high_risk_low_need: "high_risk",
    };
    return bandMap[riskBand] || "high_risk";
  };
  

export function RiskClassificationCard({ currentRiskBand }: { currentRiskBand: RiskBand }) {
    const riskCategoryKeys = ["very_low_risk", "low_risk_high_need", "medium_risk", "high_risk"];
    const currentCategoryKey = getRiskCategoryFromBand(currentRiskBand);

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:300ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Credit Risk Category</CardTitle>
                <CardDescription>Beneficiary's risk category based on credit score.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {riskCategoryKeys.map((bandKey) => {
                        const config = riskBandsConfig[bandKey];
                        const isCurrent = bandKey === currentCategoryKey;
                        return (
                            <div key={bandKey} className={cn(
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
