import { useState, useCallback } from 'react';

const STORAGE_KEY = 'sidebar_preference';

function getStoredPreference(): boolean {
  if (typeof window === 'undefined') return true;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'collapsed') return false;
  if (stored === 'expanded') return true;
  return true; // Default expanded on first visit
}

export function useSidebarPreference() {
  const [isOpen, setIsOpenState] = useState(getStoredPreference);

  const setIsOpen = useCallback((value: boolean) => {
    setIsOpenState(value);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, value ? 'expanded' : 'collapsed');
    }
  }, []);

  const toggle = useCallback(() => {
    setIsOpenState((prev) => {
      const newValue = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, newValue ? 'expanded' : 'collapsed');
      }
      return newValue;
    });
  }, []);

  return { isOpen, setIsOpen, toggle };
}
