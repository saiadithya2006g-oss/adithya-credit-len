'use client';

import { useEffect, useRef } from 'react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useToast } from '@/hooks/use-toast';
import type { CreditScore } from '@/lib/definitions';
import { useLocalStorage } from '@/hooks/use-local-storage';

export function RiskMonitor() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const hasMounted = useRef(false);

  // Use a stable key for local storage based on the user's UID.
  const localStorageKey = user ? `risk_status_${user.uid}` : 'risk_status_null';
  const [previousRiskBand, setPreviousRiskBand] = useLocalStorage<string | null>(localStorageKey, null);

  // Memoize the query to prevent re-renders from causing infinite loops
  const creditScoreQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // This path needs to align with your actual data structure.
    // Assuming credit scores are in a subcollection. This might need adjustment.
    // For this example, let's assume a simplified structure for demonstration.
    // A more realistic path might be `/users/${user.uid}/beneficiaries/{beneficiaryId}/creditScores`
    // Using a placeholder beneficiaryId for now.
    const beneficiaryId = 'beneficiary-placeholder'; // In a real app, you'd get this dynamically
    return doc(firestore, `users/${user.uid}/beneficiaries/${beneficiaryId}/creditScores/latest`);
  }, [firestore, user]);

  // For this example, we'll use a collection listener on a single-document query
  // as useDoc doesn't exist. This is a workaround. A real useDoc would be better.
  const creditScoreRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // This is a placeholder path. You need to replace it with the actual path to the user's credit score document.
    // This assumes a single credit score document per user for simplicity.
    // e.g., /users/{userId}/creditScore/live
    return doc(firestore, `users/${user.uid}/creditScore/live`);
  }, [firestore, user]);

  // Using a simplified mock structure for the credit score data listener
  const { data: creditScores, error } = useCollection<CreditScore>(
    // This is a mock query, assuming a structure. Replace with your actual query.
    useMemoFirebase(() => {
        if (!firestore || !user) return null;
        // This path is hypothetical. Adjust to your actual Firestore structure.
        // E.g., collection(firestore, `users/${user.uid}/creditScores`) and then limit to 1.
        return null; // For now, we will rely on local storage and mock data.
    }, [firestore, user])
  );
  
  useEffect(() => {
    // This effect simulates a risk downgrade for demonstration purposes.
    // In a real app, this logic would be driven by the Firestore listener.
    
    if (!user) return; // Don't run if user is not logged in.
    
    // Simulate initial state.
    if (previousRiskBand === null) {
      setPreviousRiskBand('low_risk_high_need');
      return;
    }
    
    // Simulate a downgrade after a delay
    const timeout = setTimeout(() => {
        const currentRiskBand = 'high_risk_high_need'; // Simulate a downgrade
        const isDowngrade = 
            previousRiskBand.startsWith('low_risk') && 
            currentRiskBand.startsWith('high_risk');

        if (isDowngrade) {
            console.log('Risk downgrade detected!');
            // Play sound
            const alarm = document.getElementById('alert-sound') as HTMLAudioElement;
            if (alarm) {
                alarm.play().catch(e => console.error("Audio play failed:", e));
            }
            
            // Show toast
            toast({
                variant: 'destructive',
                title: '⚠️ Credit Risk Alert',
                description: 'Your credit risk level has increased. Please review your financial activity immediately.',
                duration: Infinity, // Keep toast visible until dismissed
            });
        }

        // Update the stored risk band for the next check
        setPreviousRiskBand(currentRiskBand);

    }, 10000); // Trigger after 10 seconds for demonstration

    return () => clearTimeout(timeout);

  }, [previousRiskBand, setPreviousRiskBand, toast, user]);


  if (error) {
    console.error("RiskMonitor Firestore Error:", error);
  }

  // This component doesn't render anything in the UI itself.
  return null;
}
