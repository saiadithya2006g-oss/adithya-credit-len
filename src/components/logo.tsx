'use client';
import { cn } from "@/lib/utils";
import { Wallet } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center h-10 w-10 bg-white/20 rounded-lg", className)}>
        <Wallet className="h-6 w-6 text-white"/>
    </div>
  );
}
