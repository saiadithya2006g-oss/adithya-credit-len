'use client';

import { useState, useEffect } from 'react';
import { Search, Loader2, Sparkles, Bot, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { getCreditCoachResponse } from '@/app/actions';
import { getTestUser } from '@/lib/data';
import type { TestUser } from '@/lib/definitions';
import { useRouter } from 'next/navigation';

export function AiSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [userData, setUserData] = useState<TestUser | null>(null);

  useEffect(() => {
    const loggedInUserEmail = localStorage.getItem("loggedInUser");
    if (loggedInUserEmail) {
        const testUserData = getTestUser(loggedInUserEmail);
        if (testUserData) {
            setUserData(testUserData);
        }
    }
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !userData) return;

    setIsLoading(true);
    setResponse('');
    
    try {
        const aiResponse = await getCreditCoachResponse({
            query,
            creditData: {
                compositeScore: userData.creditScore.compositeScore,
                riskBand: userData.creditScore.riskBand,
                repaymentScore: userData.creditScore.repaymentScore,
                incomeScore: userData.creditScore.incomeScore,
                loanUtilizationScore: userData.creditScore.loanUtilizationScore,
                loans: userData.loans,
                scoreHistory: userData.scoreHistory,
            },
        });
        setResponse(aiResponse);
    } catch (err) {
        console.error(err);
        setResponse("I'm sorry, I couldn't get a response. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleOpen = () => {
    setQuery('');
    setResponse('');
    setIsLoading(false);
    setIsOpen(true);
  }

  return (
    <>
      <div className="relative w-full" onClick={handleOpen}>
        <div className="flex items-center w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm text-muted-foreground cursor-pointer hover:bg-accent/50 transition-colors">
            <Search className="h-4 w-4 mr-2" />
            <span>Ask AI Assistant...</span>
            <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
              <span className="text-xs">⌘</span>K
            </kbd>
        </div>
      </div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                AI Credit Coach
            </DialogTitle>
            <DialogDescription>
              Ask any question about your credit score, and our AI will help you.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., How can I improve my score?"
              className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <Button type="submit" size="icon" disabled={isLoading || !query.trim()}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
          </form>

          {isLoading && (
            <div className="flex flex-col items-center justify-center space-y-4 py-8">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-muted-foreground">AI is thinking...</p>
            </div>
          )}

          {response && !isLoading && (
            <div className="prose prose-sm dark:prose-invert max-w-none mt-4 rounded-lg border bg-secondary/50 p-4">
                <p>{response}</p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
