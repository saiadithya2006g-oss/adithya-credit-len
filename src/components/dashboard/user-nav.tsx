"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next-intl/navigation";
import { CreditCard, LogOut, LayoutDashboard, User as UserIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Link from 'next-intl/link';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { getTestUser } from "@/lib/data";
import type { User } from "@/lib/definitions";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useAuth } from "@/firebase";

export function UserNav() {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("UserNav");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();
  
  // Initialize the hook with a key that is initially null.
  const [avatarSrc, setAvatarSrc] = useLocalStorage<string>(
    user ? `avatar_${user.uid}` : 'avatar_null',
    ''
  );

  useEffect(() => {
    const loggedInUserEmail = localStorage.getItem("loggedInUser");
    if (loggedInUserEmail) {
      const testUserData = getTestUser(loggedInUserEmail);
      if (testUserData) {
        setUser(testUserData.user);
      }
    }
    setLoading(false);
  }, []);

  // Effect to update avatar when user changes
  useEffect(() => {
    if (user) {
      const storedAvatar = localStorage.getItem(`avatar_${user.uid}`);
      if (storedAvatar) {
        setAvatarSrc(storedAvatar);
      } else if (user.profileAvatar) {
        // Fallback to picsum if no local avatar is set
        setAvatarSrc(`https://picsum.photos/seed/${user.profileAvatar}/40/40`);
      }
    }
  }, [user, setAvatarSrc]);


  const handleLogout = async () => {
    if(auth) {
      await auth.signOut();
    }
    localStorage.removeItem("loggedInUser");
    router.push("/");
  };

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }
  
  if (!user) {
    // Optionally handle the case where user is still null after loading
    return null;
  }

  const userInitials = user.fullName
    ? user.fullName.split(" ").map((n) => n[0]).join("")
    : (user.email ? user.email.charAt(0).toUpperCase() : '');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 bg-primary hover:scale-105 transition-transform">
            <AvatarImage asChild src={avatarSrc || user.profileAvatar}>
              <Image src={avatarSrc || user.profileAvatar} alt={user.fullName} width={40} height={40} data-ai-hint="profile avatar" />
            </AvatarImage>
            <AvatarFallback className="bg-primary text-primary-foreground text-lg">
              {userInitials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.fullName}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
           <DropdownMenuItem asChild>
            <Link href="/dashboard">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>{t("dashboard")}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <UserIcon className="mr-2 h-4 w-4" />
              <span>{t("profile")}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/billing">
              <CreditCard className="mr-2 h-4 w-4" />
              <span>{t("billing")}</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:bg-red-50 focus:text-red-600">
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t("logout")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
