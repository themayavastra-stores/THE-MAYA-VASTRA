"use client";

import React from 'react';
import { useApp } from '@/providers/AppProvider';
import OpeningAnimation from '@/components/OpeningAnimation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { isAnimationDone, setAnimationDone } = useApp();

    return (
        <>
            {!isAnimationDone ? (
                <OpeningAnimation onAnimationComplete={() => setAnimationDone(true)} />
            ) : (
                <>
                    <Header />
                    <main className="relative z-10">{children}</main>
                    <Footer />
                </>
            )}
        </>
    );
}
