
'use client';

import { useState, useEffect, useCallback } from 'react';

// Custom event name for storage changes
const STORAGE_EVENT = 'onLocalStorageChange';

/**
 * A custom hook to use localStorage that stays in sync across tabs and components.
 * @param key The key to use in localStorage.
 * @param initialValue The initial value if the key is not found.
 * @returns A stateful value, and a function to update it.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  }, [initialValue, key]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  const setValue = (value: T | ((val: T) => T)) => {
    if (typeof window === 'undefined') {
      console.warn(`Tried setting localStorage key “${key}” even though environment is not a client`);
      return;
    }

    try {
      const newValue = value instanceof Function ? value(storedValue) : value;
      window.localStorage.setItem(key, JSON.stringify(newValue));
      setStoredValue(newValue);
      // Dispatch a custom event to notify other components/tabs
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key, newValue } }));
    } catch (error) {
      console.warn(`Error setting localStorage key “${key}”:`, error);
    }
  };

  useEffect(() => {
    setStoredValue(readValue());
  }, [readValue]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent | CustomEvent) => {
      const detail = 'detail' in e ? e.detail : e;
      if (detail.key === key) {
        setStoredValue(detail.newValue);
      }
    };

    // Listen for changes from other tabs
    window.addEventListener('storage', handleStorageChange);
    // Listen for changes from the same tab
    window.addEventListener(STORAGE_EVENT, handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener(STORAGE_EVENT, handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue];
}
