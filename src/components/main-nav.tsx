'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, User, Settings, Wallet, BarChart2, LifeBuoy } from 'lucide-react';

export function MainNav() {
  const pathname = usePathname();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 },
    { name: 'Billing', href: '/billing', icon: Wallet },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Help & Support', href: '/help', icon: LifeBuoy },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <SidebarMenu>
      {navigation.map((item) => (
        <SidebarMenuItem key={item.name}>
           <Link href={item.href}>
            <SidebarMenuButton isActive={pathname.startsWith(item.href)}>
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
