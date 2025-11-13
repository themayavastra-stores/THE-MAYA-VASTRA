"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { OrderDetails } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { User } from 'firebase/auth';

// Combine Firebase User with app-specific profile data
export type UserProfile = User & {
    lastOrderDetails?: OrderDetails;
};

interface AppContextType {
  user: UserProfile | null;
  updateUserOrderDetails: (details: OrderDetails) => void;
  loading: boolean;
  isAnimationDone: boolean;
  setAnimationDone: (isDone: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user: authUser, isUserLoading, userError } = useUser();
  const firestore = useFirestore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAnimationDone, setAnimationDone] = useState(false);
  const { toast } = useToast();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  // For this example, we'll just merge the auth user with a placeholder profile.
  // In a real app, you would fetch the user's profile from Firestore here.
  useEffect(() => {
    if (authUser) {
      setProfile(authUser as UserProfile);
    } else {
      setProfile(null);
    }
  }, [authUser]);

  const updateUserOrderDetails = (details: OrderDetails) => {
    if (profile && userProfileRef) {
        const updatedProfile = {...profile, lastOrderDetails: details};
        setProfile(updatedProfile);
        
        // Save to Firestore non-blockingly
        setDocumentNonBlocking(userProfileRef, { lastOrderDetails: details }, { merge: true });

        toast({
            title: "Address Saved",
            description: "Your address has been saved for future orders.",
        });
    }
  }

  return (
    <AppContext.Provider value={{ 
        user: profile, 
        updateUserOrderDetails, 
        loading: isUserLoading, 
        isAnimationDone, 
        setAnimationDone 
    }}>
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

    