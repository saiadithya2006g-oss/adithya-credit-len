'use client';

import { useState, useEffect } from 'react';
import { Bell, AlertTriangle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type Notification = {
  id: string;
  title: string;
  description: string;
  read: boolean;
  type: 'alert' | 'info';
  link: string;
};

export function Notifications() {
  const [userData, setUserData] = useState<TestUser | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    const loggedInUserEmail = localStorage.getItem("loggedInUser");
    if (loggedInUserEmail) {
      const testUserData = getTestUser(loggedInUserEmail);
      if (testUserData) {
        setUserData(testUserData);
      }
    }
  }, []);

  useEffect(() => {
    if (userData) {
      const newNotifications: Notification[] = [];
      
      const marchScore = userData.scoreHistory.find(h => h.month.startsWith('Mar'));
      
      if (marchScore && marchScore.score < 600) {
        newNotifications.push({
          id: 'risk-alert-mar-24',
          title: 'High Risk Alert',
          description: `You are moving to High Risk. Your credit score is ${marchScore.score}.`,
          read: false,
          type: 'alert',
          link: '/dashboard',
        });
      }

      setNotifications(newNotifications);
      setHasUnread(newNotifications.some(n => !n.read));
    }
  }, [userData]);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    setHasUnread(notifications.some(n => n.id !== id && !n.read));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {hasUnread && (
            <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500" />
          )}
          <span className="sr-only">Open notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <DropdownMenuItem 
                key={notification.id} 
                asChild
                className={cn("cursor-pointer", {
                    "bg-red-50/50 dark:bg-red-900/20": notification.type === 'alert' && !notification.read
                })}
                onSelect={() => handleMarkAsRead(notification.id)}
            >
              <Link href={notification.link}>
                <div className="flex items-start gap-3">
                  {notification.type === 'alert' ? (
                      <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                  ) : (
                      <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">{notification.description}</p>
                  </div>
                </div>
              </Link>
            </DropdownMenuItem>
          ))
        ) : (
          <div className="px-2 py-4 text-center text-sm text-muted-foreground">
            You have no new notifications.
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
