"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateUserOrderDetails: (details: UserProfile['lastOrderDetails']) => void;
  loading: boolean;
  isAnimationDone: boolean;
  setAnimationDone: (isDone: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAnimationDone, setAnimationDone] = useState(false);
  const { toast } = useToast();

  // Mock firebase auth state change listener
  useEffect(() => {
    setLoading(true);
    // In a real app, you would use onAuthStateChanged from Firebase here.
    // This timeout simulates checking for a logged-in user.
    const timeout = setTimeout(() => {
        setLoading(false);
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);

  const updateUserOrderDetails = (details: UserProfile['lastOrderDetails']) => {
    if (user) {
        const updatedUser = {...user, lastOrderDetails: details};
        setUser(updatedUser);
        // In a real app, you would save this to Firestore here.
        toast({
            title: "Address Saved",
            description: "Your address has been saved for future orders.",
        });
    }
  }

  return (
    <AppContext.Provider value={{ user, setUser, updateUserOrderDetails, loading, isAnimationDone, setAnimationDone }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
