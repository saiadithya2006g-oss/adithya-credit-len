import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Circle, Upload } from "lucide-react";
import { IncomePredictionModal } from "./income-prediction-modal";

const dataItems = [
    { name: "Electricity Bill", status: "complete", description: "Last 6 months" },
    { name: "Mobile Recharge", status: "complete", description: "Last 3 months" },
    { name: "Utility Bills", status: "missing", description: "Not uploaded" },
    { name: "Socio-Economic Survey", status: "optional", description: "Optional" },
];

const statusIcons = {
    complete: <CheckCircle className="h-5 w-5 text-green-500" />,
    missing: <XCircle className="h-5 w-5 text-red-500" />,
    optional: <Circle className="h-5 w-5 text-yellow-500" />,
};

export function IncomeAssessmentCard() {
    const completedCount = dataItems.filter(item => item.status === 'complete').length;
    const requiredCount = dataItems.filter(item => item.status !== 'optional').length;
    const progress = (completedCount / requiredCount) * 100;

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:400ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Income Assessment Details</CardTitle>
                <CardDescription>Consumption data used for income prediction.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-muted-foreground">Data Completeness</span>
                            <span className="text-sm font-medium">{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="w-full" />
                    </div>

                    <ul className="space-y-3">
                        {dataItems.map(item => (
                             <li key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {statusIcons[item.status as keyof typeof statusIcons]}
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                   <IncomePredictionModal>
                        <button className="w-full h-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90">
                            <Upload className="h-4 w-4"/>
                            Upload & Predict Income
                        </button>
                    </IncomePredictionModal>
                </div>
            </CardContent>
        </Card>
    );
}
