'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, ShieldCheck, UserCheck, FileCheck, Loader } from "lucide-react";
import { cn } from "@/lib/utils";

type VerificationItem = {
    name: string;
    status: 'verified' | 'pending' | 'missing';
};

const verificationItems: VerificationItem[] = [
    { name: "Identity Verification (KYC)", status: 'verified' },
    { name: "Profile Verification", status: 'verified' },
    { name: "Credit Data Verification", status: 'pending' },
    { name: "Platform Compliance", status: 'verified' },
];

const statusConfig = {
    verified: {
        icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
        text: "Verified",
        color: "text-green-700",
        bg: "bg-green-50",
    },
    pending: {
        icon: <Loader className="h-5 w-5 text-amber-500 animate-spin" />,
        text: "Pending",
        color: "text-amber-700",
        bg: "bg-amber-50",
    },
    missing: {
        icon: <AlertCircle className="h-5 w-5 text-red-500" />,
        text: "Not Verified",
        color: "text-red-700",
        bg: "bg-red-50",
    }
};

const itemIcons = {
    "Identity Verification (KYC)": <UserCheck className="h-5 w-5 text-muted-foreground" />,
    "Profile Verification": <FileCheck className="h-5 w-5 text-muted-foreground" />,
    "Credit Data Verification": <ShieldCheck className="h-5 w-5 text-muted-foreground" />,
    "Platform Compliance": <CheckCircle2 className="h-5 w-5 text-muted-foreground" />,
};

export function VerificationStatusCard() {
    const isFullyVerified = verificationItems.every(item => item.status === 'verified');

    return (
        <Card className="animate-slide-in-from-bottom [animation-delay:400ms] transition-all duration-500">
            <CardHeader>
                <CardTitle>Verification Status</CardTitle>
                <CardDescription>Your account compliance and verification status.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {verificationItems.map(item => {
                        const config = statusConfig[item.status];
                        return (
                             <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {itemIcons[item.name as keyof typeof itemIcons]}
                                    <p className="font-medium text-sm">{item.name}</p>
                                </div>
                                <div className={cn("flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full", config.bg, config.color)}>
                                    {config.icon}
                                    <span>{config.text}</span>
                                </div>
                            </div>
                        )
                    })}
                     <div className="border-t pt-4">
                        {isFullyVerified ? (
                            <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle2 className="h-5 w-5" />
                                <p className="font-semibold">Your account is fully verified.</p>
                            </div>
                        ) : (
                            <Button className="w-full">Complete Verification</Button>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
