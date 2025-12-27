
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProfileForm } from '@/components/profile/profile-form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = useState<TestUser | undefined>(undefined);
    const [loading, setLoading] = useState(true);

    const [avatarSrc] = useLocalStorage<string>(
        `avatar_${data?.user.uid}`,
        ''
    );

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
            <div className="container mx-auto animate-fade-in-up">
                 <h1 className="text-3xl font-bold tracking-tight mb-2">My Profile</h1>
                <p className="text-muted-foreground mb-8">Manage your personal and business information.</p>
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                         <div className="flex flex-col items-center space-y-4">
                            <Skeleton className="h-32 w-32 rounded-full" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                    <div className="md:col-span-3">
                         <Card>
                            <CardHeader>
                                <CardTitle>Profile Details</CardTitle>
                                <CardDescription>Update your account information here.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                    <Skeleton className="h-10 w-full" />
                                    <hr/>
                                     <Skeleton className="h-6 w-1/4" />
                                    <Skeleton className="h-10 w-full" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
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

    const userInitials = data.user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("");

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-2">My Profile</h1>
            <p className="text-muted-foreground mb-8">Manage your personal and business information.</p>
            
            <div className="grid md:grid-cols-4 gap-8">
                <div className="md:col-span-1">
                    <Card>
                        <CardContent className="pt-6 flex flex-col items-center space-y-4">
                             <Avatar className="h-32 w-32 border-4 border-background shadow-md">
                                 <AvatarImage asChild src={avatarSrc || `https://picsum.photos/seed/${data.user.profileAvatar}/128/128`}>
                                     <Image src={avatarSrc || `https://picsum.photos/seed/${data.user.profileAvatar}/128/128`} alt={data.user.fullName} width={128} height={128} data-ai-hint="profile avatar" />
                                </AvatarImage>
                                <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                                    {userInitials}
                                </AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                                <h2 className="text-xl font-bold">{data.user.fullName}</h2>
                                <p className="text-sm text-muted-foreground">{data.user.email}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-3">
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
            </div>
        </div>
    );
}

