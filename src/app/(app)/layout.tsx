import type { ReactNode } from "react";
import { UserNav } from "@/components/dashboard/user-nav";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { MainNav } from "@/components/main-nav";
import { RiskMonitor } from "@/components/dashboard/risk-monitor";
import { AiSearch } from "@/components/ai-search";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";


export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container mx-auto flex h-16 items-center px-4">
          <div className="flex items-center gap-6 md:gap-10">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Logo className="h-6 w-6" />
              <span className="hidden font-bold text-primary sm:inline-block">NBCFDC Credit Lens</span>
            </Link>
            <MainNav />
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2 sm:space-x-4">
            <div className="w-full flex-1 max-w-xs sm:max-w-sm">
                <AiSearch />
            </div>
            <nav className="flex items-center space-x-2 sm:space-x-4">
               <Link href="/billing" className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "hidden sm:inline-flex"
                )}>
                  Billing
               </Link>
              <UserNav />
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8">
        {children}
      </main>
      <RiskMonitor />
      <audio id="alert-sound" src="/alert.mp3" preload="auto"></audio>
    </div>
  );
}
