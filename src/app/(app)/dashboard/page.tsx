
'use client';
import { Header } from "@/components/dashboard/header";
import { CreditScoreGauge } from "@/components/dashboard/credit-score-gauge";
import { CreditScoreMetrics } from "@/components/dashboard/credit-score-metrics";
import { CreditScoreChart } from "@/components/dashboard/credit-score-chart";
import { RiskClassificationCard } from "@/components/dashboard/risk-classification-card";
import { RecentLoansTable } from "@/components/dashboard/recent-loans-table";
import { IncomeAssessmentCard } from "@/components/dashboard/income-assessment-card";
import { getTestUser } from "@/lib/data";
import { useEffect, useState } from "react";
import type { TestUser } from "@/lib/definitions";
import { useRouter } from "next/navigation";
import { ScoringBreakdown } from "@/components/dashboard/scoring-breakdown";


export default function DashboardPage() {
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
                router.push('/'); // User not found, redirect to login
            }
        } else {
            router.push('/'); // Not logged in, redirect to login
        }
        setLoading(false);
    }, [router]);

    if (loading) {
        // You can add a loading spinner here
        return (
             <div className="container mx-auto">
                <p>Loading user data...</p>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="container mx-auto">
                <p>User data not found. Please log in.</p>
            </div>
        )
    }

    const { user, beneficiary, creditScore, loans, scoreHistory } = data;

    return (
        <div className="container mx-auto animate-fade-in-up">
            <Header userName={user.fullName} beneficiaryId={beneficiary.beneficiaryId} />
            <div className="mt-8 grid gap-8 md:grid-cols-3 lg:grid-cols-4">
                <div className="md:col-span-1 lg:col-span-1 space-y-8">
                    <CreditScoreGauge score={creditScore.compositeScore} riskBand={creditScore.riskBand} />
                    <CreditScoreMetrics 
                        repaymentScore={creditScore.repaymentScore}
                        incomeScore={creditScore.incomeScore}
                        loanUtilization={creditScore.loanUtilizationScore}
                        overallScore={creditScore.compositeScore}
                    />
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                   <CreditScoreChart scoreHistory={scoreHistory} />
                </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-3">
                 <RiskClassificationCard currentRiskBand={creditScore.riskBand} score={creditScore.compositeScore}/>
                 <IncomeAssessmentCard />
                 <ScoringBreakdown 
                    electricityOntime={100} 
                    waterOntime={100} 
                    mobileConsistency={0.95} 
                    latePayments={0}
                    baseScore={300}
                    finalScore={creditScore.compositeScore}
                 />
            </div>

            <div className="mt-8">
                <RecentLoansTable loans={loans} />
            </div>
        </div>
    );
}
