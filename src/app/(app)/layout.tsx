'use client';
import type { ReactNode } from "react";
import { UserNav } from "@/components/dashboard/user-nav";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { MainNav } from "@/components/main-nav";
import { RiskMonitor } from "@/components/dashboard/risk-monitor";
import { AiSearch } from "@/components/ai-search";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Home, User, Settings, LogOut, Wallet, BarChart2, LifeBuoy, Landmark, ShieldCheck, PiggyBank } from "lucide-react";
import { usePathname } from 'next/navigation';


export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 },
    { name: 'Verification', href: '/verification', icon: ShieldCheck },
    { name: 'Billing', href: '/billing', icon: Wallet },
    { name: 'Savings', href: '/savings', icon: PiggyBank },
    { name: 'Active Loans', href: '/active-loans', icon: Landmark },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Help & Support', href: '/help', icon: LifeBuoy },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
           <div className="flex items-center gap-2">
            <Logo className="h-7 w-7" />
            <span className="font-bold text-lg text-white">Finance</span>
           </div>
        </SidebarHeader>
        <SidebarContent className="flex-1">
           <SidebarMenu>
            {navItems.map((item) => (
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
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton>
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </SidebarMenuButton>
             </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <SidebarTrigger className="md:hidden"/>
            <div className="hidden md:block">
              
            </div>
            <div className="flex items-center gap-4">
                <div className="w-full max-w-xs sm:max-w-sm">
                <AiSearch />
                </div>
                <UserNav />
            </div>
            </div>
        </header>
        <main className="flex-1 p-4 md:p-8">
            {children}
        </main>
        <RiskMonitor />
        <audio id="alert-sound" src="/alert.mp3" preload="auto"></audio>
      </SidebarInset>
    </SidebarProvider>
  );
}
