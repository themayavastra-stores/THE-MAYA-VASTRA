
"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import type { OrderDetails } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { User } from 'firebase/auth';
import LoginAnimation from '@/components/auth/LoginAnimation';
import LogoutAnimation from '@/components/auth/LogoutAnimation';

// Combine Firebase User with app-specific profile data
export type UserProfile = User & {
    lastOrderDetails?: OrderDetails;
};

type AuthAnimationState = 'none' | 'login' | 'logout';

interface AppContextType {
  user: UserProfile | null;
  updateUserOrderDetails: (details: OrderDetails) => void;
  loading: boolean;
  isAnimationDone: boolean;
  setAnimationDone: (isDone: boolean) => void;
  authAnimation: AuthAnimationState;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user: authUser, isUserLoading, userError } = useUser();
  const firestore = useFirestore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAnimationDone, setAnimationDone] = useState(false);
  const [authAnimation, setAuthAnimation] = useState<AuthAnimationState>('none');
  const { toast } = useToast();
  const previousUser = useRef<User | null>(null);

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);
  
  useEffect(() => {
    if (!isUserLoading) {
      const justLoggedIn = !previousUser.current && authUser;
      const justLoggedOut = previousUser.current && !authUser;

      if (justLoggedIn) {
        setAuthAnimation('login');
      } else if (justLoggedOut) {
        setAuthAnimation('logout');
      }
    }
    previousUser.current = authUser;
  }, [authUser, isUserLoading]);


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
        
        setDocumentNonBlocking(userProfileRef, { lastOrderDetails: details }, { merge: true });

        toast({
            title: "Address Saved",
            description: "Your address has been saved for future orders.",
        });
    }
  }

  const handleAnimationComplete = () => {
    setAuthAnimation('none');
  }

  return (
    <AppContext.Provider value={{ 
        user: profile, 
        updateUserOrderDetails, 
        loading: isUserLoading, 
        isAnimationDone, 
        setAnimationDone,
        authAnimation
    }}>
      {authAnimation === 'login' && <LoginAnimation onAnimationComplete={handleAnimationComplete} />}
      {authAnimation === 'logout' && <LogoutAnimation onAnimationComplete={handleAnimationComplete} />}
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
