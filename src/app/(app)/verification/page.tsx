'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, ShieldCheck, UserCheck, FileCheck, Loader } from "lucide-react";
import { cn } from "@/lib/utils";

type VerificationItem = {
    name: string;
    status: 'verified' | 'pending' | 'missing';
    description: string;
};

const verificationItems: VerificationItem[] = [
    { name: "Identity Verification (KYC)", status: 'verified', description: "Your identity has been confirmed via official documents." },
    { name: "Profile Verification", status: 'verified', description: "Your profile details are complete and consistent." },
    { name: "Credit Data Verification", status: 'pending', description: "We are currently verifying your uploaded credit-related documents." },
    { name: "Platform Compliance", status: 'verified', description: "Your account meets our platform's usage guidelines." },
];

const statusConfig = {
    verified: {
        icon: <CheckCircle2 className="h-6 w-6 text-green-500" />,
        text: "Verified",
        color: "text-green-700 dark:text-green-300",
        bg: "bg-green-50 dark:bg-green-900/30",
    },
    pending: {
        icon: <Loader className="h-6 w-6 text-amber-500 animate-spin" />,
        text: "Pending",
        color: "text-amber-700 dark:text-amber-300",
        bg: "bg-amber-50 dark:bg-amber-900/30",
    },
    missing: {
        icon: <AlertCircle className="h-6 w-6 text-red-500" />,
        text: "Not Verified",
        color: "text-red-700 dark:text-red-300",
        bg: "bg-red-50 dark:bg-red-900/30",
    }
};

const itemIcons = {
    "Identity Verification (KYC)": <UserCheck className="h-8 w-8 text-primary" />,
    "Profile Verification": <FileCheck className="h-8 w-8 text-primary" />,
    "Credit Data Verification": <ShieldCheck className="h-8 w-8 text-primary" />,
    "Platform Compliance": <CheckCircle2 className="h-8 w-8 text-primary" />,
};

export default function VerificationPage() {
    const isFullyVerified = verificationItems.every(item => item.status === 'verified');

    return (
        <div className="container mx-auto animate-fade-in-up">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Verification Status</h1>
                <p className="text-muted-foreground">A detailed overview of your account compliance and verification status.</p>
            </div>
            
            <div className="space-y-6">
                {verificationItems.map(item => {
                    const config = statusConfig[item.status];
                    return (
                        <Card key={item.name} className={cn("transition-all", config.bg)}>
                             <CardHeader className="flex flex-row items-center gap-4">
                                {itemIcons[item.name as keyof typeof itemIcons]}
                                <div>
                                    <CardTitle className="text-lg">{item.name}</CardTitle>
                                    <CardDescription className={cn("pt-1", config.color, "font-medium")}>
                                        Status: {config.text}
                                    </CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    );
                })}

                <Card>
                    <CardHeader>
                        <CardTitle>Next Steps</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isFullyVerified ? (
                            <div className="flex items-center gap-3 text-green-600">
                                <ShieldCheck className="h-6 w-6" />
                                <p className="font-semibold text-lg">Congratulations! Your account is fully verified.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <p className="flex-1 text-muted-foreground">Some items are still pending verification. Please complete all required steps to unlock the full features of the platform.</p>
                                <Button size="lg">Complete Verification</Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}