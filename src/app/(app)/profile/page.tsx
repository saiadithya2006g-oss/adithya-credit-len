
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProfileForm } from '@/components/profile/profile-form';

export default function ProfilePage() {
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
                router.push('/');
            }
        } else {
            router.push('/');
        }
        setLoading(false);
    }, [router]);

    if (loading) {
        return (
            <div className="container mx-auto">
                <p>Loading profile...</p>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="container mx-auto">
                <p>User data not found. Please log in.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-2">My Profile</h1>
            <p className="text-muted-foreground mb-8">Manage your personal and business information.</p>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription>Update your account information here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ProfileForm userData={data} />
                </CardContent>
            </Card>
        </div>
    );
}

