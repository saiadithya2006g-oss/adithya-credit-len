'use client';
import dynamic from 'next/dynamic';
import { Logo } from "@/components/logo";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const CreateAccountForm = dynamic(() => import('@/components/create-account-form').then(mod => mod.CreateAccountForm), {
    ssr: false,
    loading: () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </div>
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
             <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
            <Skeleton className="h-10 w-full" />
        </div>
    )
});


export default function CreateAccountPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-white to-blue-50 p-4">
             <div className="w-full max-w-md animate-fade-in-up">
                <div className="flex flex-col items-center space-y-4 text-center mb-6">
                    <Logo />
                    <h1 className="text-2xl font-semibold tracking-tight text-primary">
                        Create your Account
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Fill in the details below to get started.
                    </p>
                </div>

                <div className="p-6 space-y-4 bg-card/80 backdrop-blur-sm border rounded-lg shadow-lg">
                    <CreateAccountForm />
                </div>
                 <div className="mt-6 text-center text-sm">
                    <Link href="/" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Sign In
                    </Link>
                </div>
            </div>
        </main>
    );
}
