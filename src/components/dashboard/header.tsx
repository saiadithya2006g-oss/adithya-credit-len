"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

type HeaderProps = {
  userName: string;
  beneficiaryId: string;
};

export function Header({ userName, beneficiaryId }: HeaderProps) {
  const t = useTranslations("Header");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    // This should only run on the client after hydration
    setLastUpdated(new Date());
  }, []);


  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 1000);
  };

  const formattedDate = lastUpdated
    ? new Intl.DateTimeFormat('en-US', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(lastUpdated)
    : t('loading');

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t('welcome', {userName})}</h2>
        <p className="text-muted-foreground">{t('beneficiaryId', {beneficiaryId})}</p>
      </div>
      <div className="flex items-center space-x-4">
        {lastUpdated && <p className="text-sm text-muted-foreground">{t('dataRefreshed', {formattedDate})}</p>}
        <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
        </Button>
      </div>
    </div>
  );
}
