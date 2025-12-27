
'use client';
import { ChangePasswordModal } from "@/components/profile/change-password-modal";
import { ProfileForm } from "@/components/profile/profile-form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getTestUser } from "@/lib/data";
import { Camera } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import type { TestUser } from "@/lib/definitions";
import { useRouter } from "next/navigation";
import { PhotoGalleryModal } from "@/components/profile/photo-gallery-modal";


export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = useState<TestUser | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [avatarSrc, setAvatarSrc] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const loggedInUserEmail = localStorage.getItem("loggedInUser");
        if (loggedInUserEmail) {
            const testUserData = getTestUser(loggedInUserEmail);
            if (testUserData) {
                setData(testUserData);
                // Check for custom avatar in localStorage first
                const customAvatar = localStorage.getItem(`avatar_${testUserData.user.uid}`);
                if (customAvatar) {
                    setAvatarSrc(customAvatar);
                } else {
                    setAvatarSrc(`https://picsum.photos/seed/${testUserData.user.profileAvatar}/96/96`);
                }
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
        if (file && data) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const newAvatarSrc = e.target?.result as string;
                setAvatarSrc(newAvatarSrc);
                // Save to local storage for persistence
                localStorage.setItem(`avatar_${data.user.uid}`, newAvatarSrc);
                 // Also add to gallery
                const gallery = JSON.parse(localStorage.getItem(`gallery_${data.user.uid}`) || '[]');
                gallery.unshift(newAvatarSrc); // Add to the beginning
                localStorage.setItem(`gallery_${data.user.uid}`, JSON.stringify(gallery.slice(0, 12))); // Keep only latest 12
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCameraClick = () => {
        fileInputRef.current?.click();
    };

    const onSelectFromGallery = (imageSrc: string) => {
        setAvatarSrc(imageSrc);
        if(data) {
            localStorage.setItem(`avatar_${data.user.uid}`, imageSrc);
        }
    }

    if (loading) {
        return (
             <div className="container mx-auto">
                <p>Loading profile...</p>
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

    const { user, beneficiary } = data;
     const userInitials = user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("");

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Profile Management</h1>
            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader className="items-center text-center">
                            <div className="relative">
                                <PhotoGalleryModal 
                                    userId={user.uid} 
                                    currentAvatar={avatarSrc} 
                                    onSelect={onSelectFromGallery}
                                >
                                    <Avatar className="h-24 w-24 border-4 border-background shadow-md cursor-pointer hover:opacity-80 transition-opacity">
                                        <AvatarImage src={avatarSrc} alt={user.fullName} data-ai-hint="profile avatar" />
                                        <AvatarFallback className="text-3xl bg-primary text-primary-foreground">{userInitials}</AvatarFallback>
                                    </Avatar>
                                </PhotoGalleryModal>

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleAvatarChange}
                                    className="hidden"
                                    accept="image/*"
                                />
                                <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full" onClick={handleCameraClick}>
                                    <Camera className="h-4 w-4" />
                                    <span className="sr-only">Change profile photo</span>
                                </Button>
                            </div>
                            <CardTitle className="mt-4">{user.fullName}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground space-y-2">
                             <div className="flex justify-between">
                                <span>Beneficiary ID</span>
                                <span className="font-medium text-foreground">{beneficiary.beneficiaryId}</span>
                             </div>
                             <div className="flex justify-between">
                                <span>Account Status</span>
                                <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
                             </div>
                              <div className="flex justify-between">
                                <span>Member Since</span>
                                <span className="font-medium text-foreground">{new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                             </div>
                        </CardContent>
                        <CardFooter className="flex-col space-y-2">
                            <ChangePasswordModal />
                            <Button variant="destructive" className="w-full">Delete Account</Button>
                        </CardFooter>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <ProfileForm user={user} beneficiary={beneficiary} />
                </div>
            </div>
        </div>
    )
}
