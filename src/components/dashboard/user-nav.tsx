'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CreditCard,
  LogOut,
  LayoutDashboard,
  User as UserIcon,
  AlertTriangle,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useAuth } from '@/firebase';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

type Notification = {
  id: string;
  title: string;
  description: string;
  read: boolean;
  type: 'alert' | 'info';
  link: string;
  date: string;
};

export function UserNav() {
  const router = useRouter();
  const [testUser, setTestUser] = useState<TestUser | null>(null);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hasUnread, setHasUnread] = useState(false);

  // Initialize the hook with a key that is initially null.
  const [avatarSrc] = useLocalStorage<string>(
    testUser?.user.uid ? `avatar_${testUser.user.uid}` : 'avatar_null',
    ''
  );

  useEffect(() => {
    const loggedInUserEmail = localStorage.getItem('loggedInUser');
    if (loggedInUserEmail) {
      const testUserData = getTestUser(loggedInUserEmail);
      if (testUserData) {
        setTestUser(testUserData);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (testUser) {
      const newNotifications: Notification[] = [];

      const marchScore = testUser.scoreHistory.find((h) =>
        h.month.startsWith('Mar')
      );

      // Specific rule for rajesh.kumar@test.com
      if (
        testUser.user.email === 'rajesh.kumar@test.com' &&
        marchScore &&
        marchScore.score < 600
      ) {
        newNotifications.push({
          id: 'risk-alert-mar-24',
          title: 'High Risk Alert',
          description: `You are moving to High Risk. Your credit score is ${marchScore.score}.`,
          read: false,
          type: 'alert',
          link: '/dashboard',
          date: new Date().toISOString(), // Add current date
        });
      }

      setNotifications(newNotifications);
      setHasUnread(newNotifications.some((n) => !n.read));
    }
  }, [testUser]);

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
    }
    localStorage.removeItem('loggedInUser');
    router.push('/');
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    setHasUnread(notifications.some((n) => n.id !== id && !n.read));
  };

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }

  if (!testUser) {
    // Optionally handle the case where user is still null after loading
    return null;
  }

  const { user } = testUser;
  const userInitials = user.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .join('')
    : user.email
    ? user.email.charAt(0).toUpperCase()
    : '';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 bg-primary hover:scale-105 transition-transform">
            <AvatarImage
              asChild
              src={
                avatarSrc ||
                `https://picsum.photos/seed/${user.profileAvatar}/40/40`
              }
            >
              <Image
                src={
                  avatarSrc ||
                  `https://picsum.photos/seed/${user.profileAvatar}/40/40`
                }
                alt={user.fullName}
                width={40}
                height={40}
                data-ai-hint="profile avatar"
              />
            </AvatarImage>
            <AvatarFallback className="bg-primary text-primary-foreground text-lg">
              {userInitials}
            </AvatarFallback>
          </Avatar>
          {hasUnread && (
            <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-background" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        {notifications.length > 0 && (
          <>
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                asChild
                className={cn('cursor-pointer items-start', {
                  'bg-red-50/50 dark:bg-red-900/20 focus:bg-red-50/80':
                    notification.type === 'alert' && !notification.read,
                })}
                onSelect={() => handleMarkAsRead(notification.id)}
              >
                <Link href={notification.link}>
                  <div className="flex items-start gap-3 py-1">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">
                        {notification.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {notification.description}
                      </p>
                      <p className="text-xs text-muted-foreground/80 mt-1">
                        {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
          </>
        )}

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
              <span>Dashboard</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/billing">
              <CreditCard className="mr-2 h-4 w-4" />
              <span>Billing</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="text-red-500 focus:bg-red-50 focus:text-red-600"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
