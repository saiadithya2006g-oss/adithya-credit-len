'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Search, Loader2, Bot, LifeBuoy, FileText, Mail, ShieldCheck, AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { getCreditCoachResponse } from '@/app/actions';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const faqTopics = [
    {
        value: "item-1",
        title: "What is a credit score and why is it important?",
        content: "A credit score is a number that represents your creditworthiness to lenders. A higher score indicates you are a lower-risk borrower, which can lead to better loan terms, lower interest rates, and a higher chance of approval. It's important because it affects your ability to get loans, credit cards, and even things like renting an apartment."
    },
    {
        value: "item-2",
        title: "How is my credit score calculated?",
        content: "Your score is calculated using several factors, including your repayment history (making payments on time), the amount of debt you have, the length of your credit history, the types of credit you use, and how often you apply for new credit. Our model also considers alternative data like utility bill payments to create a more inclusive score."
    },
    {
        value: "item-3",
        title: "What do the different Risk Bands mean?",
        content: "Risk bands categorize your credit risk. 'Low Risk' means you are a very reliable borrower. 'High Risk' suggests you may have had some issues with repayments in the past. The 'Need' level (High or Low) is determined by our AI based on your financial profile to help us understand your potential need for credit."
    },
    {
        value: "item-4",
        title: "How can I improve my credit score?",
        content: "The best ways to improve your score are to always make your payments on time, keep your credit card balances low, and avoid applying for too much new credit at once. Using our platform to track your bill payments and seeing the impact on your score can be a great way to stay on track."
    },
    {
        value: "item-5",
        title: "How is my data used and kept private?",
        content: "We use your data strictly to calculate your credit score and provide you with financial insights. We are committed to your privacy and use advanced security measures to protect your information. We do not share your personal data with third parties without your explicit consent."
    }
];

const awarenessTopics = [
    {
        icon: ShieldCheck,
        title: "Verify Your Lender",
        content: "Always check if the lender (Bank or NBFC) is registered with the RBI before sharing any documents or personal details. Legitimate lenders will be listed on the RBI website.",
        type: "info"
    },
    {
        icon: AlertTriangle,
        title: "Beware of Upfront Fees",
        content: "The RBI does not charge any fees for loan approvals. Be cautious of any lender who asks for an 'advance fee', 'processing fee', or 'commission' before the loan is disbursed.",
        type: "warning"
    },
    {
        icon: Info,
        title: "Know Your Rights",
        content: "As a borrower, you have the right to fair treatment, transparent pricing, and a clear loan agreement. Lenders cannot use aggressive or abusive recovery tactics.",
        type: "info"
    },
    {
        icon: ShieldAlert,
        title: "Protect Your Personal Information",
        content: "Never share your KYC documents, Aadhaar, or bank details on unverified loan apps or with unknown individuals. This can lead to identity theft and financial fraud.",
        type: "warning"
    }
];

export default function HelpPage() {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState('');
    const [userData, setUserData] = useState<TestUser | null>(null);
    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        const loggedInUserEmail = localStorage.getItem("loggedInUser");
        if (loggedInUserEmail) {
            const testUserData = getTestUser(loggedInUserEmail);
            if (testUserData) {
                setUserData(testUserData);
            }
        }
        setPageLoading(false);
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || !userData) return;

        setIsLoading(true);
        setResponse('');
        
        try {
            const aiResponse = await getCreditCoachResponse({
                query,
                creditData: {
                    compositeScore: userData.creditScore.compositeScore,
                    riskBand: userData.creditScore.riskBand,
                    repaymentScore: userData.creditScore.repaymentScore,
                    incomeScore: userData.creditScore.incomeScore,
                    loanUtilizationScore: userData.creditScore.loanUtilizationScore,
                    loans: userData.loans,
                    scoreHistory: userData.scoreHistory,
                },
            });
            setResponse(aiResponse);
        } catch (err) {
            console.error(err);
            setResponse("I'm sorry, I couldn't get a response. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (pageLoading) {
        return (
             <div className="container mx-auto animate-fade-in-up">
                <div className="text-center mb-12">
                    <Skeleton className="h-10 w-1/3 mx-auto" />
                    <Skeleton className="h-5 w-2/3 mx-auto mt-4" />
                </div>
                 <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                         <Skeleton className="h-48 w-full" />
                         <Skeleton className="h-64 w-full" />
                         <Skeleton className="h-64 w-full" />
                    </div>
                    <div className="md:col-span-1 space-y-8">
                        <Skeleton className="h-56 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto animate-fade-in-up">
            <div className="text-center mb-12">
                <LifeBuoy className="mx-auto h-12 w-12 text-primary mb-4"/>
                <h1 className="text-4xl font-bold tracking-tight">Help & Support</h1>
                <p className="text-lg text-muted-foreground mt-2">
                    Have questions? We're here to help you.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bot />
                                Ask our AI Assistant
                            </CardTitle>
                            <CardDescription>Get instant answers to your questions about your credit.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSearch} className="flex items-center gap-2 mb-4">
                                <Input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="e.g., How can I improve my score?"
                                    className="h-11"
                                />
                                <Button type="submit" size="lg" disabled={isLoading || !query.trim()}>
                                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
                                </Button>
                            </form>
                             {isLoading && (
                                <div className="flex flex-col items-center justify-center space-y-4 py-8">
                                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                                    <p className="text-muted-foreground">AI is thinking...</p>
                                </div>
                            )}
                            {response && !isLoading && (
                                <div className="prose prose-sm dark:prose-invert max-w-none mt-4 rounded-lg border bg-secondary/50 p-4">
                                    <p>{response}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                         <CardHeader>
                            <CardTitle>Frequently Asked Questions</CardTitle>
                             <CardDescription>Browse common questions about credit scores and our platform.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                                {faqTopics.map(topic => (
                                    <AccordionItem key={topic.value} value={topic.value}>
                                        <AccordionTrigger>{topic.title}</AccordionTrigger>
                                        <AccordionContent>{topic.content}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>RBI Awareness & Financial Safety</CardTitle>
                            <CardDescription>Important information to keep you safe from financial fraud.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {awarenessTopics.map((item, index) => (
                                <div key={index} className={cn("flex items-start gap-4 p-4 rounded-lg border", {
                                    "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800": item.type === "info",
                                    "bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800": item.type === "warning",
                                })}>
                                     <item.icon className={cn("h-6 w-6 mt-1 flex-shrink-0", {
                                        "text-blue-500": item.type === "info",
                                        "text-amber-500": item.type === "warning",
                                     })} />
                                    <div className="flex-1">
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-sm text-muted-foreground">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                </div>
                <div className="md:col-span-1 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Need More Help?</CardTitle>
                            <CardDescription>If you can't find an answer, our team is here for you.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Button className="w-full justify-start" variant="outline">
                                <FileText className="mr-2"/>
                                Raise a Support Ticket
                            </Button>
                            <Button className="w-full justify-start" variant="outline">
                                <Mail className="mr-2"/>
                                Email Support
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
