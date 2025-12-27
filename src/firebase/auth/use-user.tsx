'use client';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, User, Auth } from 'firebase/auth'; // Auth for type

// Define the shape of the hook's return value
interface UseUserResult {
  user: User | null;      // The Firebase user object or null
  isLoading: boolean;     // True while the initial user state is being determined
  error: Error | null;    // Any error that occurs during auth state listening
}

/**
 * A custom hook to get the current Firebase user state.
 *
 * This hook subscribes to Firebase's authentication state changes. It provides
 * the user object, a loading state, and any potential errors. This is useful for
 * components that need to react to a user signing in or out.
 *
 * @param authInstance The Firebase Auth instance.
 * @returns {UseUserResult} An object containing the user, loading state, and error.
 */
export function useUser(authInstance: Auth): UseUserResult {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Reset state when the auth instance changes
    setUser(null);
    setIsLoading(true);
    setError(null);

    // Subscribe to the authentication state change
    const unsubscribe = onAuthStateChanged(
      authInstance,
      (firebaseUser) => {
        // When the auth state is resolved, update the state
        setUser(firebaseUser);
        setIsLoading(false);
      },
      (authError) => {
        // Handle any errors from the listener itself
        console.error("useUser - onAuthStateChanged error:", authError);
        setError(authError);
        setIsLoading(false);
      }
    );

    // Cleanup: Unsubscribe when the component unmounts or authInstance changes
    return () => unsubscribe();
  }, [authInstance]); // Re-run the effect if the auth instance changes

  return { user, isLoading, error };
}
