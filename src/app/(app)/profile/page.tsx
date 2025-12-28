'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProfileForm } from '@/components/profile/profile-form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
    const router = useRouter();
    const { toast } = useToast();
    const [data, setData] = useState<TestUser | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // This is safe because data is loaded before this hook is used.
    const [avatarSrc, setAvatarSrc] = useLocalStorage<string>(
        data?.user.uid ? `avatar_${data.user.uid}` : 'avatar_null',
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

    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                toast({
                    variant: "destructive",
                    title: "Image Too Large",
                    description: "Please select an image smaller than 2MB.",
                });
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                setAvatarSrc(result);
                 toast({
                    title: "Profile Picture Updated",
                    description: "Your new avatar has been saved.",
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCameraClick = () => {
        fileInputRef.current?.click();
    };

    if (loading || !data) {
        return (
            <div className="container mx-auto animate-fade-in-up">
                 <h1 className="text-3xl font-bold tracking-tight mb-8">Profile Management</h1>
                <div className="grid md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-1">
                         <Card>
                            <CardContent className="pt-6 flex flex-col items-center space-y-2">
                                <Skeleton className="h-32 w-32 rounded-full" />
                                <Skeleton className="h-6 w-3/4 mt-4" />
                                <Skeleton className="h-4 w-1/2" />
                                <div className="w-full pt-4 space-y-4 border-t mt-4">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                                <div className="w-full space-y-2 pt-6">
                                    <Skeleton className="h-10 w-full" />
                                    <Skeleton className="h-10 w-full" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="md:col-span-2">
                         <Card>
                            <CardHeader>
                                <CardTitle>Edit Profile</CardTitle>
                                <CardDescription>Update your personal and business details.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                     <h3 className="text-lg font-medium">Personal Information</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                    </div>
                                    <hr/>
                                     <h3 className="text-lg font-medium">Business Details</h3>
                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-10 w-full" />
                                     </div>
                                    <Skeleton className="h-10 w-full" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    const userInitials = data.user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("");
    
    const memberSince = new Date(data.user.createdAt).toLocaleDateString('en-GB', {
        month: 'long',
        year: 'numeric',
    });


    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Profile Management</h1>
            
            <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-1">
                    <Card>
                        <CardContent className="pt-6 flex flex-col items-center space-y-2">
                             <div className="relative group">
                                 <Avatar className="h-32 w-32 border-4 border-background shadow-md">
                                     <AvatarImage asChild src={avatarSrc || `https://picsum.photos/seed/${data.user.profileAvatar}/128/128`}>
                                         <Image src={avatarSrc || `https://picsum.photos/seed/${data.user.profileAvatar}/128/128`} alt={data.user.fullName} width={128} height={128} data-ai-hint="profile avatar" className="object-cover" />
                                    </AvatarImage>
                                    <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                                        {userInitials}
                                    </AvatarFallback>
                                </Avatar>
                                <Button variant="outline" size="icon" className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-background/80 group-hover:bg-background transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer" onClick={handleCameraClick}>
                                    <Camera className="h-4 w-4"/>
                                    <span className="sr-only">Change profile picture</span>
                                </Button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                    accept="image/png, image/jpeg, image/gif"
                                />
                             </div>
                            <div className="text-center pt-2">
                                <h2 className="text-2xl font-bold">{data.user.fullName}</h2>
                                <p className="text-sm text-muted-foreground">{data.user.email}</p>
                                <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800 border-green-200">
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Fully Verified
                                </Badge>
                            </div>
                            <div className="w-full space-y-2 pt-4 border-t mt-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Beneficiary ID</span>
                                    <span className="font-medium text-right">{data.beneficiary.beneficiaryId}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Account Status</span>
                                    <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100/80">Active</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Member Since</span>
                                    <span className="font-medium">{memberSince}</span>
                                </div>
                            </div>
                             <div className="w-full space-y-2 pt-6">
                                <Button variant="outline" className="w-full">Change Password</Button>
                                <Button variant="destructive" className="w-full">Delete Account</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Edit Profile</CardTitle>
                            <CardDescription>Update your personal and business details.</CardDescription>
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
